"use client";

import { useState } from "react";
import { Search, ShieldAlert } from "lucide-react";

export default function SanctionsSearch() {
    const [query, setQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-red-400 flex items-center gap-3">
                    <ShieldAlert className="w-8 h-8 text-red-500" />
                    Sanctions Database
                </h1>
                <p className="text-slate-500 mt-2">Search direct entries from global sanctions and consolidated lists.</p>
            </header>

            <form onSubmit={handleSearch} className="relative">
                <div className="relative flex items-center">
                    <Search className="absolute left-4 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by sanctioned name, alias, or ID..."
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-red-200 shadow-sm focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all text-lg bg-red-50/30"
                    />
                    <button
                        type="submit"
                        className="absolute right-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Search Lists
                    </button>
                </div>
            </form>

            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
                Enter a query to view raw sanctions entries.
            </div>
        </div>
    );
}
