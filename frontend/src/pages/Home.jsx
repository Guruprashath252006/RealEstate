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
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <header className="bg-blue-700 text-white py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream Home</h1>
                <p className="text-lg mb-8">Browse the best properties in your area</p>
                <Link to="/listings" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                    View Listings
                </Link>
            </header>

            {/* Featured Listings */}
            <section className="container mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold text-center mb-8">Featured Properties</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {listings.map(listing => (
                        <div key={listing.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                            <div className="h-48 bg-gray-300">
                                {/* Placeholder for image as we might not have actual image URLs setup correctly yet */}
                                {listing.photo_main ? (
                                    <img src={listing.photo_main} alt={listing.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-500">No Image</div>
                                )}
                            </div>
                            <div className="p-4">
                                <h3 className="text-xl font-semibold mb-2">{listing.title}</h3>
                                <p className="text-gray-600 mb-2">{listing.city}, {listing.state}</p>
                                <p className="text-blue-600 font-bold">${listing.price.toLocaleString()}</p>
                                <Link to={`/listings/${listing.id}`} className="mt-4 block text-center bg-blue-600 text-white py-2 rounded">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
