import { useState } from "react";
import { FaStar, FaFilter } from "react-icons/fa";

const GENRES = [
    "Fiction",
    "Non-Fiction",
    "Sci-Fi",
    "Mystery",
    "Romance",
    "Fantasy",
    "Thriller",
    "Biography",
];

const FilterSidebar = ({ filters, setFilters, clearFilters }) => {
    const [priceRange, setPriceRange] = useState({
        min: "",
        max: "",
    });

    // PRICE CHANGE
    const handlePriceChange = (e) => {
        const { name, value } = e.target;

        setPriceRange((prev) => ({
            ...prev,
            [name]: value,
        }));

        setFilters((prev) => ({
            ...prev,
            [name === "min" ? "minPrice" : "maxPrice"]: value,
        }));
    };

    // GENRE SELECTION (select/unselect)
    const toggleGenre = (category) => {
        setFilters((prev) => ({
            ...prev,
            category: prev.category === category ? "" : category,
        }));
    };

    // RATING SELECTION
    const handleRatingSelect = (rating) => {
        setFilters((prev) => ({
            ...prev,
            rating,
        }));
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <FaFilter className="text-primary" />
                    Filters
                </h3>

                <button
                    onClick={clearFilters}
                    className="text-xs font-bold text-red-500 hover:text-red-600 uppercase tracking-wide"
                >
                    Clear All
                </button>
            </div>

            {/* SORT */}
            <section className="mb-8">
                <h4 className="font-semibold mb-3 text-gray-900">Sort By</h4>
                <select
                    onChange={(e) =>
                        setFilters((prev) => ({
                            ...prev,
                            sort: e.target.value,
                        }))
                    }
                    value={filters.sort || ""}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                >
                    <option value="">Relevance</option>
                    <option value="lowToHigh">Price: Low to High</option>
                    <option value="highToLow">Price: High to Low</option>
                </select>
            </section>

            {/* PRICE RANGE */}
            <section className="mb-8">
                <h4 className="font-semibold mb-3 text-gray-900">Price Range</h4>
                <div className="flex items-center space-x-2">
                    {/* Min Price */}
                    <div className="relative w-full">
                        <span className="absolute left-3 top-2.5 text-gray-400 text-sm">₹</span>
                        <input
                            type="number"
                            name="min"
                            placeholder="Min"
                            value={priceRange.min}
                            onChange={handlePriceChange}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 pl-6 pr-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                    </div>

                    <span className="text-gray-400">-</span>

                    {/* Max Price */}
                    <div className="relative w-full">
                        <span className="absolute left-3 top-2.5 text-gray-400 text-sm">₹</span>
                        <input
                            type="number"
                            name="max"
                            placeholder="Max"
                            value={priceRange.max}
                            onChange={handlePriceChange}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 pl-6 pr-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                        />
                    </div>
                </div>
            </section>

            {/* GENRES */}
            <section className="mb-8">
                <h4 className="font-semibold mb-3 text-gray-900">Genres</h4>
                <div className="space-y-2.5">
                    {GENRES.map((genre) => {
                        const isSelected = filters.category === genre;

                        return (
                            <label
                                key={genre}
                                className="flex items-center space-x-3 cursor-pointer group"
                            >
                                {/* Custom checkbox */}
                                <div
                                    className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isSelected
                                        ? "bg-primary border-primary"
                                        : "border-gray-300 group-hover:border-primary"
                                        }`}
                                >
                                    {isSelected && (
                                        <div className="w-2.5 h-2.5 bg-white rounded-sm" />
                                    )}
                                </div>

                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => toggleGenre(genre)}
                                    className="hidden"
                                />

                                <span
                                    className={`text-sm transition-colors ${isSelected
                                        ? "text-primary font-medium"
                                        : "text-gray-600 group-hover:text-gray-900"
                                        }`}
                                >
                                    {genre}
                                </span>
                            </label>
                        );
                    })}
                </div>
            </section>

            {/* RATINGS */}
            <section className="mb-8">
                <h4 className="font-semibold mb-3 text-gray-900">Rating</h4>

                <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => {
                        const isSelected = filters.rating === rating;

                        return (
                            <button
                                key={rating}
                                onClick={() => handleRatingSelect(rating)}
                                className={`flex items-center space-x-2 w-full p-2 rounded-lg transition-colors ${isSelected
                                    ? "bg-yellow-50 ring-1 ring-yellow-200"
                                    : "hover:bg-gray-50"
                                    }`}
                            >
                                {/* Stars */}
                                <div className="flex text-yellow-400 text-sm">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={
                                                i < rating ? "text-yellow-400" : "text-gray-200"
                                            }
                                        />
                                    ))}
                                </div>

                                <span className="text-sm text-gray-500">& Up</span>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* TOGGLES */}
            <section className="space-y-3">
                {/* Fast Delivery */}
                <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm text-gray-700 font-medium">Fast Delivery</span>

                    <div
                        className={`w-10 h-6 rounded-full p-1 transition-colors ${filters.fastDelivery ? "bg-primary" : "bg-gray-200"
                            }`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${filters.fastDelivery ? "translate-x-4" : ""
                                }`}
                        />
                    </div>

                    <input
                        type="checkbox"
                        className="hidden"
                        checked={filters.fastDelivery || false}
                        onChange={(e) =>
                            setFilters((prev) => ({
                                ...prev,
                                fastDelivery: e.target.checked,
                            }))
                        }
                    />
                </label>

                {/* In Stock Only */}
                <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm text-gray-700 font-medium">In Stock Only</span>

                    <div
                        className={`w-10 h-6 rounded-full p-1 transition-colors ${filters.excludeOutOfStock ? "bg-primary" : "bg-gray-200"
                            }`}
                    >
                        <div
                            className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${filters.excludeOutOfStock ? "translate-x-4" : ""
                                }`}
                        />
                    </div>

                    <input
                        type="checkbox"
                        className="hidden"
                        checked={filters.excludeOutOfStock || false}
                        onChange={(e) =>
                            setFilters((prev) => ({
                                ...prev,
                                excludeOutOfStock: e.target.checked,
                            }))
                        }
                    />
                </label>
            </section>
        </div>
    );
};

export default FilterSidebar;
