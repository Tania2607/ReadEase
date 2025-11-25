# ReadEase - Modern Online Bookstore

ReadEase is a premium, full-stack MERN (MongoDB, Express, React, Node.js) online bookstore application designed with a focus on modern UI/UX, interactivity, and performance.



## 🚀 Features

*   **Modern UI/UX**: Glassmorphism, soft gradients, and smooth animations using Framer Motion.
*   **Real Data**: Populated with real book data via Google Books API.
*   **User Authentication**: Secure JWT-based login and registration.
*   **Product Management**: Advanced filtering (Price, Genre, Rating), sorting, and search.
*   **Shopping Experience**:
    *   Dynamic Cart and Wishlist management.
    *   Real-time stock updates.
    *   Interactive "Add to Cart" animations.
*   **Checkout & Payments**:
    *   Address management.
    *   Razorpay integration for secure payments (Test Mode).
    *   Order history and tracking.
*   **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## 🛠️ Tech Stack

*   **Frontend**: React, Vite, Tailwind CSS, Framer Motion, React Router, Axios.
*   **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Razorpay.
*   **Tools**: Postman (API Testing), Git.

## 📦 Installation

### Prerequisites
*   Node.js (v14+)
*   MongoDB Atlas Account

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/readease.git
cd readease
```

### 2. Backend Setup
```bash
cd Backend
npm install
```
Create a `.env` file in the `Backend` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
GOOGLE_BOOKS_API_KEY=your_google_books_api_key
```
Start the server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd Frontend
npm install
npm run dev
```

### 4. Data Seeding (Optional)
To populate the database with real books:
```bash
cd Backend
node seeder.js
```

## 📸 Screenshots

*(Add screenshots of Home, Product Details, and Cart here)*

## 🤝 Contributing
Contributions are welcome! Please fork the repository and submit a pull request.

## 📄 License
This project is licensed under the MIT License.
