# Imagify - AI Image Generator

Imagify is a full-stack SaaS application that allows users to generate high-quality images from text prompts using AI. It features a credit-based system, secure authentication, and integrated payments for a seamless user experience.

## 🚀 Features

- **AI Image Generation**: Convert text prompts into stunning images using the Clipdrop API.
- **Secure Authentication**: User registration and login with JWT and Bcrypt encryption.
- **Credit System**: Users consume credits for each image generated.
- **Payment Integration**: Purchase credits securely via Razorpay.
- **Responsive UI**: A modern, sleek interface built with React and Tailwind CSS.
- **Animations**: Smooth transitions and interactive elements powered by Framer Motion.
- **Real-time Notifications**: Instant feedback using React Toastify.

## 🛠️ Tech Stack

### Frontend
- **React 19** (Vite)
- **Tailwind CSS 4** (Styling)
- **Framer Motion** (Animations)
- **React Router Dom** (Navigation)
- **Axios** (API Calls)

### Backend
- **Node.js & Express** (Server)
- **MongoDB & Mongoose** (Database)
- **JWT** (Authentication)
- **Razorpay** (Payments)
- **Clipdrop API** (AI Engine)

## 📁 Project Structure

```text
imagify/
├── client/                # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # State management (AppContext)
│   │   ├── assets/        # Images and icons
│   │   └── pages/         # Page components (Home, Result, BuyCredit)
│   └── ...
└── server/                # Backend Node.js application
    ├── controllers/       # Logic for routes
    ├── models/            # Database schemas
    ├── routes/            # API endpoints
    ├── middleware/        # Auth and security
    └── ...
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js installed on your machine.
- MongoDB Atlas account or local MongoDB instance.
- API keys for Clipdrop and Razorpay.

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd imagify
```

### 2. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` folder and add the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLIPDROP_API=your_clipdrop_api_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   CURRENCY=INR
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `client` folder and add the following:
   ```env
   VITE_BACKEND_URL=http://localhost:4000
   VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📖 Usage
1. **Register/Login**: Create an account to get started.
2. **Check Credits**: View your remaining credits in the navbar.
3. **Generate Image**: Enter a prompt on the homepage and click generate.
4. **Buy Credits**: If you run out, head to the pricing page to top up using Razorpay.

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is licensed under the ISC License.
