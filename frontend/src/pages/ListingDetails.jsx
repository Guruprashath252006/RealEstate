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

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen pt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
    if (!listing) return <div className="text-center py-20 pt-32">Listing not found</div>;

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
        <div className="bg-background min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-4">
                <Link to="/listings" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Listings
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Image Gallery Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-1 p-1">
                        {images.map((img, index) => (
                            <div key={index} className={`relative overflow-hidden ${index === 0 ? 'md:col-span-2 md:row-span-2 h-96 md:h-auto' : 'h-48'}`}>
                                <img src={img} alt={listing.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
                            </div>
                        ))}
                    </div>

                    <div className="p-8 md:p-10">
                        <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold mb-3 text-gray-800">{listing.title}</h1>
                                <div className="flex items-center text-gray-500 mb-4">
                                    <MapPin size={20} className="mr-2 text-primary" />
                                    <span>{listing.address}, {listing.city}, {listing.state} {listing.zipcode}</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${listing.is_published ? 'bg-secondary/10 text-secondary-dark' : 'bg-red-100 text-red-600'}`}>
                                        {listing.is_published ? 'For Sale' : 'Off Market'}
                                    </span>
                                    <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary">
                                        Active
                                    </span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-4xl font-bold text-primary">₹{listing.price.toLocaleString('en-IN')}</div>
                                <p className="text-gray-400 text-sm mt-1">Price per sqft: ₹{Math.round(listing.price / listing.sqft).toLocaleString('en-IN')}</p>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 py-8 border-y border-gray-100">
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <Bed className="mx-auto text-primary mb-2 w-8 h-8" />
                                <span className="font-bold text-2xl block text-gray-800">{listing.bedrooms}</span>
                                <span className="text-gray-500 text-sm">Bedrooms</span>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <Bath className="mx-auto text-primary mb-2 w-8 h-8" />
                                <span className="font-bold text-2xl block text-gray-800">{listing.bathrooms}</span>
                                <span className="text-gray-500 text-sm">Bathrooms</span>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <Car className="mx-auto text-primary mb-2 w-8 h-8" />
                                <span className="font-bold text-2xl block text-gray-800">{listing.garage}</span>
                                <span className="text-gray-500 text-sm">Garage</span>
                            </div>
                            <div className="text-center p-4 bg-gray-50 rounded-xl">
                                <Maximize className="mx-auto text-primary mb-2 w-8 h-8" />
                                <span className="font-bold text-2xl block text-gray-800">{listing.sqft}</span>
                                <span className="text-gray-500 text-sm">Square Feet</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            <div className="lg:col-span-2">
                                <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2 border-gray-100">Description</h2>
                                <p className="text-gray-600 leading-relaxed mb-10 text-lg">{listing.description}</p>

                                <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2 border-gray-100">Property Details</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex justify-between py-3 border-b border-gray-50">
                                        <span className="text-gray-500">Property ID</span>
                                        <span className="font-medium text-gray-800">#{listing.id}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-gray-50">
                                        <span className="text-gray-500">Lot Size</span>
                                        <span className="font-medium text-gray-800">{listing.lot_size} Acres</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-gray-50">
                                        <span className="text-gray-500">Date Listed</span>
                                        <span className="font-medium text-gray-800">{new Date(listing.list_date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-gray-50">
                                        <span className="font-medium text-gray-800">{listing.realtor.name}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div>
                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg h-fit sticky top-24">
                                    <h3 className="text-xl font-bold mb-2">Interested in this property?</h3>
                                    <p className="text-gray-500 mb-6 text-sm">Fill out the form below and our agent will get back to you shortly.</p>

                                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                            <input type="text" className="w-full border-gray-200 bg-gray-50 rounded-lg shadow-sm focus:ring-primary focus:border-primary p-3 border transition-all" placeholder="John Doe" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                            <input type="email" className="w-full border-gray-200 bg-gray-50 rounded-lg shadow-sm focus:ring-primary focus:border-primary p-3 border transition-all" placeholder="john@example.com" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                            <textarea className="w-full border-gray-200 bg-gray-50 rounded-lg shadow-sm focus:ring-primary focus:border-primary p-3 border transition-all" rows="4" placeholder="I am interested in..."></textarea>
                                        </div>
                                        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/30">
                                            Send Enquiry
                                        </button>
                                        <p className="text-xs text-gray-400 text-center mt-4">
                                            By clicking Send Enquiry, you agree to our Terms of Use and Privacy Policy.
                                        </p>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingDetails;
