import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, MapPin, Bed, Bath, Car, Maximize } from 'lucide-react';

const ListingDetails = () => {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/listings/${id}/`)
            .then(response => {
                setListing(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching listing details:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!listing) return <div className="text-center py-20">Listing not found</div>;

    const images = [
        listing.photo_main,
        listing.photo_1,
        listing.photo_2,
        listing.photo_3,
        listing.photo_4,
        listing.photo_5,
        listing.photo_6
    ].filter(Boolean);

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/listings" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
                <ArrowLeft size={20} className="mr-2" /> Back to Listings
            </Link>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Image Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-2">
                    {images.map((img, index) => (
                        <div key={index} className={`h-64 md:h-96 ${index === 0 ? 'md:col-span-2 md:h-[500px]' : ''}`}>
                            <img src={img} alt={listing.title} className="w-full h-full object-cover rounded" />
                        </div>
                    ))}
                </div>

                <div className="p-8">
                    <div className="flex flex-wrap justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2 text-gray-800">{listing.title}</h1>
                            <div className="flex items-center text-gray-600 mb-4">
                                <MapPin size={20} className="mr-2 text-blue-600" />
                                <span>{listing.address}, {listing.city}, {listing.state} {listing.zipcode}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-blue-600">${listing.price.toLocaleString()}</div>
                            <div className="text-gray-500 mt-1">{listing.is_published ? 'For Sale' : 'Off Market'}</div>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 border-y py-6 border-gray-200">
                        <div className="text-center">
                            <Bed className="mx-auto text-blue-600 mb-2" />
                            <span className="font-semibold block">{listing.bedrooms}</span> Beds
                        </div>
                        <div className="text-center">
                            <Bath className="mx-auto text-blue-600 mb-2" />
                            <span className="font-semibold block">{listing.bathrooms}</span> Baths
                        </div>
                        <div className="text-center">
                            <Car className="mx-auto text-blue-600 mb-2" />
                            <span className="font-semibold block">{listing.garage}</span> Garage
                        </div>
                        <div className="text-center">
                            <Maximize className="mx-auto text-blue-600 mb-2" />
                            <span className="font-semibold block">{listing.sqft}</span> Sqft
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2">
                            <h2 className="text-2xl font-bold mb-4">Description</h2>
                            <p className="text-gray-700 leading-relaxed mb-6">{listing.description}</p>

                            <h3 className="text-xl font-bold mb-2">Property Details</h3>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li><strong>Lot Size:</strong> {listing.lot_size} Acres</li>
                                <li><strong>Date Listed:</strong> {new Date(listing.list_date).toLocaleDateString()}</li>
                                <li><strong>Realtor:</strong> {listing.realtor.username}</li>
                            </ul>
                        </div>

                        {/* Contact Form Placeholder */}
                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 h-fit">
                            <h3 className="text-xl font-bold mb-4">Contact Agent</h3>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" placeholder="your@email.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border" rows="4" placeholder="I am interested in this property..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingDetails;
