import React from 'react';
import { Link } from 'react-router-dom';
import { Home, User } from 'lucide-react';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-primary hover:text-primary-dark transition-colors duration-300">
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <Home size={24} className="text-primary" />
                    </div>
                    <span className="tracking-tight">LuxeEstate</span>
                </Link>
                <div className="hidden md:flex space-x-8">
                    <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">Home</Link>
                    <Link to="/listings" className="text-gray-600 hover:text-primary font-medium transition-colors">Listings</Link>
                    <Link to="/about" className="text-gray-600 hover:text-primary font-medium transition-colors">About</Link>
                </div>
                <div className="flex space-x-4 items-center">
                    <SignedOut>
                        <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-primary font-medium transition-colors">
                            <User size={20} />
                            <span>Login</span>
                        </Link>
                        <Link to="/register" className="bg-primary text-white px-5 py-2.5 rounded-full font-medium hover:bg-primary-dark transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50">
                            Sign Up
                        </Link>
                    </SignedOut>
                    <SignedIn>
                        <Link to="/dashboard" className="text-gray-600 hover:text-primary mr-4 font-medium transition-colors">Dashboard</Link>
                        <UserButton />
                    </SignedIn>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
