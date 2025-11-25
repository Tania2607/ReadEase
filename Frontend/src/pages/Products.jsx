

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchBooks } from "../utils/fetchBooks";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";
import { FaFilter } from "react-icons/fa";

const Products = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const categoryQuery = queryParams.get("category") || "";
    const sortQuery = queryParams.get("sort") || "";
    const searchQuery = queryParams.get("search") || "";

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);

    // ---------------------------------------
    // 🔥 Fetch Google Books
    // ---------------------------------------
    const loadBooks = async () => {
        setLoading(true);

        let q = "";

        if (searchQuery) q = searchQuery;
        else if (categoryQuery) q = categoryQuery;
        else q = "books"; // default to real books

        const data = await fetchBooks(q);

        // Optional Sorting
        let sorted = [...data];

        if (sortQuery === "latest") {
            sorted.sort((a, b) => (b.publishedDate || "").localeCompare(a.publishedDate || ""));
        } else if (sortQuery === "az") {
            sorted.sort((a, b) => a.title.localeCompare(b.title));
        }

        setBooks(sorted);
        setLoading(false);
    };

    useEffect(() => {
        loadBooks();
    }, [categoryQuery, sortQuery, searchQuery]);

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-10">
                {/* Page Title */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-4xl font-serif font-bold text-gray-900">
                        Explore Books
                    </h1>

                    <div className="flex items-center gap-3 text-gray-700">
                        <FaFilter />
                        <span className="text-lg font-medium">Filtered View</span>
                    </div>
                </div>

                {/* Loading */}
                {loading && <Loader />}

                {/* No Books */}
                {!loading && books.length === 0 && (
                    <p className="text-gray-500 text-lg text-center py-10">
                        No books found. Try a different keyword.
                    </p>
                )}

                {/* BOOK GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {books.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
