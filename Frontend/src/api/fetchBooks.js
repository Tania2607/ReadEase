export async function fetchBooks(query, maxResults = 40) {
  const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;

  // Prevent empty query → Google API 400 error
  // Use "bestseller" for default to get most popular books
  const searchTerm =
    query && query.trim() !== "" ? query.trim() : "bestseller";

  // Add orderBy=relevance to get most popular/relevant books first
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
    searchTerm
  )}&maxResults=${maxResults}&orderBy=relevance&key=${API_KEY}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API Error");

    const data = await res.json();

    return (data.items || []).map((item, index) => {
      const info = item.volumeInfo;

      return {
        id: item.id,
        title: info.title || "No title",
        authors: info.authors || ["Unknown"],
        thumbnail:
          info.imageLinks?.thumbnail ||
          "https://via.placeholder.com/150?text=No+Image",
        description: info.description || "No description available",
        category: info.categories?.[0] || "General",
        // Generate stable random data for filtering
        // Higher ratings for books that appear first (more relevant)
        price: Math.floor(Math.random() * 800) + 199, // ₹199 - ₹999
        rating: parseFloat((4.0 + Math.random() * 1.0 - (index * 0.01)).toFixed(1)), // 4.0-5.0, decreasing slightly
        ratingCount: Math.floor(Math.random() * 3000) + 500 - (index * 10), // Higher for earlier books
        fastDelivery: Math.random() > 0.4,
        inStock: Math.random() > 0.1,
      };
    });
  } catch (err) {
    console.error("Google Books API error:", err);
    return [];
  }
}
