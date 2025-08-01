
'use client';

import { useEffect, useState } from 'react';
import { useLibraryStore, hydrateStore } from '@/store/libraryStore';
import { AuthForm } from '@/components/AuthForm';
import { LibraryHeader } from '@/components/LibraryHeader';
import { BookDisplay } from '@/components/BookDisplay';
import { SearchControls } from '@/components/SearchControls';

export default function HomePage() {
  const store = useLibraryStore();
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // אפקט טעינה ראשונית
  useEffect(() => {
    hydrateStore();
    setIsHydrated(true);
  }, []);

  // אפקט לחיפוש עם debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (isHydrated && store.token) {
        store.fetchAllBooks(searchTerm);
      }
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, isHydrated, store.token]);

  // מונע שגיאות Hydration
  if (!isHydrated) {
    return null;
  }

  // אם המשתמש לא מחובר, הצג טופס אימות
  if (!store.token) {
    return <AuthForm />;
  }
  
  // אם המשתמש מחובר אבל הנתונים עוד לא הגיעו
  if (!store.userProfile) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading your library...</p>
      </div>
    );
  }

  // אם הכל טעון, הצג את הדף המלא
  return (
    <main className="container mx-auto p-8">
      <LibraryHeader />
      <SearchControls 
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
        onClearSearch={() => setSearchTerm('')}
      />
      <BookDisplay />
    </main>
  );
}