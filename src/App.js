import React, { useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, collection, doc, onSnapshot, addDoc, deleteDoc, updateDoc, runTransaction, serverTimestamp, query, orderBy, limit } from 'firebase/firestore';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar as IconCalendar, Users, Lightbulb, BarChart2, LayoutDashboard, Loader2, Save, Trash2, Edit, Menu, X, Sun, Moon, Link as LinkIcon, PlusCircle, BrainCircuit, Share2, LogOut, Info, LifeBuoy, Send, TrendingUp, Image as ImageIcon, CheckCircle, Video } from 'lucide-react';

// --- Firebase Configuration ---
// The hosting environment can supply a complete Firebase configuration.
// eslint-disable-next-line no-undef
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: "contentflow-ai-895d4.firebaseapp.com",
    projectId: "contentflow-ai-895d4",
    storageBucket: "contentflow-ai-895d4.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID", // Please get this from your Firebase console
    appId: "contentflow-ai-895d4"
};

// eslint-disable-next-line no-undef
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

const app = firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

// --- App Icon Component ---
const AppIcon = () => (
    <div className="flex items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="8" fill="url(#icon-gradient)"/>
            <path d="M12 13H28V15H12V13Z" fill="white"/>
            <path d="M12 18H28V20H12V18Z" fill="white"/>
            <path d="M12 23H20V25H12V23Z" fill="white"/>
            <path d="M23 24.5L25.5 22L28 24.5L25.5 27L23 24.5Z" fill="#C4B5FD"/>
            <defs>
                <linearGradient id="icon-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4F46E5"/>
                    <stop offset="1" stopColor="#818CF8"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="text-2xl font-bold">ContentFlow AI</span>
    </div>
);


// --- Google Social Login Component ---
const Login = () => {
    const [authError, setAuthError] = useState(null);

    const signInWithGoogle = () => {
        const provider = new GoogleAuthProvider();
        setAuthError(null);
        signInWithPopup(auth, provider).catch(error => {
            console.error("Authentication failed:", error);
            if (error.code === 'auth/unauthorized-domain') {
                 setAuthError("This app's domain is not authorized. Please add it to your Firebase project's 'Authentication > Sign-in method' settings, or continue as a guest.");
            } else {
                setAuthError("An error occurred during sign-in. Please try again.");
            }
        });
    };

    const continueAnonymously = () => {
        setAuthError(null);
        signInAnonymously(auth).catch(error => {
            console.error("Anonymous sign-in failed:", error);
            setAuthError("Guest sign-in failed. Please check your connection.");
        });
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white p-4">
            <div className="mb-8">
                <AppIcon />
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-center -mt-4">Your intelligent content strategy partner.</p>
            
            <div className="w-full max-w-sm">
                {authError && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4 text-sm" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{authError}</span>
                    </div>
                )}
                <button
                    onClick={signInWithGoogle}
                    className="w-full flex items-center justify-center gap-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-6 py-3 font-semibold transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                    <svg className="w-6 h-6" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.6-1.867 12.6-5.025L31.3 33.7c-2.31 1.526-5.254 2.4-8.5 2.4c-5.223 0-9.641-3.336-11.303-7.962l-6.571 4.819C9.656 39.663 16.318 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.447-2.274 4.481-4.282 5.842l6.571 4.819C42.012 35.846 44 30.338 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>
                    Sign In with Google
                </button>
               
                <div className="my-4 flex items-center">
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                    <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">OR</span>
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                </div>

                <button
                    onClick={continueAnonymously}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-6 py-3 font-semibold transition-colors"
                >
                    Continue as Guest
                </button>
            </div>
        </div>
    );
};

// --- Toast Notification Component ---
const ToastNotification = ({ message, type, onDismiss }) => {
    if (!message) return null;

    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500'
    };

    return (
        <div className={`fixed bottom-8 right-8 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50`}>
            {type === 'success' && <CheckCircle />}
            <p>{message}</p>
            <button onClick={onDismiss} className="ml-4 font-bold">X</button>
        </div>
    );
};

// --- Main App Component ---
export default function App() {
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(auth));
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
    const [notification, setNotification] = useState({ message: '', type: 'info' });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        if (!auth) return undefined;
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const showNotification = (message, type = 'info') => {
        setNotification({ message, type });
        setTimeout(() => setNotification({ message: '', type: 'info' }), 4000);
    };

    const renderPage = () => {
        if (!user) return null;
        switch (currentPage) {
            case 'dashboard': return <Dashboard userId={user.uid} />;
            case 'audience': return <AudienceDiscovery userId={user.uid} />;
            case 'ideation': return <ContentIdeation userId={user.uid} showNotification={showNotification}/>;
            case 'calendar': return <ContentCalendar userId={user.uid} showNotification={showNotification}/>;
            case 'analytics': return <Analytics userId={user.uid} theme={theme} />;
            case 'integrations': return <Integrations />;
            case 'about': return <About />;
            case 'help': return <HelpAndSupport userId={user.uid} showNotification={showNotification} />;
            default: return <Dashboard userId={user.uid} />;
        }
    };

    if (!auth) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 p-6 text-gray-800 dark:bg-gray-900 dark:text-white" role="alert">
                <AppIcon />
                <p className="text-center">Firebase configuration is required to sign in. See the project README for setup.</p>
            </main>
        );
    }

    if (loading) {
        return <div className="bg-white dark:bg-gray-900 flex items-center justify-center h-screen"><Loader2 className="animate-spin h-12 w-12 text-gray-800 dark:text-white" /></div>;
    }

    if (!user) {
        return <Login />;
    }

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white overflow-hidden">
            <ToastNotification message={notification.message} type={notification.type} onDismiss={() => setNotification({ message: '', type: 'info' })} />
            <Sidebar user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} theme={theme} toggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
            <div className="flex-1 flex flex-col">
                 <header className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center">
                    <div className="scale-75 -ml-4"><AppIcon /></div>
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)}><Menu className="h-6 w-6" /></button>
                </header>
                <main className="flex-1 p-4 sm:p-8 overflow-y-auto">{renderPage()}</main>
            </div>
        </div>
    );
}

// --- Sidebar Navigation Component ---
const Sidebar = ({ user, currentPage, setCurrentPage, isSidebarOpen, setSidebarOpen, theme, toggleTheme }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'audience', icon: Users, label: 'Audience Discovery' },
        { id: 'ideation', icon: Lightbulb, label: 'Content Ideation' },
        { id: 'calendar', icon: IconCalendar, label: 'Content Calendar' },
        { id: 'analytics', icon: BarChart2, label: 'Analytics' },
        { id: 'integrations', icon: LinkIcon, label: 'Integrations' },
        { id: 'help', icon: LifeBuoy, label: 'Help & Support' },
        { id: 'about', icon: Info, label: 'About' },
    ];
    
    const handleNavClick = (page) => {
        setCurrentPage(page);
        if (window.innerWidth < 768) { setSidebarOpen(false); }
    };
    
    const handleSignOut = () => {
        signOut(auth).catch(error => console.error("Sign out failed:", error));
    };

    return (
        <>
            <aside className={`absolute md:relative z-20 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 h-full`}>
                <div className="flex justify-between items-center mb-10">
                    <div className="scale-90 -ml-2"><AppIcon /></div>
                    <button className="md:hidden" onClick={() => setSidebarOpen(false)}><X className="h-6 w-6" /></button>
                </div>
                <nav className="flex flex-col space-y-2 flex-grow">
                    {navItems.map(item => (
                        <button key={item.id} onClick={() => handleNavClick(item.id)} className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${currentPage === item.id ? 'bg-indigo-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>
                <div className="mt-auto">
                     <div className="flex items-center p-2 mb-4">
                        {user.isAnonymous ? (
                             <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                <Users className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                            </div>
                        ) : (
                            <img src={user.photoURL} alt={user.displayName} className="w-10 h-10 rounded-full" />
                        )}
                        <div className="ml-3 overflow-hidden flex-1">
                            <p className="text-sm font-semibold truncate">{user.isAnonymous ? "Guest User" : user.displayName}</p>
                            {user.email && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>}
                        </div>
                        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700" title="Toggle Theme">
                            {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
                        </button>
                    </div>
                    <button onClick={handleSignOut} className="w-full flex items-center justify-center space-x-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <LogOut className="h-5 w-5" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>
            {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        </>
    );
};

// --- Trending Topics Component (FIXED) ---
const TrendingTopics = () => {
    const [trends, setTrends] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchTrends = useCallback(async () => {
        setIsLoading(true);
        setTrends([]);
        const prompt = "What are the top 5 trending topics in digital marketing right now? For each topic, provide a short, one-sentence description. Format the response as a valid JSON array of objects, where each object has 'topic' and 'description' properties.";
        const payload = {
            contents: [{ parts: [{ text: prompt }] }],
            tools: [{ "google_search": {} }],
            generationConfig: { responseMimeType: "application/json" }
        };
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
            
            const result = await response.json();
            const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                try {
                    const parsedTrends = JSON.parse(text);
                    setTrends(parsedTrends);
                } catch (parseError) {
                    console.error("Failed to parse trends JSON:", parseError, "Received text:", text);
                    setTrends([{ topic: "Error", description: "Could not parse trends from AI response." }]);
                }
            } else {
                 console.error("No text found in API response for trends:", result);
                 setTrends([{ topic: "Error", description: "The AI did not return any trends." }]);
            }
        } catch (e) {
            console.error("Failed to fetch trends", e);
            setTrends([{ topic: "Error", description: "Could not fetch real-time trends." }]);
        } finally {
            setIsLoading(false);
        }
    }, []);
    
    useEffect(() => {
        fetchTrends();
    }, [fetchTrends]);

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><TrendingUp /> Trending Topics</h3>
            {isLoading ? (
                 <div className="space-y-4">
                    {[...Array(3)].map((_, i) => <div key={i} className="animate-pulse bg-gray-200 dark:bg-gray-700 h-10 rounded-md"></div>)}
                </div>
            ) : (
                <div className="space-y-4">
                    {trends.map((trend, index) => (
                        <div key={index}>
                            <h4 className="font-semibold text-indigo-600 dark:text-indigo-400">{trend.topic}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{trend.description}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};


// --- Dashboard Component (FIXED & ENHANCED) ---
const Dashboard = ({ userId }) => {
    const [recentPosts, setRecentPosts] = useState([]);
    const [savedIdeas, setSavedIdeas] = useState([]);
    const [isLoadingPosts, setIsLoadingPosts] = useState(true);
    const [isLoadingIdeas, setIsLoadingIdeas] = useState(true);
    
    useEffect(() => {
        if (!userId) return;
        setIsLoadingPosts(true);
        // This query requires a composite index in Firestore.
        // If you see a Firestore error in the console, it will provide a link to create it automatically.
        const postsQuery = query(collection(db, `artifacts/${appId}/users/${userId}/scheduledPosts`), orderBy("createdAt", "desc"), limit(3));
        const postsUnsubscribe = onSnapshot(postsQuery, snapshot => {
            setRecentPosts(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
            setIsLoadingPosts(false);
        }, (error) => {
            console.error("Error fetching recent posts:", error);
            setIsLoadingPosts(false);
        });

        setIsLoadingIdeas(true);
        const ideasQuery = query(collection(db, `artifacts/${appId}/users/${userId}/contentIdeas`), orderBy("createdAt", "desc"), limit(3));
        const ideasUnsubscribe = onSnapshot(ideasQuery, snapshot => {
            setSavedIdeas(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
            setIsLoadingIdeas(false);
        }, (error) => {
            console.error("Error fetching saved ideas:", error);
            setIsLoadingIdeas(false);
        });

        return () => {
            postsUnsubscribe();
            ideasUnsubscribe();
        };
    }, [userId]);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <TrendingTopics />
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                     <h3 className="text-xl font-bold mb-4">Recently Scheduled</h3>
                     <div className="space-y-4">
                        {isLoadingPosts ? (
                            <div className="flex justify-center items-center h-24"><Loader2 className="animate-spin text-indigo-500" /></div>
                        ) : recentPosts.length > 0 ? recentPosts.map(post => (
                             <div key={post.id} className="p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
                                <p className="font-semibold truncate">{post.headline}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{post.scheduledAt?.toDate().toLocaleDateString()}</p>
                            </div>
                        )) : <p className="text-gray-500 dark:text-gray-400 text-center py-8">No posts scheduled yet.</p>}
                     </div>
                </div>
            </div>
             <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Recently Saved Ideas</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {isLoadingIdeas ? (
                        <div className="flex justify-center items-center h-24 md:col-span-3"><Loader2 className="animate-spin text-indigo-500" /></div>
                    ) : savedIdeas.length > 0 ? savedIdeas.map(idea => (
                        <div key={idea.id} className="p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
                            <p className="font-semibold truncate">{idea.headline}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Saved on {idea.createdAt?.toDate().toLocaleDateString()}</p>
                        </div>
                    )) : <p className="text-gray-500 dark:text-gray-400 text-center py-8 md:col-span-3">No ideas saved yet.</p>}
                </div>
             </div>
        </div>
    );
};


// --- Audience Discovery Component (No changes) ---
const AudienceDiscovery = ({ userId }) => {
    const [segments, setSegments] = useState([]);
    const [newSegmentName, setNewSegmentName] = useState('');
    const [newSegmentDesc, setNewSegmentDesc] = useState('');
    useEffect(() => {
        if (!userId) return;
        const q = collection(db, `artifacts/${appId}/users/${userId}/audienceSegments`);
        const unsubscribe = onSnapshot(q, snapshot => setSegments(snapshot.docs.map(d => ({ id: d.id, ...d.data() }))));
        return () => unsubscribe();
    }, [userId]);
    const addSegment = useCallback(async (e) => {
        e.preventDefault();
        if (newSegmentName.trim() === '' || newSegmentDesc.trim() === '' || !userId) return;
        await addDoc(collection(db, `artifacts/${appId}/users/${userId}/audienceSegments`), { name: newSegmentName, description: newSegmentDesc, createdAt: serverTimestamp() });
        setNewSegmentName(''); setNewSegmentDesc('');
    }, [newSegmentName, newSegmentDesc, userId]);
    const deleteSegment = useCallback(async (id) => {
        if (!userId) return;
        await deleteDoc(doc(db, `artifacts/${appId}/users/${userId}/audienceSegments`, id));
    }, [userId]);
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Audience Discovery</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-8 shadow">
                <form onSubmit={addSegment}>
                    <h3 className="text-xl font-bold mb-4">Create New Segment</h3>
                    <input type="text" value={newSegmentName} onChange={e => setNewSegmentName(e.target.value)} placeholder="Segment Name (e.g., Tech Enthusiasts)" className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    <textarea value={newSegmentDesc} onChange={e => setNewSegmentDesc(e.target.value)} placeholder="Description (e.g., Aged 25-40, interested in AI and gadgets)" className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white p-3 rounded mb-4 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold">Add Segment</button>
                </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {segments.map(segment => (
                    <div key={segment.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg relative shadow">
                        <button onClick={() => deleteSegment(segment.id)} className="absolute top-4 right-4 text-gray-400 dark:text-gray-500 hover:text-red-500"><Trash2 size={18}/></button>
                        <h4 className="text-lg font-bold text-indigo-500 dark:text-indigo-400">{segment.name}</h4>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">{segment.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Content Ideation Component (No changes) ---
const ContentIdeation = ({ userId, showNotification }) => {
    const [topic, setTopic] = useState('');
    const [ideas, setIdeas] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [contentType, setContentType] = useState('text'); // 'text', 'image', 'video'

    const generateVideoPlaceholder = () => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 200 200"><rect width="200" height="200" fill="#374151"/><circle cx="100" cy="100" r="30" fill="white" fill-opacity="0.8"/><polygon points="88,80 120,100 88,120" fill="#374151"/></svg>`;
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    };

    const getIdeas = useCallback(async () => {
        if (!topic.trim()) return;
        setIsLoading(true); setIdeas([]);
        
        const systemPrompt = "You are a content strategist. Generate 3 diverse, engaging content ideas for the given topic. For each, provide a compelling 'headline' and 'body'. Respond as a valid JSON array of objects.";
        const payload = { contents: [{ parts: [{ text: `Topic: ${topic}` }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, generationConfig: { responseMimeType: "application/json" } };
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error("API Error");
            const result = await response.json();
            let generatedIdeas = JSON.parse(result.candidates[0].content.parts[0].text);
            
            generatedIdeas = generatedIdeas.map(idea => ({ ...idea, isSaved: false, imageUrl: null, videoPlaceholderUrl: null, isGeneratingMedia: false }));
            setIdeas(generatedIdeas);

            if (contentType === 'image' || contentType === 'video') {
                for (let i = 0; i < generatedIdeas.length; i++) {
                    const idea = generatedIdeas[i];
                    setIdeas(currentIdeas => currentIdeas.map((_idea, idx) => idx === i ? {..._idea, isGeneratingMedia: true} : _idea));

                    if (contentType === 'image') {
                        const imgPrompt = `A visually appealing, professional image for a social media post about: "${idea.headline}". Style: vibrant, modern, clean.`;
                        const imgPayload = { instances: [{ prompt: imgPrompt }], parameters: { "sampleCount": 1 } };
                        const imgResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(imgPayload) });
                        if(imgResponse.ok) {
                            const imgResult = await imgResponse.json();
                            const imageUrl = `data:image/png;base64,${imgResult.predictions[0].bytesBase64Encoded}`;
                            setIdeas(currentIdeas => currentIdeas.map((_idea, idx) => idx === i ? {..._idea, imageUrl, isGeneratingMedia: false} : _idea));
                        }
                    } else if (contentType === 'video') {
                        // Simulate video generation
                        const videoPlaceholder = generateVideoPlaceholder();
                        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
                        setIdeas(currentIdeas => currentIdeas.map((_idea, idx) => idx === i ? {..._idea, videoPlaceholderUrl: videoPlaceholder, isGeneratingMedia: false} : _idea));
                    }
                }
            }

        } catch(e) { console.error(e) }
        finally { setIsLoading(false); }
    }, [topic, contentType]);
    
    const saveIdea = useCallback(async (ideaToSave) => {
        if (!userId) return;
        const { isGeneratingMedia, ...rest } = ideaToSave;
        await addDoc(collection(db, `artifacts/${appId}/users/${userId}/contentIdeas`), { ...rest, topic, createdAt: serverTimestamp() });
        setIdeas(ideas => ideas.map(idea => idea.headline === ideaToSave.headline ? {...idea, isSaved: true} : idea));
        showNotification("Idea saved successfully!", "success");
    }, [userId, topic, showNotification]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Content Ideation</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-8 shadow">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Content Type</label>
                    <div className="flex space-x-4">
                        {['text', 'image', 'video'].map(type => (
                            <button key={type} onClick={() => setContentType(type)} className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition ${contentType === type ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>
                                {type === 'text' ? 'Text Only' : `Text + ${type}`}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <input type="text" value={topic} onChange={e => setTopic(e.target.value)} placeholder="Enter a topic (e.g., 'Future of AI')" className="flex-grow bg-gray-100 dark:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500" onKeyPress={e => e.key === 'Enter' && getIdeas()} />
                    <button onClick={getIdeas} disabled={isLoading} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 sm:py-2 rounded-lg font-semibold flex items-center justify-center sm:w-40 disabled:opacity-50">{isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Generate Ideas'}</button>
                </div>
            </div>
            <div className="space-y-6">
                {ideas.map((idea, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                            <h4 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{idea.headline}</h4>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">{idea.body}</p>
                            <button onClick={() => saveIdea(idea)} disabled={idea.isSaved} className={`px-4 py-2 rounded-lg font-semibold text-sm flex items-center space-x-2 transition-colors ${idea.isSaved ? 'bg-green-600 text-white cursor-not-allowed' : 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500'}`}><Save size={16} /><span>{idea.isSaved ? 'Saved' : 'Save Idea'}</span></button>
                        </div>
                        <div className="w-full aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center relative">
                            {idea.isGeneratingMedia && <Loader2 className="animate-spin text-indigo-500" size={32} />}
                            {idea.imageUrl && !idea.isGeneratingMedia && <img src={idea.imageUrl} alt="AI Generated" className="w-full h-full object-cover rounded-lg" />}
                            {idea.videoPlaceholderUrl && !idea.isGeneratingMedia && <img src={idea.videoPlaceholderUrl} alt="Video Placeholder" className="w-full h-full object-cover rounded-lg" />}
                            {!idea.imageUrl && !idea.videoPlaceholderUrl && !idea.isGeneratingMedia && (contentType === 'image' ? <ImageIcon className="text-gray-400 dark:text-gray-500" size={48}/> : contentType === 'video' ? <Video className="text-gray-400 dark:text-gray-500" size={48}/> : <span className="text-xs text-gray-500">Text Only Post</span>)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const ShareIcon = ({ platform, content }) => {
    const text = `${content.headline}\n\n${content.body}`;
    const encodedText = encodeURIComponent(text);
    const siteUrl = encodeURIComponent("https://contentflow.ai"); 
    const urls = {
        twitter: `https://twitter.com/intent/tweet?text=${encodedText}`,
        linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${siteUrl}&title=${encodeURIComponent(content.headline)}&summary=${encodedText}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${siteUrl}&quote=${encodedText}`,
        whatsapp: `https://api.whatsapp.com/send?text=${encodedText}`,
        telegram: `https://t.me/share/url?url=${siteUrl}&text=${encodedText}`,
    };
    const handleClick = () => { window.open(urls[platform], '_blank', 'noopener,noreferrer'); };
    const icons = {
        twitter: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>,
        linkedin: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>,
        facebook: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"></path></svg>,
        whatsapp: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.447-4.435-9.884-9.888-9.884-5.448 0-9.886 4.434-9.889 9.885-.002 2.024.603 3.965 1.738 5.631l-.734 2.692 2.709-.714zM16.768 14.411c-.131-.065-1.338-.662-1.545-.736-.207-.073-.357-.109-.507.109-.15.217-.586.736-.719.886-.133.15-.266.168-.497.104s-1.082-.397-2.059-1.272c-.759-.681-1.275-1.516-1.425-1.782-.15-.266-.015-.41.094-.556.098-.133.223-.347.334-.48.111-.133.148-.217.223-.367.075-.15.038-.281-.015-.386s-.507-.607-.697-.832c-.19-.224-.381-.192-.507-.196h-.46c-.15 0-.347.038-.507.281-.159.247-.607.719-.607 1.764s.622 2.051.706 2.191c.084.14.996 1.52 2.418 2.132.347.151.616.241.825.308.209.065.66.059.894-.044.274-.119 1.182-.486 1.349-.951.167-.465.167-.861.116-.951z"></path></svg>,
        telegram: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9.78 18.39l.27-2.82c.02-.23.11-.45.28-.62L18.4 6.84a2.5 2.5 0 00-4.2-2.3L6.32 12.4a2.8 2.8 0 00-.83 1.8L5 18.61a1 1 0 001.15 1.13l4.3-1.69a.5.5 0 01.33-.06zM21 5a3.5 3.5 0 00-4.62-4.83l-.26.1-1.5 1.25a1 1 0 00-.23 1.34l2.5 3.01a1 1 0 001.37.23l1.5-1.25.25-.1A3.5 3.5 0 0021 5z"></path></svg>,
    };
    return (<button onClick={handleClick} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-800 dark:hover:text-white transition-colors">{icons[platform]}</button>);
};

const ShareModal = ({ post, onCancel }) => {
    if (!post) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 w-full max-w-lg shadow-xl">
                <h3 className="text-xl font-bold mb-1">Share Post</h3>
                <div className="my-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <p className="font-bold text-indigo-600 dark:text-indigo-400">{post.headline}</p>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{post.body}</p>
                </div>
                <div className="flex items-center justify-center space-x-2 sm:space-x-4">
                    <ShareIcon platform="twitter" content={post} /><ShareIcon platform="facebook" content={post} /><ShareIcon platform="linkedin" content={post} /><ShareIcon platform="whatsapp" content={post} /><ShareIcon platform="telegram" content={post} />
                </div>
                <div className="text-center mt-6"><button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg font-semibold bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">Close</button></div>
            </div>
        </div>
    );
};
const PostModal = ({ post, onSave, onCancel, date }) => {
    const [headline, setHeadline] = useState(post?.headline || '');
    const [body, setBody] = useState(post?.body || '');
    const handleSubmit = (e) => { e.preventDefault(); onSave({ ...post, headline, body }); };
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 w-full max-w-lg shadow-xl">
                <h3 className="text-xl font-bold mb-1">{post ? 'Edit Post' : 'Create New Post'}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">For {date.toLocaleDateString()}</p>
                <form onSubmit={handleSubmit}>
                    <input value={headline} onChange={e => setHeadline(e.target.value)} placeholder="Headline" className="w-full bg-gray-100 dark:bg-gray-700 p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
                    <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Body" className="w-full bg-gray-100 dark:bg-gray-700 p-3 rounded mb-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
                    {post && (<div className="mb-6"><h4 className="text-sm font-bold mb-2">Share</h4><div className="flex items-center space-x-2"><ShareIcon platform="twitter" content={{headline, body}} /><ShareIcon platform="facebook" content={{headline, body}} /><ShareIcon platform="linkedin" content={{headline, body}} /><ShareIcon platform="whatsapp" content={{headline, body}} /><ShareIcon platform="telegram" content={{headline, body}} /></div></div>)}
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg font-semibold bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">Cancel</button>
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- CONTENT CALENDAR (UPDATED) ---
const ContentCalendar = ({ userId, showNotification }) => {
    const [scheduledPosts, setScheduledPosts] = useState([]);
    const [savedIdeas, setSavedIdeas] = useState([]);
    const [currentDate, setCurrentDate] = useState(() => new Date());
    const [editingPost, setEditingPost] = useState(null);
    const [sharingPost, setSharingPost] = useState(null);
    const [creatingPostDate, setCreatingPostDate] = useState(null);
    const [ideaToSchedule, setIdeaToSchedule] = useState(null);
    const [calendarRequest, setCalendarRequest] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    
    useEffect(() => {
        if (!userId) return;
        const postsQuery = query(collection(db, `artifacts/${appId}/users/${userId}/scheduledPosts`), orderBy("scheduledAt"));
        const postsUnsub = onSnapshot(postsQuery, snapshot => {
            setScheduledPosts(snapshot.docs.map(d => {
                const data = d.data();
                return { ...data, id: d.id, scheduledAt: data.scheduledAt.toDate() };
            }));
        });
        
        const ideasQuery = query(collection(db, `artifacts/${appId}/users/${userId}/contentIdeas`), orderBy("createdAt", "desc"));
        const ideasUnsub = onSnapshot(ideasQuery, snapshot => {
            setSavedIdeas(snapshot.docs.map(d => ({ ...d.data(), id: d.id })));
        });

        return () => {
            postsUnsub();
            ideasUnsub();
        };
    }, [userId]);

    const handleSavePost = useCallback(async (postToSave) => {
        if (!userId) return;
        if (postToSave.id) {
            await updateDoc(doc(db, `artifacts/${appId}/users/${userId}/scheduledPosts`, postToSave.id), { headline: postToSave.headline, body: postToSave.body });
        } else {
             await addDoc(collection(db, `artifacts/${appId}/users/${userId}/scheduledPosts`), {
                headline: postToSave.headline, body: postToSave.body, scheduledAt: creatingPostDate,
                createdAt: serverTimestamp(), autoPost: false, imageUrl: null,
            });
        }
        setEditingPost(null); setCreatingPostDate(null);
        showNotification(postToSave.id ? "Post updated!" : "Post created!", "success");
    }, [userId, creatingPostDate, showNotification]);

    const handleScheduleIdea = useCallback(async (idea, day) => {
        if (!userId || !idea) return;
        const scheduleDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const userPath = `artifacts/${appId}/users/${userId}`;
        const ideaRef = doc(db, `${userPath}/contentIdeas`, idea.id);
        const postRef = doc(db, `${userPath}/scheduledPosts`, idea.id);

        try {
            await runTransaction(db, async transaction => {
                const ideaSnapshot = await transaction.get(ideaRef);
                if (!ideaSnapshot.exists()) {
                    // A concurrent attempt or a retry may have already moved the idea.
                    const postSnapshot = await transaction.get(postRef);
                    if (postSnapshot.exists()) return;
                    throw new Error('This saved idea is unavailable.');
                }

                transaction.set(postRef, {
                    ...ideaSnapshot.data(),
                    scheduledAt: scheduleDate,
                    createdAt: serverTimestamp(),
                    autoPost: false,
                });
                transaction.delete(ideaRef);
            });
            setIdeaToSchedule(null);
            showNotification("Idea scheduled!", "success");
        } catch (error) {
            console.error('Failed to schedule idea:', error);
            showNotification("Could not schedule this idea. Please try again.", "error");
        }
    }, [userId, currentDate, showNotification]);


    const toggleAutoPost = useCallback(async (post) => {
        if(!userId) return;
        await updateDoc(doc(db, `artifacts/${appId}/users/${userId}/scheduledPosts`, post.id), { autoPost: !post.autoPost });
    }, [userId]);

    const generateAICalendar = useCallback(async () => {
        if (!calendarRequest.trim() || !userId) return;
        setIsGenerating(true);
        const systemPrompt = "You are an expert content strategist. A user wants a content plan. Generate 7 content ideas for their request. For each idea, provide a unique 'headline' and a 'body'. Respond with a valid JSON array of 7 objects. Do not include any text outside of the JSON array.";
        const payload = { contents: [{ parts: [{ text: calendarRequest }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, generationConfig: { responseMimeType: "application/json" } };
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error("API Error");
            const result = await response.json(); const ideas = JSON.parse(result.candidates[0].content.parts[0].text);
            const today = new Date();
            for (let i = 0; i < ideas.length; i++) {
                const scheduleDate = new Date(today); scheduleDate.setDate(today.getDate() + i);
                await addDoc(collection(db, `artifacts/${appId}/users/${userId}/scheduledPosts`), {
                    headline: ideas[i].headline, body: ideas[i].body, scheduledAt: scheduleDate, createdAt: serverTimestamp(), autoPost: false, imageUrl: null
                });
            }
            setCalendarRequest('');
            showNotification("AI calendar generated successfully!", "success");
        } catch (e) { 
            console.error("Calendar generation failed", e);
            showNotification("Failed to generate AI calendar.", "error");
        }
        finally { setIsGenerating(false); }
    }, [calendarRequest, userId, showNotification]);

    const changeMonth = (offset) => {
        setCurrentDate(date => new Date(date.getFullYear(), date.getMonth() + offset, 1));
    };

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <div className="h-full">
            {sharingPost && <ShareModal post={sharingPost} onCancel={() => setSharingPost(null)} />}
            {(editingPost || creatingPostDate) && <PostModal post={editingPost} onSave={handleSavePost} onCancel={() => { setEditingPost(null); setCreatingPostDate(null); }} date={editingPost?.scheduledAt || creatingPostDate} />}
            {ideaToSchedule && <ScheduleModal idea={ideaToSchedule} daysInMonth={daysInMonth} onSchedule={handleScheduleIdea} onCancel={() => setIdeaToSchedule(null)} />}
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><BrainCircuit /> AI Calendar Generation</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Describe your goal, and the AI will generate a 7-day content plan and automatically add it to your calendar.</p>
                 <div className="flex flex-col sm:flex-row gap-4">
                    <input type="text" value={calendarRequest} onChange={e => setCalendarRequest(e.target.value)} placeholder="e.g., 'A week of engaging posts for my new coffee shop'" className="flex-grow bg-gray-100 dark:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                    <button onClick={generateAICalendar} disabled={isGenerating} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center disabled:opacity-50">{isGenerating ? <Loader2 className="animate-spin" /> : 'Generate Plan'}</button>
                 </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-[3] bg-white dark:bg-gray-800 p-2 sm:p-6 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-4">
                        <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">&lt;</button>
                        <h2 className="text-xl sm:text-2xl font-bold text-center">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                        <button type="button" onClick={() => changeMonth(1)} aria-label="Next month" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">&gt;</button>
                    </div>
                    <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">Auto-post is a demo preference. Use Share Post to share scheduled content.</p>
                    <div className="grid grid-cols-7 gap-1 sm:gap-2">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <div key={`${day}-${index}`} className="text-center font-bold text-gray-500 dark:text-gray-400 text-xs sm:text-base">{day}</div>)}
                        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
                        {calendarDays.map(day => {
                            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                            const postsForDay = scheduledPosts.filter(p => p.scheduledAt.toDateString() === date.toDateString());
                            return (
                                <div key={day} className="border border-gray-200 dark:border-gray-700 h-32 sm:h-40 p-1 sm:p-2 overflow-y-auto rounded relative group">
                                    <div className="font-bold text-xs sm:text-base">{day}</div>
                                    <button onClick={() => setCreatingPostDate(date)} className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-500 dark:text-indigo-400 hover:scale-110"><PlusCircle size={18}/></button>
                                    {postsForDay.map(post => (
                                        <div key={post.id} className="bg-indigo-600 text-white p-2 rounded mt-1 text-xs cursor-pointer">
                                            {(post.imageUrl || post.videoPlaceholderUrl) && <img src={post.imageUrl || post.videoPlaceholderUrl} alt="post visual" className="w-full h-10 object-cover rounded mb-1"/>}
                                            <p className="font-bold truncate">{post.headline}</p>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-2">
                                                    <input type="checkbox" checked={Boolean(post.autoPost)} onChange={() => toggleAutoPost(post)} className="toggle-checkbox" title="Demo auto-post preference" aria-label="Demo auto-post preference"/>
                                                    <button onClick={() => setSharingPost(post)} title="Share Post"><Share2 size={14}/></button>
                                                </div>
                                                <button onClick={() => setEditingPost(post)} title="Edit Post"><Edit size={14}/></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="flex-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow lg:max-h-[85vh] overflow-y-auto">
                    <h3 className="text-xl font-bold mb-4">Saved Ideas</h3>
                    <div className="space-y-4">
                        {savedIdeas.length > 0 ? savedIdeas.map(idea => (
                            <div key={idea.id} className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
                                <p className="font-semibold text-sm">{idea.headline}</p>
                                <button onClick={() => setIdeaToSchedule(idea)} className="text-indigo-600 dark:text-indigo-400 hover:underline text-xs mt-2 font-bold">Schedule</button>
                            </div>
                        )) : <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">Your saved ideas will appear here.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};
const ScheduleModal = ({ idea, daysInMonth, onSchedule, onCancel }) => {
    const [day, setDay] = useState('');
    const [isScheduling, setIsScheduling] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const dayNum = Number(day);
        if (isScheduling || !Number.isInteger(dayNum) || dayNum < 1 || dayNum > daysInMonth) return;

        setIsScheduling(true);
        try {
            await onSchedule(idea, dayNum);
        } finally {
            setIsScheduling(false);
        }
    };
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div role="dialog" aria-modal="true" aria-labelledby="schedule-idea-title" className="bg-white dark:bg-gray-800 rounded-lg p-8 w-full max-w-md shadow-xl">
                <h3 id="schedule-idea-title" className="text-xl font-bold mb-4">Schedule Idea</h3>
                <p className="font-semibold text-indigo-600 dark:text-indigo-400 mb-4 truncate">{idea.headline}</p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="day-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Enter day to schedule (1-{daysInMonth})</label>
                    <input id="day-input" type="number" value={day} onChange={e => setDay(e.target.value)} min="1" max={daysInMonth} className="w-full bg-gray-100 dark:bg-gray-700 p-3 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500" required autoFocus />
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={onCancel} disabled={isScheduling} className="px-6 py-2 rounded-lg font-semibold bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50">Cancel</button>
                        <button type="submit" disabled={isScheduling} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50">{isScheduling ? 'Scheduling…' : 'Schedule'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- Analytics Component (No changes) ---
const Analytics = ({ userId, theme }) => {
    const engagementData = [ { name: 'Likes', value: 400 }, { name: 'Comments', value: 150 }, { name: 'Shares', value: 75 } ];
    const performanceData = [ { name: 'Jan', CTR: 2.1, Engagement: 3.5 }, { name: 'Feb', CTR: 2.5, Engagement: 4.1 }, { name: 'Mar', CTR: 2.8, Engagement: 4.8 }, { name: 'Apr', CTR: 3.1, Engagement: 5.2 } ];
    const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];
    const tooltipStyle = { backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: 'none', color: theme === 'dark' ? '#ffffff' : '#1f2937', borderRadius: '0.5rem' };
    const axisStrokeColor = theme === 'dark' ? '#9ca3af' : '#6b7280';
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold mb-4">Engagement Breakdown</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={engagementData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>{engagementData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}</Pie>
                            <Tooltip itemStyle={{color: tooltipStyle.color}} contentStyle={tooltipStyle}/><Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold mb-4">Performance Over Time</h3>
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={performanceData}>
                            <XAxis dataKey="name" stroke={axisStrokeColor} /><YAxis stroke={axisStrokeColor} />
                            <Tooltip itemStyle={{color: tooltipStyle.color}} contentStyle={tooltipStyle}/><Legend />
                            <Bar dataKey="CTR" fill="#8884d8" name="Click-Through Rate (%)" /><Bar dataKey="Engagement" fill="#82ca9d" name="Engagement Rate (%)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

// --- Integrations Component (No changes) ---
const Integrations = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Integrations</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Connect Your Social Accounts</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">The calendar's Auto-post switch saves a demo preference. Use the calendar's Share Post action to share content today.</p>
                <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>
                <h4 className="text-lg font-bold mb-2">How Does It Work?</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">For security, direct posting from a browser application isn't possible. A full implementation of this feature requires a secure server-side component that would:</p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                    <li>Securely store your authorization to post on your behalf (via OAuth).</li>
                    <li>Run a check every minute to see if any posts are scheduled to be published.</li>
                    <li>Use the official Instagram Graph API to post the content and caption at the scheduled time.</li>
                </ol>
            </div>
        </div>
    )
}

// --- NEW: About Component ---
const About = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">About ContentFlow AI</h2>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow space-y-6">
                <div>
                    <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Our Purpose</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                        ContentFlow AI was created in October 2025 to solve the challenges of modern digital marketing. By leveraging artificial intelligence, it automates the entire content lifecycle—from audience discovery and ideation to scheduling and analytics—freeing up marketers to focus on strategy and creativity.
                    </p>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700"></div>
                <div>
                    <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">The Creator</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                        This application was designed and developed by <strong>Pranav Dhawale</strong>.
                    </p>
                </div>
            </div>
        </div>
    );
};

// --- NEW: Help & Support Component ---
const HelpAndSupport = ({ userId, showNotification }) => {
    const [feedback, setFeedback] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        if (!feedback.trim() || !userId) return;
        setIsSubmitting(true);
        try {
            await addDoc(collection(db, `artifacts/${appId}/public/data/feedback`), {
                feedbackText: feedback,
                submittedAt: serverTimestamp(),
                user: { id: userId, email: auth.currentUser?.email, name: auth.currentUser?.displayName }
            });
            setFeedback('');
            showNotification("Thank you for your feedback!", "success");
        } catch (error) {
            console.error("Feedback submission failed:", error);
            showNotification("Could not send feedback.", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const faqs = [
        {
            q: 'How does AI Calendar Generation work?',
            a: 'Simply type a goal or a topic into the input box on the Calendar page (e.g., "a week of posts about healthy eating"). Our AI will analyze your request and automatically generate a 7-day content plan, complete with headlines and post bodies, and place it on your calendar.'
        },
        {
            q: 'How do I generate an image for a post?',
            a: 'In the Content Ideation page, after generating ideas, each idea card will have a "Generate Image" button. Click it, and the AI will create an image based on the headline. This image will be saved with the idea and appear on the calendar.'
        },
        {
            q: 'Is my data secure?',
            a: 'Absolutely. We use Google Firebase for secure authentication and database management. All your data is tied to your unique user ID and protected by industry-standard security rules. We never see or store your social media passwords.'
        }
    ];

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Help & Support</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
                    <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index}>
                                <h4 className="font-semibold text-indigo-600 dark:text-indigo-400">{faq.q}</h4>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow">
                    <h3 className="text-xl font-bold mb-4">Submit Feedback</h3>
                    <form onSubmit={handleFeedbackSubmit}>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">Have a suggestion or encountered an issue? Let us know!</p>
                         <textarea 
                            value={feedback} 
                            onChange={e => setFeedback(e.target.value)}
                            placeholder="Your feedback..."
                            className="w-full bg-gray-100 dark:bg-gray-700 p-3 rounded mb-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                        <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
                            {isSubmitting ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                            {isSubmitting ? "Sending..." : "Send Feedback"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

