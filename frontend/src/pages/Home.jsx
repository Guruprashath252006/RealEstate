import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const Home = () => {
    const [listings, setListings] = useState([]);

    useEffect(() => {
        api.get('/listings/')
            .then(response => {
                // Get most recent 3 listings
                setListings(response.data.results ? response.data.results.slice(0, 3) : response.data.slice(0, 3));
            })
            .catch(error => console.error("Error fetching listings:", error));
    }, []);

    return (
        <div className="bg-background min-h-screen pt-20">
            {/* Hero Section */}
            <header className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-32 text-center overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>

                <div className="relative container mx-auto px-4 z-10">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                        Find Your <span className="text-secondary-light">Dream Home</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-2xl mx-auto font-light">
                        Discover the most exclusive properties in your area with our premium real estate listings.
                    </p>
                    <Link to="/listings" className="inline-block bg-white text-primary-dark px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                        View Listings
                    </Link>
                </div>
            </header>

            {/* Featured Listings */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Properties</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {listings.map(listing => (
                        <div key={listing.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                            <div className="relative h-64 bg-gray-200 overflow-hidden">
                                {listing.photo_main ? (
                                    <img
                                        src={listing.photo_main}
                                        alt={listing.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 bg-gray-100">
                                        <span className="font-medium">No Image Available</span>
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-primary-dark font-bold text-sm shadow-sm">
                                    For Sale
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-primary transition-colors">{listing.title}</h3>
                                <p className="text-gray-500 mb-4 flex items-center">
                                    <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    {listing.city}, {listing.state}
                                </p>
                                <div className="flex justify-between items-end border-t border-gray-100 pt-4 mt-4">
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Price</p>
                                        <p className="text-2xl font-bold text-primary">₹{listing.price.toLocaleString('en-IN')}</p>
                                    </div>
                                    <Link to={`/listings/${listing.id}`} className="text-primary hover:text-primary-dark font-semibold text-sm hover:underline">
                                        View Details →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
