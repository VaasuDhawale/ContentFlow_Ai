import { fireEvent, render, screen, within } from '@testing-library/react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, doc, onSnapshot, query, runTransaction, serverTimestamp } from 'firebase/firestore';
import App from './App';

jest.mock('firebase/app', () => ({ initializeApp: jest.fn(() => ({})) }));
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  onAuthStateChanged: jest.fn(),
}));
jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(),
  getFirestore: jest.fn(),
  limit: jest.fn(),
  onSnapshot: jest.fn(),
  orderBy: jest.fn(),
  query: jest.fn(),
  runTransaction: jest.fn(),
  serverTimestamp: jest.fn(),
}));

const originalFetch = global.fetch;
const testUser = { uid: 'test-user', displayName: 'Test User' };
const idea = { id: 'idea-1', headline: 'A launch announcement', body: 'Share the launch details.' };
const ideaData = { headline: idea.headline, body: idea.body };
const timestampSentinel = { serverTimestamp: true };

beforeEach(() => {
  onAuthStateChanged.mockImplementation((_auth, callback) => {
    callback(null);
    return jest.fn();
  });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ candidates: [{ content: { parts: [{ text: '[]' }] } }] }),
  });
  collection.mockImplementation((_db, path) => path);
  doc.mockImplementation((_db, path, id) => `${path}/${id}`);
  query.mockImplementation(ref => ref);
  serverTimestamp.mockReturnValue(timestampSentinel);
  onSnapshot.mockImplementation((path, callback) => {
    const docs = path.endsWith('/contentIdeas') ? [{ id: idea.id, data: () => ideaData }] : [];
    callback({ docs });
    return jest.fn();
  });
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.useRealTimers();
  jest.restoreAllMocks();
});

function openCalendar() {
  onAuthStateChanged.mockImplementation((_auth, callback) => {
    callback(testUser);
    return jest.fn();
  });
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Content Calendar' }));
}

test('shows Google and guest sign-in to a signed-out user', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Sign In with Google' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Continue as Guest' })).toBeInTheDocument();
});

test('navigates from January 31 to February and back to January', () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 0, 31, 12));
  openCalendar();

  const monthHeading = (month) => new Date(2026, month, 1).toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  });
  expect(screen.getByRole('heading', { name: monthHeading(0) })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Next month' }));
  expect(screen.getByRole('heading', { name: monthHeading(1) })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Previous month' }));
  expect(screen.getByRole('heading', { name: monthHeading(0) })).toBeInTheDocument();
});

test('scheduling retries reuse a post when the first transaction already committed', async () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 0, 31, 12));
  jest.spyOn(console, 'error').mockImplementation(() => {});
  const get = jest.fn()
    .mockResolvedValueOnce({ exists: () => true, data: () => ideaData })
    .mockResolvedValueOnce({ exists: () => false })
    .mockResolvedValueOnce({ exists: () => true });
  const transaction = { get, set: jest.fn(), delete: jest.fn() };
  runTransaction.mockImplementationOnce(async (_db, update) => {
    await update(transaction);
    throw new Error('Simulated lost response after commit');
  }).mockImplementation((_db, update) => update(transaction));
  openCalendar();

  fireEvent.click(screen.getByRole('button', { name: 'Schedule' }));
  const dialog = within(screen.getByRole('dialog', { name: 'Schedule Idea' }));
  fireEvent.change(dialog.getByRole('spinbutton'), { target: { value: '12' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Schedule' }));
  expect(await screen.findByText(/could not schedule this idea/i)).toBeInTheDocument();
  fireEvent.click(dialog.getByRole('button', { name: 'Schedule' }));
  expect(await screen.findByText('Idea scheduled!')).toBeInTheDocument();

  const userPath = 'artifacts/default-app-id/users/test-user';
  const ideaPath = `${userPath}/contentIdeas/${idea.id}`;
  const postPath = `${userPath}/scheduledPosts/${idea.id}`;
  expect(runTransaction).toHaveBeenCalledTimes(2);
  expect(get.mock.calls).toEqual([[ideaPath], [ideaPath], [postPath]]);
  expect(transaction.set).toHaveBeenCalledTimes(1);
  expect(transaction.set).toHaveBeenCalledWith(postPath, {
    ...ideaData,
    scheduledAt: new Date(2026, 0, 12),
    createdAt: timestampSentinel,
    autoPost: false,
  });
  expect(transaction.delete).toHaveBeenCalledTimes(1);
  expect(transaction.delete).toHaveBeenCalledWith(ideaPath);
});
