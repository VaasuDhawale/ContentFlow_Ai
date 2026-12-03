import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ContentFlow AI branding', () => {
  render(<App />);
  const brandElement = screen.getByText(/ContentFlow AI/i);
  expect(brandElement).toBeInTheDocument();
});
