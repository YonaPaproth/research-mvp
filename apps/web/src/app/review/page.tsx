"use client";

import { CheckCircle, XCircle, AlertTriangle, MessageSquare } from "lucide-react";

export default function ReviewQueue() {
    // Mock data for review queue
    const mockMatches = [
        {
            id: "1",
            entityName: "GmbH Alpha Holdings",
            sanctionName: "Alpha Holdings Ltd (Sanctioned)",
            score: 0.92,
            method: "Vector Similarity + Exact Alias",
            status: "NEEDS_REVIEW"
        },
        {
            id: "2",
            entityName: "Ivan Petrovich",
            sanctionName: "Ivan Petrov (Associated Entity)",
            score: 0.85,
            method: "Fuzzy Name Match",
            status: "NEEDS_REVIEW"
        }
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-slate-900">Match Review Queue</h1>
                <p className="text-slate-500 mt-2">Review algorithmically generated matches between corporate data and sanctions lists.</p>
            </header>

            <div className="space-y-4">
                {mockMatches.map(match => (
                    <div key={match.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-700 rounded-md">
                                        {match.status.replace("_", " ")}
                                    </span>
                                    <span className="text-sm text-slate-500">Confidence: {Math.round(match.score * 100)}%</span>
                                    <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded">Method: {match.method}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{match.entityName}</h3>
                                <p className="text-slate-500 flex items-center gap-2 mt-1">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                    Matched against: <span className="font-semibold text-slate-800">{match.sanctionName}</span>
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium">
                                    <MessageSquare className="w-4 h-4" />
                                    Notes
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 rounded-lg transition-colors font-medium">
                                    <CheckCircle className="w-4 h-4" />
                                    Confirm Match
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-lg transition-colors font-medium">
                                    <XCircle className="w-4 h-4" />
                                    Reject
                                </button>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100">
                            <p className="text-sm text-slate-500">
                                <strong>Evidence:</strong> Requires review of corporate ownership structures vs known aliases on the EU Consolidated List.
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
