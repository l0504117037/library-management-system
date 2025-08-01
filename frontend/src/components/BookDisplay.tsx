'use client';

import { useState } from 'react';
import { useLibraryStore } from "@/store/libraryStore";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/button";

export function BookDisplay() {
    const { allBooks, userProfile, borrowBook, returnBook } = useLibraryStore();
    const [activeTab, setActiveTab] = useState<'all' | 'my-books' | 'available'>('all');

    if (!userProfile) return null; // הגנה נוספת

    const myBooks = userProfile.borrowedBooks;
    const availableBooks = allBooks.filter(book => book.isAvailable);
  
    let booksToShow = allBooks;
    if (activeTab === 'my-books') booksToShow = myBooks;
    if (activeTab === 'available') booksToShow = availableBooks;

    return (
        <>
            <div className="flex gap-2 mb-6 border-b">
                <Button variant={activeTab === 'all' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('all')}>All Books</Button>
                <Button variant={activeTab === 'available' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('available')}>Available Books</Button>
                <Button variant={activeTab === 'my-books' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('my-books')}>My Books</Button>
            </div>

            <div>
                <h2 className="text-2xl font-semibold mb-4 capitalize">{activeTab.replace('-', ' ')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {booksToShow.map((book) => (
                    <BookCard 
                        key={book.id} 
                        book={book} 
                        onBorrow={borrowBook}
                        onReturn={returnBook}
                        isBorrowedByCurrentUser={userProfile.borrowedBooks.some(b => b.id === book.id)}
                        isBorrowLimitReached={userProfile.isBorrowLimitReached}
                    />
                ))}
                </div>
                {booksToShow.length === 0 && <p className="mt-4">No books to display in this view.</p>}
            </div>
        </>
    );
}