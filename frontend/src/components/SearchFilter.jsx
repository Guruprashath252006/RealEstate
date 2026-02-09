import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchFilter = ({ onSearch }) => {
    const [filters, setFilters] = useState({
        keywords: '',
        city: '',
        state: '',
        bedrooms: '',
        price: ''
    });

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(filters);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Keywords */}
                <div className="col-span-1 md:col-span-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Keywords</label>
                    <div className="relative">
                        <input
                            type="text"
                            name="keywords"
                            value={filters.keywords}
                            onChange={handleChange}
                            placeholder="Enter keywords like 'Pool', 'Garage', etc."
                            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white"
                        />
                        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                    </div>
                </div>

                {/* City */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                    <input
                        type="text"
                        name="city"
                        value={filters.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white"
                        placeholder="e.g. Mumbai"
                    />
                </div>

                {/* State */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                    <input
                        type="text"
                        name="state"
                        value={filters.state}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white"
                        placeholder="e.g. Maharashtra"
                    />
                </div>

                {/* Bedrooms */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Min Bedrooms</label>
                    <select
                        name="bedrooms"
                        value={filters.bedrooms}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white appearance-none"
                    >
                        <option value="">Any</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                        <option value="5">5+</option>
                    </select>
                </div>

                {/* Max Price */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Max Price</label>
                    <select
                        name="price"
                        value={filters.price}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white appearance-none"
                    >
                        <option value="">Any</option>
                        <option value="5000000">₹50 Lakhs</option>
                        <option value="10000000">₹1 Crore</option>
                        <option value="20000000">₹2 Crores</option>
                        <option value="50000000">₹5 Crores</option>
                        <option value="100000000">₹10 Crores</option>
                    </select>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button type="submit" className="w-full md:w-auto bg-primary text-white py-3 px-8 rounded-xl hover:bg-primary-dark transition-all font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center">
                    <Search className="mr-2" size={20} />
                    Search Properties
                </button>
            </div>
        </form>
    );
};

export default SearchFilter;
