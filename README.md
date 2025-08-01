# Library Management System

A simple library management system built with NestJS and Next.js, allowing users to register, log in, browse, borrow, and return books. This project fulfills all the core requirements of the assignment and includes several "nice-to-have" features for an enhanced user experience.

## Live Demo & Access

The application is running and accessible at:
**URL:** `http://localhost:3000`

A default user is created automatically by the server's seeder. You can use these credentials to log in immediately:
- **Email:** `user@example.com`
- **Password:** `password123`

---

## Installation and Setup

To run this project locally, follow these steps:

### Prerequisites
- Node.js (v18 or higher)
- npm (or yarn)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/library-management-system.git
cd library-management-system
```

### 2. Setup the Backend (NestJS)
Navigate to the backend directory and install the dependencies.
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory and add the following variables:
```env
# Application Port
PORT=3000

# JWT Secret Key
JWT_SECRET=your_super_secret_key_here
```

### 3. Setup the Frontend (Next.js)
Navigate to the frontend directory and install the dependencies.
```bash
cd ../frontend
npm install
```
Create a `.env.local` file in the `frontend` directory and add the API URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Running the Application
You will need to run both the backend and frontend servers in separate terminal windows.

**Terminal 1: Start the Backend Server**
```bash
cd backend
npm run start:dev
```
The backend server will start on `http://localhost:5000`. The first time it runs, it will create a `library.db` file and seed it with a default user and 5 sample books.

**Terminal 2: Start the Frontend Server**
```bash
cd frontend
npm run dev
```
The frontend application will start on `http://localhost:3001`. Open this URL in your browser.

---

## Project Overview & Features

This project is a full-stack application built on a modern tech stack as per the requirements.

### Core Technologies Used
- **Backend:** **NestJS** with TypeORM and SQLite.
- **Frontend:** **Next.js** with TypeScript and Tailwind CSS.
- **State Management:** **Zustand** for centralized and simple state management on the client side.
- **UI Components:** **Shadcn/ui** for beautiful, accessible, and customizable components.

### Features Implemented

#### Must-Have Features (All Completed ✅)
- ✔️ **User Authentication:** Secure user registration and login system using JWT (JSON Web Tokens) and bcrypt for password hashing.
- ✔️ **Display Available Books:** Users can view a list of all books or filter to see only available ones.
- ✔️ **Borrow a Book:** Authenticated users can borrow any available book.
- ✔️ **Return a Book:** Users can return books they have previously borrowed.
- ✔️ **Borrowed Books Count:** The UI clearly displays how many books the current user has borrowed (`X / 3`).
- ✔️ **Borrowing Limit (3 Books):** The backend enforces a strict limit of 3 borrowed books per user. The frontend UI provides clear feedback:
    - It disables the "Borrow" button when the limit is reached.
    - It shows a notification if the user attempts to bypass this.
- ✔️ **Error Handling:** The application handles errors gracefully, showing informative toast notifications for failed actions (e.g., trying to borrow more than 3 books, incorrect login credentials).

#### Nice-to-Have Features (Implemented ✨)
- ✨ **User Authentication:** A full JWT-based authentication system was implemented, going beyond basic requirements.
- ✨ **Search Functionality:** Users can search for books by title in real-time.
- ✨ **Due Dates:** For borrowed books, a due date (7 days from the borrowing date) is calculated and displayed on the book card.
- ✨ **Add New Book:** A dialog modal allows users to add new books to the library.
- ✨ **Responsive Design:** The UI is fully responsive and works well on different screen sizes.

---

## API Endpoints Documentation

The backend exposes the following RESTful API endpoints.

### Authentication (`/auth`)
- `POST /auth/signup`: Register a new user.
- `POST /auth/login`: Log in a user and receive a JWT.
- `GET /auth/profile`: (Protected) Get the profile of the currently authenticated user.

### Books (`/books`)
- `GET /books`: Get a list of all books. Accepts an optional `search` query parameter (e.g., `/books?search=dune`).
- `GET /books/available`: Get a list of currently available books.
- `POST /books`: Add a new book to the library.
- `POST /books/:id/borrow`: (Protected) Borrow a book.
- `POST /books/:id/return`: (Protected) Return a book.

### Users (`/users`)
- `GET /users/me/profile`: (Protected) Get detailed profile information for the authenticated user, including their borrowed books list and borrowing limits.
- `GET /users/:id/borrowed`: (Protected) Get a list of books borrowed by a specific user. Access is restricted to the user themselves.