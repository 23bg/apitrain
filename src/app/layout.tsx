import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
    title: "APItrain Cloud",
    description: "OpenAPI to MCP tools control plane",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
                <ToastProvider>{children}</ToastProvider>
            </body>
        </html>
    );
}
