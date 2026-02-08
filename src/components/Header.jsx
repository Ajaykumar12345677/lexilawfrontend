import React from 'react';
import { Scale } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-5xl">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <Scale className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-xl font-heading font-bold text-primary tracking-tight">LexiLaw</h1>
                        <p className="text-xs text-gray-500 font-medium">Understand the law. Simply.</p>
                    </div>
                </div>

                <a href="#disclaimer" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">
                    Disclaimer
                </a>
            </div>
        </header>
    );
};

export default Header;
