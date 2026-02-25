"use client";

import * as React from "react";

type ToastMessage = { id: number; message: string };

const ToastContext = React.createContext<{ push: (message: string) => void } | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [messages, setMessages] = React.useState<ToastMessage[]>([]);

    const push = React.useCallback((message: string) => {
        const id = Date.now();
        setMessages((prev) => [...prev, { id, message }]);
        setTimeout(() => {
            setMessages((prev) => prev.filter((item) => item.id !== id));
        }, 2500);
    }, []);

    return (
        <ToastContext.Provider value={{ push }}>
            {children}
            <div className="fixed bottom-4 right-4 z-50 flex w-full max-w-xs flex-col gap-2">
                {messages.map((item) => (
                    <div key={item.id} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm">
                        {item.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = React.useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used inside ToastProvider");
    }

    return context;
}
