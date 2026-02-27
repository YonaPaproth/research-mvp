import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Database, Search, ShieldAlert, FileText } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Investigative Data App",
    description: "Entity resolution and sanctions matching",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} min-h-screen bg-slate-50 text-slate-900`}>
                <div className="flex h-screen overflow-hidden">
                    {/* Sidebar */}
                    <aside className="w-64 bg-slate-900 text-white flex flex-col">
                        <div className="p-4 bg-slate-950 flex items-center space-x-2">
                            <ShieldAlert className="w-6 h-6 text-red-500" />
                            <span className="font-bold text-lg tracking-tight">Investigator</span>
                        </div>
                        <nav className="flex-1 p-4 space-y-2">
                            <Link href="/" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
                                <Search className="w-5 h-5 text-slate-400" />
                                <span>Entity Search</span>
                            </Link>
                            <Link href="/sanctions" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
                                <Database className="w-5 h-5 text-slate-400" />
                                <span>Sanctions</span>
                            </Link>
                            <Link href="/review" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
                                <FileText className="w-5 h-5 text-slate-400" />
                                <span>Match Review</span>
                            </Link>
                        </nav>
                        <div className="p-4 border-t border-slate-800">
                            <Link href="/login" className="text-sm text-slate-400 hover:text-white transition-colors">
                                Sign In
                            </Link>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 overflow-y-auto p-8">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
