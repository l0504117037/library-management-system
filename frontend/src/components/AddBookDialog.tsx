'use client';

import { useState } from 'react';
import { useLibraryStore } from '@/store/libraryStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";

export function AddBookDialog() {
  const { addBook } = useLibraryStore();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [description, setDescription] = useState('');

  const handleAddBook = () => {
    if (title && author && isbn) {
      addBook({ title, author, isbn, description });
      setTitle('');
      setAuthor('');
      setIsbn('');
      setDescription('');
    } else {
      alert("Please fill title, author, and ISBN.");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add New Book</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Add a New Book</DialogTitle></DialogHeader>
        <div className="grid gap-4 py-4">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <Input placeholder="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
          <Input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleAddBook}>Add Book</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}