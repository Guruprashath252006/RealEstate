import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const Listings = () => {
    const [listings, setListings] = useState([]);

    useEffect(() => {
        api.get('/listings/')
            .then(response => {
                setListings(response.data.results || response.data);
            })
            .catch(error => console.error("Error fetching listings:", error));
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Property Listings</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {listings.map(listing => (
                    <div key={listing.id} className="bg-white rounded-lg shadow opacity-100 hover:shadow-lg transition border border-gray-200">
                        <div className="h-48 bg-gray-200 relative">
                            {listing.photo_main ? (
                                <img src={listing.photo_main} alt={listing.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                            )}
                            <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 text-xs rounded">
                                {listing.is_published ? 'For Sale' : 'Sold'}
                            </div>
                        </div>
                        <div className="p-4">
                            <h2 className="text-xl font-semibold mb-1">{listing.title}</h2>
                            <p className="text-gray-500 text-sm mb-3">{listing.address}</p>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-2xl font-bold text-blue-600">${listing.price.toLocaleString()}</span>
                                <span className="text-sm text-gray-500">{listing.sqft} sqft</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600 border-t pt-2">
                                <span>{listing.bedrooms} Beds</span>
                                <span>{listing.bathrooms} Baths</span>
                                <span>{listing.garage} Garage</span>
                            </div>
                            <Link to={`/listings/${listing.id}`} className="mt-4 block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition">
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Listings;
