import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import SearchFilter from '../components/SearchFilter';

const Listings = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchListings = (params = {}) => {
        setLoading(true);
        // Use 'search' endpoint if params exist, otherwise 'listings'
        const endpoint = Object.values(params).some(val => val) ? '/listings/search/' : '/listings/';

        api.get(endpoint, { params })
            .then(response => {
                setListings(response.data.results || response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching listings:", error);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchListings();
    }, []);

    const handleSearch = (filters) => {
        fetchListings(filters);
    };

    return (
        <div className="bg-background min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Property Listings</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Browse our extensive collection of premium properties found in the most desirable locations.</p>
                </div>

                <div className="mb-10">
                    <SearchFilter onSearch={handleSearch} />
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {listings.map(listing => (
                            <div key={listing.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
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
                                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${listing.is_published ? 'bg-secondary text-white' : 'bg-red-500 text-white'}`}>
                                        {listing.is_published ? 'For Sale' : 'Sold'}
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                        <p className="text-white font-bold text-xl">₹{listing.price.toLocaleString('en-IN')}</p>
                                    </div>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <h2 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-primary transition-colors line-clamp-1">{listing.title}</h2>
                                    <p className="text-gray-500 text-sm mb-4 flex items-start">
                                        <svg className="w-4 h-4 mr-1 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        <span className="line-clamp-1">{listing.address}</span>
                                    </p>

                                    <div className="grid grid-cols-3 gap-2 py-4 border-t border-gray-100 mt-auto">
                                        <div className="text-center">
                                            <span className="block font-bold text-gray-700">{listing.bedrooms}</span>
                                            <span className="text-xs text-gray-400 uppercase">Beds</span>
                                        </div>
                                        <div className="text-center border-l border-r border-gray-100">
                                            <span className="block font-bold text-gray-700">{listing.bathrooms}</span>
                                            <span className="text-xs text-gray-400 uppercase">Baths</span>
                                        </div>
                                        <div className="text-center">
                                            <span className="block font-bold text-gray-700">{listing.sqft}</span>
                                            <span className="text-xs text-gray-400 uppercase">Sqft</span>
                                        </div>
                                    </div>

                                    <Link to={`/listings/${listing.id}`} className="mt-4 block w-full bg-primary/5 text-primary text-center py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Listings;
