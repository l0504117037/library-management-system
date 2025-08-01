import { Controller, Get,Query, Param, Post, Body, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { BooksService } from './books.service';
import { Book } from './book.entity'; 

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
  @Get()
  
  getAllBooks(@Query('search') searchTerm?: string) {
  
    console.log(`[Controller] Received search term from URL: "${searchTerm}"`);
   
    return this.booksService.findAll(searchTerm);
  }

  @Get('available')
  getAvailableBooks() {
    return this.booksService.findAvailable();
  }
  
  @UseGuards(AuthGuard('jwt'))
  @Post(':id/borrow')
  borrowBook(@Param('id', ParseIntPipe) id: number, @Request() req) {
  
    const userId = req.user.id; 
    return this.booksService.borrow(id, userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number, @Request() req) {
 
    const userId = req.user.id;
    return this.booksService.return(id, userId);
  }

  @Post()
  
  createBook(@Body() createBookDto: { title: string, author: string, isbn: string , description: string }): Promise<Book> {
      return this.booksService.create(createBookDto);
  }
}