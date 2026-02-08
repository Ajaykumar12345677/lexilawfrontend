import React, { useState } from 'react';
import { MessageSquare, ArrowRight, Loader2 } from 'lucide-react';

const InputSection = ({ onAnalyze, loading }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAnalyze(text);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto my-12 animate-fade-up">
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 p-8 transition-all hover:shadow-2xl hover:shadow-blue-900/10">
                <h2 className="text-2xl font-heading font-semibold text-gray-800 mb-2 text-center">
                    What happened?
                </h2>
                <p className="text-gray-500 text-center mb-6">
                    Describe your problem in plain English. We'll find the relevant law.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="relative">
                        <textarea
                            className="w-full min-h-[120px] p-4 text-lg bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-gray-700 placeholder:text-gray-400"
                            placeholder="e.g., Someone beat me during an argument..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <div className="mt-6 flex justify-center">
                        <button
                            type="submit"
                            disabled={loading || !text.trim()}
                            className="group relative flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white text-lg font-medium rounded-xl hover:bg-blue-800 focus:ring-4 focus:ring-primary/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all w-full sm:w-auto"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    Understand My Rights
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InputSection;
