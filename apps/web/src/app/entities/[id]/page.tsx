"use client";

import { Building2, Download, Network, FileKey, ShieldAlert, Link as LinkIcon } from "lucide-react";

export default function EntityDetail({ params }: { params: { id: string } }) {
    const mockEntity = {
        name: "GmbH Alpha Holdings",
        type: "ORGANIZATION",
        country: "DE",
        identifiers: [{ type: "REGISTRATION_NUMBER", value: "HRB 12345" }]
    };

    const exportEvidence = () => {
        const data = JSON.stringify({ entity: mockEntity, timestamp: new Date(), evidenceLog: [] }, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `evidence-pack-${params.id}.json`;
        a.click();
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header and Details */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl opacity-50" />

                <div className="flex justify-between items-start relative z-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-full tracking-wide">
                                {mockEntity.type}
                            </span>
                            <span className="text-slate-500 text-sm flex items-center gap-1">
                                <Building2 className="w-4 h-4" />
                                {mockEntity.country}
                            </span>
                        </div>
                        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{mockEntity.name}</h1>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {mockEntity.identifiers.map(id => (
                                <div key={id.value} className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-sm font-mono text-slate-600">
                                    <FileKey className="w-4 h-4" />
                                    {id.type}: <span className="text-slate-900 font-semibold">{id.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={exportEvidence}
                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-xl font-semibold transition-colors shadow-sm"
                    >
                        <Download className="w-5 h-5" />
                        Export Evidence Pack
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column - Relationship Graph */}
                <div className="md:col-span-2 space-y-4">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Network className="w-5 h-5 text-slate-400" />
                        Relationship Graph
                    </h2>
                    <div className="bg-slate-900 rounded-2xl h-[400px] p-6 relative flex items-center justify-center overflow-hidden border border-slate-800 shadow-inner">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                        {/* Mock Graph Visual */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl shadow-lg flex items-center gap-3 w-64">
                                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">IH</div>
                                <div>
                                    <div className="text-white font-semibold">Ivan Holdings</div>
                                    <div className="text-slate-400 text-xs text-left">Parent Company</div>
                                </div>
                            </div>

                            <div className="h-16 w-0.5 bg-blue-500/50 relative">
                                <div className="absolute top-1/2 left-4 text-xs font-mono text-blue-400 -translate-y-1/2 bg-slate-900 px-2">100% OWNERSHIP</div>
                            </div>

                            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.2)] flex items-center gap-3 w-64">
                                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white"><Building2 className="w-5 h-5" /></div>
                                <div>
                                    <div className="text-white font-semibold">{mockEntity.name}</div>
                                    <div className="text-blue-300 text-xs text-left">Target Entity</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Right Column - Audit & Sanctions matches */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-red-500" />
                        Risk & Evidence
                    </h2>

                    <div className="bg-white border-l-4 border-red-500 rounded-r-xl p-5 shadow-sm space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-red-700 font-bold text-sm">SANCTIONS MATCH</span>
                            <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-bold">92% CONFIDENCE</span>
                        </div>
                        <p className="text-sm text-slate-600">This entity is strongly linked to "Alpha Holdings Ltd", currently on the EU Consolidated List of Sanctions.</p>
                        <button className="text-blue-600 text-sm font-semibold hover:underline">View review details →</button>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                        <h3 className="font-semibold text-slate-900">Audit Trail</h3>
                        <div className="space-y-3 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">

                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white bg-slate-200 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full"></div>
                                </div>
                                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] text-xs text-slate-500">
                                    <div className="font-semibold text-slate-900 text-sm">Data Ingested</div>
                                    <div>Origin: Handelsregister Extract</div>
                                    <div className="font-mono text-[10px] mt-1 text-slate-400">2024-02-27T10:23:45Z</div>
                                </div>
                            </div>

                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-5 h-5 rounded-full border border-white bg-blue-100 text-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                </div>
                                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] text-xs text-slate-500 text-right">
                                    <div className="font-semibold text-slate-900 text-sm">Match Algorithm Ran</div>
                                    <div>Found 1 potential hit</div>
                                    <div className="font-mono text-[10px] mt-1 text-slate-400">2024-02-27T10:24:12Z</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
