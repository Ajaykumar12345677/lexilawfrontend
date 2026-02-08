import React from 'react';
import { BookOpen, AlertTriangle, Gavel, CheckCircle, Info, ExternalLink } from 'lucide-react';

const ResultCard = ({ result, index }) => {
    // Determine source link based on section code
    const isIPC = result.code.includes('IPC');
    const detailsLink = isIPC
        ? "https://devgan.in/all_sections_ipc.php"
        : "https://devgan.in/all_sections_crpc.php";

    return (
        <div
            className="bg-white rounded-xl shadow-lg shadow-gray-200/50 border border-gray-100 overflow-hidden mb-8 animate-fade-up"
            style={{ animationDelay: `${index * 150}ms` }}
        >
            {/* Header */}
            <div className="bg-primary/5 border-b border-primary/10 p-4 flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100">
                    <Gavel className="w-5 h-5 text-primary" />
                </div>
                <div>
                    <span className="text-xs font-bold text-primary tracking-wider uppercase bg-primary/10 px-2 py-0.5 rounded-full">
                        {result.code}
                    </span>
                    <h3 className="text-lg font-heading font-semibold text-gray-800 leading-tight mt-0.5">
                        {result.title}
                    </h3>
                </div>
            </div>

            <div className="p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-2">

                {/* Description Comparison */}
                <div className="col-span-2">
                    <div className="mb-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Original Legal Text</h4>
                        <p className="text-gray-600 font-serif leading-relaxed text-sm bg-gray-50 p-3 rounded border border-gray-200 italic">
                            "{result.description}"
                        </p>
                    </div>

                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Info className="w-5 h-5 text-blue-600" />
                            <h4 className="font-semibold text-gray-800">Simplified Explanation</h4>
                        </div>
                        <p className="text-gray-700 bg-blue-50/50 p-4 rounded-lg border border-blue-100 leading-relaxed text-base font-medium">
                            {result.simplified_explanation}
                        </p>
                    </div>
                </div>

                {/* Punishment & Details */}
                <div className="col-span-2">
                    <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                        <h4 className="font-semibold text-gray-700">Legal Consequences</h4>
                    </div>
                    <div className="bg-amber-50 p-5 rounded-xl border border-amber-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <span className="text-xs font-bold text-amber-700 uppercase block mb-1">Punishment</span>
                            <p className="text-gray-800 font-bold text-sm">{result.punishment}</p>
                            <a
                                href={detailsLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-amber-700/80 hover:text-amber-900 font-medium mt-2 underline decoration-amber-700/30 hover:decoration-amber-900 pointer-events-auto"
                            >
                                Click here for full details <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center md:text-left">
                            <div>
                                <span className="text-[10px] font-bold text-amber-600 uppercase block">Cognizable</span>
                                <p className="text-gray-800 text-xs font-medium">{result.cognizable || 'N/A'}</p>
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-amber-600 uppercase block">Bailable</span>
                                <p className="text-gray-800 text-xs font-medium">{result.bailable || 'N/A'}</p>
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-amber-600 uppercase block">Court</span>
                                <p className="text-gray-800 text-xs font-medium">{result.court || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Guidance */}
                <div className="col-span-2">
                    <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <h4 className="font-semibold text-gray-700">General Guidance & Steps</h4>
                    </div>
                    <div className="bg-emerald-50 rounded-lg border border-emerald-100 overflow-hidden">
                        <ul className="divide-y divide-emerald-100/50">
                            {result.guidance.map((step, idx) => (
                                <li key={idx} className="p-3 flex items-start gap-3 text-gray-700 text-sm">
                                    <span className="w-5 h-5 flex-shrink-0 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                                        {idx + 1}
                                    </span>
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="bg-emerald-100/50 p-2 text-center text-xs text-emerald-700 font-medium border-t border-emerald-200">
                            ⚠️ LexiLaw provides general guidance only.
                            <span className="font-bold"> Always consult a qualified lawyer for specific advice.</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};


const ResultsList = ({ results }) => {
    if (!results) return null;

    if (results.length === 0) {
        return (
            <div className="text-center py-12 animate-fade-up">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-medium text-gray-800">No matching sections found</h3>
                <p className="text-gray-500 mt-2">Try describing your issue with more detail.</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-heading font-semibold text-gray-700 mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                Found {results.length} Relevant Matches
            </h2>
            {results.map((res, idx) => (
                <ResultCard key={idx} result={res} index={idx} />
            ))}
        </div>
    );
};

export default ResultsList;
