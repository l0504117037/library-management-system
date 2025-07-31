import { Controller, Get, Param, Post, Body, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BooksService } from './books.service';
import { Book } from './book.entity'; // מומלץ להוסיף את הטיפוס להחזרה

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getAllBooks() {
    return this.booksService.findAll();
  }

  @Get('available')
  getAvailableBooks() {
    return this.booksService.findAvailable();
  }
  
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/borrow')
  borrowBook(@Param('id', ParseIntPipe) id: number, @Request() req) {
    // --- התיקון כאן ---
    const userId = req.user.id; 
    return this.booksService.borrow(id, userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number, @Request() req) {
    // --- והתיקון כאן ---
    const userId = req.user.id;
    return this.booksService.return(id, userId);
  }

  @Post()
  // מומלץ להוסיף DTO במקום any
  createBook(@Body() createBookDto: { title: string, author: string, isbn: string }): Promise<Book> {
      return this.booksService.create(createBookDto);
  }
}