const mongoose = require('mongoose');
const dotenv = require('dotenv');
const axios = require('axios'); // Requires axios in backend
const User = require('./models/User');
const Book = require('./models/Book');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
const importData = async () => {
    try {
        await connectDB();

        await Order.deleteMany();
        await Book.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123', // Will be hashed by pre-save hook if creating via model, but insertMany might skip hooks? 
                // Wait, insertMany DOES NOT trigger pre('save') hooks. 
                // We need to manually hash or use create.
                // For simplicity in seeder, let's use a fixed hashed password or create loop.
                // Actually, let's just use a loop to create users properly.
                isAdmin: true
            },
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                isAdmin: false
            }
        ]);
        
        // Re-create users properly to hash passwords
        await User.deleteMany();
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            isAdmin: true
        });
        const normalUser = await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
            isAdmin: false
        });

        const adminUserId = adminUser._id;

        const categories = ['Fiction', 'Thriller', 'Romance', 'Fantasy', 'Self-help', 'Biography', 'Mystery', 'Science Fiction'];
        let books = [];

        // Static prices for each category
        const staticPrices = {
            'Fiction': 299,
            'Thriller': 349,
            'Romance': 279,
            'Fantasy': 399,
            'Self-help': 449,
            'Biography': 499,
            'Mystery': 329,
            'Science Fiction': 379
        };

        for (const category of categories) {
            console.log(`Fetching ${category} books...`);
            const { data } = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=subject:${category}&key=${process.env.GOOGLE_BOOKS_API_KEY}&maxResults=6&langRestrict=en`);
            
            if (data.items) {
                const categoryBooks = data.items.map((item, index) => {
                    const info = item.volumeInfo;
                    // Vary price slightly for different books in same category (±10%)
                    const basePrice = staticPrices[category];
                    const priceVariation = basePrice * 0.1 * (index % 3 === 0 ? -1 : index % 3 === 1 ? 0 : 1);
                    const finalPrice = Math.round(basePrice + priceVariation);

                    return {
                        user: adminUserId,
                        title: info.title,
                        author: info.authors ? info.authors[0] : 'Unknown',
                        image: info.imageLinks ? (info.imageLinks.thumbnail || info.imageLinks.smallThumbnail).replace('http:', 'https:') : 'https://via.placeholder.com/150',
                        description: info.description || 'No description available.',
                        category: category,
                        price: finalPrice,
                        countInStock: 20,
                        rating: info.averageRating || 4.5,
                        numReviews: info.ratingsCount || 50,
                        isFastDelivery: true,
                        deliveryDays: 3
                    };
                });
                books = [...books, ...categoryBooks];
            }
        }

        await Book.insertMany(books);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();
        await Order.deleteMany();
        await Book.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
