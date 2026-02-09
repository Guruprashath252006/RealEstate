import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

const Dashboard = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = () => {
        api.get('/listings/my-listings/')
            .then(response => {
                setListings(response.data.results || response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching user listings:", error);
                setLoading(false);
            });
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this listing?")) {
            api.delete(`/listings/${id}/`)
                .then(() => {
                    setListings(listings.filter(listing => listing.id !== id));
                })
                .catch(error => console.error("Error deleting listing:", error));
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen pt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div className="bg-background min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">My Listings</h1>
                        <p className="text-gray-500 mt-1">Manage your property listings and view their performance</p>
                    </div>
                    <Link to="/dashboard/add" className="bg-secondary hover:bg-secondary-dark text-white px-6 py-3 rounded-full flex items-center shadow-lg shadow-secondary/20 transition-all transform hover:-translate-y-1">
                        <Plus size={20} className="mr-2" /> Add New Listing
                    </Link>
                </div>

                {listings.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="bg-primary/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Plus size={32} className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">No listings yet</h3>
                        <p className="text-gray-500 mb-6">Create your first property listing to get started.</p>
                        <Link to="/dashboard/add" className="text-primary font-semibold hover:text-primary-dark hover:underline">Create your first listing</Link>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                    <tr>
                                        <th className="py-4 px-6 text-left font-semibold text-gray-500 uppercase tracking-wider text-xs">Property</th>
                                        <th className="py-4 px-6 text-left font-semibold text-gray-500 uppercase tracking-wider text-xs">Date Listed</th>
                                        <th className="py-4 px-6 text-left font-semibold text-gray-500 uppercase tracking-wider text-xs">Price</th>
                                        <th className="py-4 px-6 text-right font-semibold text-gray-500 uppercase tracking-wider text-xs">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {listings.map(listing => (
                                        <tr key={listing.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 rounded-lg bg-gray-200 flex-shrink-0 overflow-hidden mr-3">
                                                        {listing.photo_main ? (
                                                            <img src={listing.photo_main} alt="" className="h-full w-full object-cover" />
                                                        ) : (
                                                            <div className="h-full w-full bg-primary/10 flex items-center justify-center text-primary">
                                                                <Home size={16} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-900">{listing.title}</div>
                                                        <div className="text-sm text-gray-500">{listing.address}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-gray-600">
                                                <span className="bg-gray-100 text-gray-600 py-1 px-3 rounded-full text-xs font-medium">
                                                    {new Date(listing.list_date).toLocaleDateString()}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-primary font-bold">₹{listing.price.toLocaleString('en-IN')}</span>
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex justify-end space-x-3">
                                                    <Link to={`/dashboard/edit/${listing.id}`} className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-full transition-colors" title="Edit">
                                                        <Edit size={18} />
                                                    </Link>
                                                    <button onClick={() => handleDelete(listing.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors" title="Delete">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
export default Dashboard;
