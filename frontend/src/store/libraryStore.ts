
// import { create } from 'zustand';

// // הגדרת טיפוסים (Types) שתואמים למודלים ב-Backend
// export interface Book {
//   id: number;
//   title: string;
//   author: string;
//   isAvailable: boolean;
//   borrowedBy?: { id: number; name: string };
// }

// export interface User {
//   id: number;
//   name: string;
//   email: string;
// }

// interface LibraryStore {
//   allBooks: Book[];
//   availableBooks: Book[];
//   borrowedBooks: Book[];
//   user: User | null;
//   token: string | null;

//   initializeUserSession: () => Promise<void>;
//   signup: (name: string, email: string, password: string) => Promise<void>;
//   login: (email: string, password: string) => Promise<void>;
//   logout: () => void;
  
//   fetchAllBooks: () => Promise<void>;
//   fetchAvailableBooks: () => Promise<void>;
//   fetchBorrowedBooks: () => Promise<void>;
//   borrowBook: (bookId: number) => Promise<void>;
//   returnBook: (bookId: number) => Promise<void>;
// }

// const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// export const useLibraryStore = create<LibraryStore>((set, get) => ({
//   token: null,
//   user: null,
//   allBooks: [],
//   availableBooks: [],
//   borrowedBooks: [],

//   initializeUserSession: async () => {
//     const token = get().token;
//     if (!token) return;

//     try {
//       const profileResponse = await fetch(`${API_URL}/auth/profile`, {
//         headers: { 'Authorization': `Bearer ${token}` }
//       });
//       if (!profileResponse.ok) throw new Error('Invalid session, please log in again.');
      
//       const userData = await profileResponse.json();
//       set({ user: userData });

//       // רק אחרי שהמשתמש קיים, שלוף את הספרים
//       await get().fetchAllBooks();
//       await get().fetchBorrowedBooks();

//     } catch (error) {
//       console.error("Failed to initialize session:", error);
//       get().logout(); // אם משהו נכשל, התנתק
//     }
//   },

//   login: async (email, password) => {
//     try {
//       const loginResponse = await fetch(`${API_URL}/auth/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       if (!loginResponse.ok) {
//         const errorBody = await loginResponse.json();
//         throw new Error(errorBody.message || 'Login failed');
//       }
      
//       const { access_token } = await loginResponse.json();
      
//       localStorage.setItem('authToken', access_token);
//       set({ token: access_token });

//       await get().initializeUserSession();

//     } catch (error) {
//       localStorage.removeItem('authToken');
//       set({ token: null, user: null });
//       throw error;
//     }
//   },

//   signup: async (name, email, password) => {
//     try {
//       const response = await fetch(`${API_URL}/auth/signup`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name, email, password }),
//       });
//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Signup failed');
//       }
//       // אחרי רישום מוצלח, בצע לוגין אוטומטי
//       await get().login(email, password);
//     } catch (error) {
//       throw error;
//     }
//   },

//   logout: () => {
//     localStorage.removeItem('authToken');
//     set({ token: null, user: null, borrowedBooks: [], allBooks: [], availableBooks: [] });
//   },

//   fetchAllBooks: async () => {
//     try {
//       const response = await fetch(`${API_URL}/books`);
//       if (!response.ok) throw new Error('Failed to fetch all books');
//       const data = await response.json();
//       set({ allBooks: data });
//     } catch (error) {
//       console.error("Failed to fetch all books:", error);
//     }
//   },

//   fetchAvailableBooks: async () => {
//     try {
//       const response = await fetch(`${API_URL}/books/available`);
//       if (!response.ok) throw new Error('Failed to fetch available books');
//       const data = await response.json();
//       set({ availableBooks: data });
//     } catch (error) {
//       console.error("Failed to fetch available books:", error);
//     }
//   },

//   fetchBorrowedBooks: async () => {
//     const { token, user } = get();
//     if (!token || !user) return;

//     try {
//       const response = await fetch(`${API_URL}/users/${user.id}/borrowed`, {
//         headers: { 'Authorization': `Bearer ${token}` },
//       });
//       const data = await response.json();
//       set({ borrowedBooks: data });
//     } catch (error) {
//       console.error("Failed to fetch borrowed books:", error);
//     }
//   },

//   borrowBook: async (bookId: number) => {
//     const { token } = get();
//     if (!token) return;

//     try {
//       await fetch(`${API_URL}/books/${bookId}/borrow`, {
//         method: 'POST',
//         headers: { 'Authorization': `Bearer ${token}` },
//       });
//       // רענון כל הרשימות הרלוונטיות
//       await get().initializeUserSession();
//     } catch (error) {
//       console.error("Failed to borrow book:", error);
//       alert('Failed to borrow book.');
//     }
//   },

//   returnBook: async (bookId: number) => {
//     const { token } = get();
//     if (!token) return;

//     try {
//       await fetch(`${API_URL}/books/${bookId}/return`, {
//         method: 'POST',
//         headers: { 'Authorization': `Bearer ${token}` },
//       });
//       // רענון כל הרשימות הרלוונטיות
//       await get().initializeUserSession();
//     } catch (error) {
//       console.error("Failed to return book:", error);
//     }
//   },
// }));


// export const hydrateStore = () => {
//   const token = localStorage.getItem('authToken');
//   if (token) {
//     useLibraryStore.setState({ token });
//     useLibraryStore.getState().initializeUserSession();
//   }
// }
import { create } from 'zustand';
import { toast } from 'sonner';

export interface Book {
  id: number;
  title: string;
  author: string;
  isAvailable: boolean;
  borrowedBy?: { id: number; name: string };
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  borrowedBooks: Book[];
  borrowedCount: number;
  isBorrowLimitReached: boolean;
}

interface LibraryStore {
  allBooks: Book[];
  userProfile: UserProfile | null;
  token: string | null;
  initializeUserSession: () => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchAllBooks: () => Promise<void>;
  borrowBook: (bookId: number) => Promise<void>;
  returnBook: (bookId: number) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  token: null,
  userProfile: null,
  allBooks: [],

  initializeUserSession: async () => {
    const token = get().token;
    if (!token) return;
    try {
      const profileResponse = await fetch(`${API_URL}/users/me/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!profileResponse.ok) throw new Error('Invalid session');
      const userProfileData = await profileResponse.json();
      
        console.log("Received User Profile:", userProfileData);

      set({ userProfile: userProfileData });
      await get().fetchAllBooks();
    } catch (error) {
      console.error("Session initialization failed:", error);
      get().logout();
    }
  },

  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(errorBody.message || 'Login failed');
      }
      const { access_token } = await response.json();
      localStorage.setItem('authToken', access_token);
      set({ token: access_token });
      await get().initializeUserSession();
    } catch (error) {
      localStorage.removeItem('authToken');
      set({ token: null, userProfile: null });
      throw error;
    }
  },

  signup: async (name, email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signup failed');
      }
      await get().login(email, password);
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('authToken');
    set({ token: null, userProfile: null, allBooks: [] });
  },

  fetchAllBooks: async () => {
    try {
      const response = await fetch(`${API_URL}/books`);
      if (!response.ok) throw new Error('Failed to fetch books');
      const data = await response.json();
      set({ allBooks: data });
    } catch (error) {
      console.error("Failed to fetch books:", error);
      toast.error("Could not load books from the library.");
    }
  },

  borrowBook: async (bookId: number) => {
    const { token } = get();
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/books/${bookId}/borrow`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to borrow book');
      }
      toast.success("Book borrowed successfully!");
      await get().initializeUserSession(); // רענון מלא
    } catch (error: any) {
      toast.error(error.message);
    }
  },

  returnBook: async (bookId: number) => {
    const { token } = get();
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/books/${bookId}/return`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to return book');
      }
      toast.success("Book returned successfully!");
      await get().initializeUserSession(); // רענון מלא
    } catch (error: any) {
      toast.error(error.message);
    }
  },
}));

export const hydrateStore = () => {
  const token = localStorage.getItem('authToken');
  if (token) {
    useLibraryStore.setState({ token });
    useLibraryStore.getState().initializeUserSession();
  }
};