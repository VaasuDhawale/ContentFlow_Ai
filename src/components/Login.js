import React, { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup, signInAnonymously } from 'firebase/auth';
import AppIcon from './AppIcon';

const Login = ({ auth }) => {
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

export default Login;
