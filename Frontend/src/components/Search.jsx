import { useState } from 'react';

import BookCard from './BookCard';
import Loader from './Loader';
import { fetchBooks } from '../api/fetchBooks';

const Search = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const results = await fetchBooks(query);
      setBooks(results);
      if (results.length === 0) setError('No results found');
    } catch (err) {
      setError('Failed to fetch books');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-8">
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          className="flex-1 px-4 py-3 rounded-l-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Search for books, authors..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit" className="bg-primary text-white px-6 py-3 rounded-r-full font-bold hover:bg-blue-600 transition">Search</button>
      </form>
      {loading && <Loader />}
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {!loading && books.length === 0 && !loading && !error && query && <div className="text-gray-500">No books found.</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Search;
