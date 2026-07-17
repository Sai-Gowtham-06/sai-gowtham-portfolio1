import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-6 border-t border-white/5 bg-dark-bg text-center">
            <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
                Made with <Heart className="w-4 h-4 text-neon-purple fill-current" /> and React.js by Sai Gowtham
            </p>
            <p className="text-gray-600 text-xs mt-2">© 2026 All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;
