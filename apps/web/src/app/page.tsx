"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function EntitySearch() {
    const [query, setQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Implementation for Supabase search here
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500">
                    Entity Search
                </h1>
                <p className="text-slate-500 mt-2">Search companies and individuals across all ingested data sources.</p>
            </header>

            <form onSubmit={handleSearch} className="relative">
                <div className="relative flex items-center">
                    <Search className="absolute left-4 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name, LEI, or registration number..."
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-lg"
                    />
                    <button
                        type="submit"
                        className="absolute right-2 px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        Search
                    </button>
                </div>
            </form>

            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
                Enter a search query to explore entity ownership and sanctions links.
            </div>
        </div>
    );
}
