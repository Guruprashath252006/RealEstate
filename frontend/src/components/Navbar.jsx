import React from 'react';
import { Link } from 'react-router-dom';
import { Home, User } from 'lucide-react';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

const Navbar = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-blue-600">
                    <Home size={24} />
                    <span>RealEstate</span>
                </Link>
                <div className="hidden md:flex space-x-6">
                    <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
                    <Link to="/listings" className="text-gray-600 hover:text-blue-600">Listings</Link>
                    <Link to="/about" className="text-gray-600 hover:text-blue-600">About</Link>
                </div>
                <div className="flex space-x-4 items-center">
                    <SignedOut>
                        <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
                            <User size={20} />
                            <span>Login</span>
                        </Link>
                        <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                            Sign Up
                        </Link>
                    </SignedOut>
                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
