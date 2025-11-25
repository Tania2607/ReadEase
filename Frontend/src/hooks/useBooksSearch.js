import { useState } from 'react';
import { fetchBooks } from '../api/fetchBooks';

export function useBooksSearch() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchBooks = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchBooks(query);
      setBooks(results);
    } catch (err) {
      setError('Failed to fetch books');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return { books, loading, error, searchBooks };
}
