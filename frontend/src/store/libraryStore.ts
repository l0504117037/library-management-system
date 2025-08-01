
import { create } from 'zustand';
import { toast } from 'sonner';

/**
 * ייצוג של ספר במערכת.
 */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  description: string; // תיאור אופציונלי
  isAvailable: boolean;
  borrowedBy?: { id: number; name: string };
  borrowedDate?: string; // תאריך ההשאלה
}

/**
 * פרופיל משתמש כולל סטטוס השאלות.
 */
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  borrowedBooks: Book[];
  borrowedCount: number;
  isBorrowLimitReached: boolean;
}

/**
 * צורת ה־store המרכזית של הספרייה (Zustand).
 */
interface LibraryStore {
  allBooks: Book[];
  userProfile: UserProfile | null;
  token: string | null;

  initializeUserSession: () => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;

  fetchAllBooks: (searchTerm?: string) => Promise<void>;
  addBook: (newBook: { title: string; author: string; isbn: string; description: string }) => Promise<void>;
  borrowBook: (bookId: number) => Promise<void>;
  returnBook: (bookId: number) => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/**
 * Zustand store לניהול ספרייה, סשן משתמש ואינטראקציה עם ה־API.
 */
export const useLibraryStore = create<LibraryStore>((set, get) => ({
  token: null,
  userProfile: null,
  allBooks: [],

  /**
   * מאתחל את הסשן של המשתמש אם יש טוקן קיים.
   * טוען פרופיל משתמש וספרים.
   */
  initializeUserSession: async () => {
    const token = get().token;
    if (!token) return;
    try {
      const profileResponse = await fetch(`${API_URL}/users/me/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!profileResponse.ok) throw new Error('Invalid session');
      const userProfileData = await profileResponse.json();

      console.log('Received User Profile:', userProfileData);
      set({ userProfile: userProfileData });

      await get().fetchAllBooks();
    } catch (error) {
      console.error('Session initialization failed:', error);
      get().logout();
    }
  },

  /**
   * פעולה של התחברות: שולחת credentials, שומרת טוקן, ומאתחלת סשן.
   * @param email 
   * @param password 
   */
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

  /**
   * רישום משתמש חדש ואז התחברות אוטומטית.
   * @param name 
   * @param email 
   * @param password 
   */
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

  /**
   * יציאה: מנקה טוקן ופרטי משתמש.
   */
  logout: () => {
    localStorage.removeItem('authToken');
    set({ token: null, userProfile: null, allBooks: [] });
  },

  /**
   * מביא את כל הספרים מה־API, עם אפשרות לחיפוש.
   * @param searchTerm - מחרוזת חיפוש על הכותרת (אופציונלי)
   */
  fetchAllBooks: async (searchTerm?: string) => {
    try {
      let url = `${API_URL}/books`;
      if (searchTerm && searchTerm.trim() !== '') {
        url += `?search=${encodeURIComponent(searchTerm)}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch books');
      const data = await response.json();
      set({ allBooks: data });
    } catch (error) {
      console.error('Failed to fetch books:', error);
      toast.error('Could not load books from the library.');
    }
  },

  /**
   * מוסיף ספר חדש דרך ה־API ומרענן את הרשימה.
   * @param newBook 
   */
  addBook: async (newBook) => {
    try {
      const response = await fetch(`${API_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
      });
      if (!response.ok) {
        throw new Error('Failed to add book');
      }
      toast.success('Book added successfully!');
      await get().fetchAllBooks();
    } catch (error: any) {
      toast.error(error.message);
    }
  },

  /**
   * השאלת ספר למשתמש המחובר.
   * דורש טוקן תקין.
   * @param bookId 
   */
  borrowBook: async (bookId: number) => {
    const { token } = get();
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/books/${bookId}/borrow`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to borrow book');
      }
      toast.success('Book borrowed successfully!');
      await get().initializeUserSession();
    } catch (error: any) {
      toast.error(error.message);
    }
  },

  /**
   * החזרת ספר למערכת. דורש טוקן.
   * @param bookId 
   */
  returnBook: async (bookId: number) => {
    const { token } = get();
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/books/${bookId}/return`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to return book');
      }
      toast.success('Book returned successfully!');
      await get().initializeUserSession();
    } catch (error: any) {
      toast.error(error.message);
    }
  },
}));

/**
 * משחזר סשן ממקומי אם קיים טוקן ב־localStorage.
 * צריך לקרוא כשעולים לדף.
 */
export const hydrateStore = () => {
  const token = localStorage.getItem('authToken');
  if (token) {
    useLibraryStore.setState({ token });
    useLibraryStore.getState().initializeUserSession();
  }
};