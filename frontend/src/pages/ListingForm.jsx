import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const ListingForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        title: '',
        address: '',
        city: '',
        state: '',
        zipcode: '',
        description: '',
        price: '',
        bedrooms: '',
        bathrooms: '',
        garage: '',
        sqft: '',
        lot_size: '',
        is_published: true,
        photo_main: null
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            setLoading(true);
            api.get(`/listings/${id}/`)
                .then(res => {
                    const data = res.data;
                    setFormData({
                        ...data,
                        photo_main: null // Keep null unless new file selected
                    });
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching listing:", err);
                    setLoading(false);
                });
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            setFormData({ ...formData, [name]: files[0] });
        } else if (type === 'checkbox') {
            setFormData({ ...formData, [name]: checked });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null) {
                // If it's a file, only append if it's a File object (not a URL string from existing data)
                if (key === 'photo_main') {
                    if (formData[key] instanceof File) {
                        data.append(key, formData[key]);
                    }
                } else if (key !== 'realtor' && key !== 'list_date') {
                    data.append(key, formData[key]);
                }
            }
        });

        const request = isEditMode
            ? api.patch(`/listings/${id}/`, data) // using patch for partial update (especially for files)
            : api.post('/listings/', data);

        request
            .then(() => {
                navigate('/dashboard');
            })
            .catch(error => {
                console.error("Error saving listing:", error);
                alert("Failed to save listing. See console for details.");
                setLoading(false);
            });
    };

    if (loading && isEditMode && !formData.title) return (
        <div className="flex justify-center items-center min-h-screen pt-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div className="bg-background min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8 text-gray-800">{isEditMode ? 'Edit Listing' : 'Add New Listing'}</h1>
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-8">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Property Title</label>
                                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" placeholder="e.g. Modern Villa in Downtown" />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                                <input type="text" name="address" value={formData.address} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" placeholder="e.g. 123 Main St" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                                <input type="text" name="city" value={formData.city} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">State</label>
                                <input type="text" name="state" value={formData.state} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Zipcode</label>
                                <input type="text" name="zipcode" value={formData.zipcode} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Price (₹)</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Bedrooms</label>
                                <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Bathrooms</label>
                                <input type="number" step="0.5" name="bathrooms" value={formData.bathrooms} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Garage</label>
                                <input type="number" name="garage" value={formData.garage} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Sqft</label>
                                <input type="number" name="sqft" value={formData.sqft} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Lot Size (Acres)</label>
                                <input type="number" step="0.1" name="lot_size" value={formData.lot_size} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} rows="6" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white" placeholder="Describe the property..."></textarea>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Main Photo</label>
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                                    <input type="file" name="photo_main" onChange={handleChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                                    <div className="text-gray-500">
                                        <p className="mb-2 text-sm">Click to upload or drag and drop</p>
                                        <p className="text-xs text-gray-400">SVG, PNG, JPG or GIF (max. 5MB)</p>
                                    </div>
                                </div>
                                {isEditMode && !formData.photo_main && <p className="text-xs text-gray-500 mt-2 ml-1">Leave empty to keep current photo.</p>}
                            </div>

                            <div className="flex items-center md:col-span-2 bg-gray-50 p-4 rounded-xl">
                                <input type="checkbox" name="is_published" checked={formData.is_published} onChange={handleChange} className="h-5 w-5 text-primary border-gray-300 rounded focus:ring-primary" />
                                <label className="ml-3 block text-sm font-medium text-gray-900">Publish this listing immediately</label>
                            </div>
                        </div>

                        <div className="flex justify-end pt-6 border-t border-gray-100">
                            <button type="button" onClick={() => navigate('/dashboard')} className="mr-4 px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">Cancel</button>
                            <button type="submit" disabled={loading} className="bg-primary text-white px-10 py-3 rounded-xl hover:bg-primary-dark transition-all font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 disabled:opacity-70 disabled:cursor-not-allowed">
                                {loading ? 'Saving...' : (isEditMode ? 'Update Listing' : 'Create Listing')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ListingForm;
