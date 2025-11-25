const Book = require('../models/Book');
const User = require('../models/User');
const Order = require('../models/Order');
const axios = require('axios');

// @desc    Fetch all books
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    const pageSize = 8;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword ? {
        $or: [
            { title: { $regex: req.query.keyword, $options: 'i' } },
            { author: { $regex: req.query.keyword, $options: 'i' } }
        ]
    } : {};

    const category = req.query.category ? { category: req.query.category } : {};
    const priceFilter = {};
    if (req.query.minPrice) priceFilter.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) priceFilter.$lte = Number(req.query.maxPrice);
    const price = (req.query.minPrice || req.query.maxPrice) ? { price: priceFilter } : {};
    
    const rating = req.query.rating ? { rating: { $gte: Number(req.query.rating) } } : {};
    
    const fastDelivery = req.query.fastDelivery === 'true' ? { isFastDelivery: true } : {};
    
    const excludeOutOfStock = req.query.excludeOutOfStock === 'true' ? { countInStock: { $gt: 0 } } : {};

    const sortOrder = req.query.sort === 'lowToHigh' ? { price: 1 } : req.query.sort === 'highToLow' ? { price: -1 } : {};

    const count = await Book.countDocuments({ ...keyword, ...category, ...price, ...rating, ...fastDelivery, ...excludeOutOfStock });
    const books = await Book.find({ ...keyword, ...category, ...price, ...rating, ...fastDelivery, ...excludeOutOfStock })
        .sort(sortOrder)
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ books, page, pages: Math.ceil(count / pageSize) });
};

// @desc    Fetch single book
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (book) {
        res.json(book);
    } else {
        res.status(404);
        throw new Error('Book not found');
    }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res) => {
    const { rating, comment } = req.body;
    const book = await Book.findById(req.params.id);

    if (book) {
        const alreadyReviewed = book.reviews.find(r => r.user.toString() === req.user._id.toString());
        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Product already reviewed');
        }

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id
        };

        book.reviews.push(review);
        book.numReviews = book.reviews.length;
        book.rating = book.reviews.reduce((acc, item) => item.rating + acc, 0) / book.reviews.length;

        await book.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404);
        throw new Error('Book not found');
    }
};

// @desc    Seed products from Google Books
// @route   POST /api/products/seed
// @access  Public
const seedProducts = async (req, res) => {
    await Order.deleteMany();
    await Book.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany([
        {
            name: 'Admin User',
            email: 'admin@example.com',
            password: '$2a$10$d/wZq.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h', // Dummy hash
            isAdmin: true
        },
        {
            name: 'John Doe',
            email: 'john@example.com',
            password: '$2a$10$d/wZq.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h.h', // Dummy hash
            isAdmin: false
        }
    ]);

    const adminUser = createdUsers[0]._id;

    const categories = ['Fiction', 'Thriller', 'Romance', 'Fantasy', 'Self-help', 'Biography', 'Mystery', 'Science Fiction'];
    let books = [];

    for (const category of categories) {
        try {
            const { data } = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=subject:${category}&key=${process.env.GOOGLE_BOOKS_API_KEY}&maxResults=6&langRestrict=en`);
            
            if (data.items) {
                const categoryBooks = data.items.map(item => {
                    const info = item.volumeInfo;
                    return {
                        user: adminUser,
                        title: info.title,
                        author: info.authors ? info.authors[0] : 'Unknown',
                        image: info.imageLinks ? (info.imageLinks.thumbnail || info.imageLinks.smallThumbnail).replace('http:', 'https:') : 'https://via.placeholder.com/150',
                        description: info.description || 'No description available.',
                        category: category,
                        price: Math.floor(Math.random() * 500) + 100,
                        countInStock: Math.floor(Math.random() * 20) + 5,
                        rating: info.averageRating || (Math.random() * 2 + 3).toFixed(1),
                        numReviews: info.ratingsCount || Math.floor(Math.random() * 100),
                        isFastDelivery: Math.random() > 0.5,
                        deliveryDays: Math.floor(Math.random() * 5) + 2
                    };
                });
                books = [...books, ...categoryBooks];
            }
        } catch (err) {
            console.error(`Failed to fetch ${category}: ${err.message}`);
        }
    }

    await Book.insertMany(books);
    res.status(201).json({ message: 'Data Imported Successfully', count: books.length });
};

module.exports = { getProducts, getProductById, createProductReview, seedProducts };
