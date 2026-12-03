import React from 'react';
import { CheckCircle } from 'lucide-react';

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

export default ToastNotification;
