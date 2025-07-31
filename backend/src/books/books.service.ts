import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Book } from './book.entity';
import { User } from '../users/user.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // קבל את כל הספרים
  async findAll(): Promise<Book[]> {
    return this.booksRepository.find({ relations: ['borrowedBy'] });
  }

  // קבל רק ספרים זמינים
  findAvailable(): Promise<Book[]> {
    return this.booksRepository.find({ where: { isAvailable: true } });
  }



async borrow(bookId: number, userId: number): Promise<{ message: string }> {

    const book = await this.booksRepository.findOneBy({ id: bookId });
    if (!book) {
      throw new NotFoundException(`Book with ID ${bookId} not found`);
    }
    if (!book.isAvailable) {
      throw new BadRequestException('Book is not available');
    }

    const user = await this.usersRepository.findOne({ where: { id: userId }, relations: ['borrowedBooks'] });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    if (user.borrowedBooks.length >= 3) {
      throw new BadRequestException('User cannot borrow more than 3 books');
    }

    book.isAvailable = false;
    book.borrowedBy = user;
    book.borrowedDate = new Date();
    
    // מבצעים את השמירה
    await this.booksRepository.save(book);

    // מחזירים הודעת אישור במקום את האובייקט
    return { message: `You have successfully borrowed book with ID: ${bookId}` };
}
  // החזרת ספר
//   async return(bookId: number, userId: number): Promise<{ message: string }> {
//     const book = await this.booksRepository.findOne({ where: { id: bookId, borrowedBy: { id: userId } }});
//     if (!book) {
//       throw new NotFoundException(`Book with ID ${bookId} borrowed by you was not found`);
//     }

//     book.isAvailable = true;
//     book.borrowedBy = null;
//     book.borrowedDate = null;
    
//     // מבצעים את השמירה
//     await this.booksRepository.save(book);

//     // מחזירים הודעת אישור
//     return { message: `You have successfully returned book with ID: ${bookId}` };
// }

async return(bookId: number, userId: number): Promise<{ message: string }> {
    // שלב 1: מצא את הספר לפי ה-ID שלו, וטען את פרטי המשתמש שהשאיל אותו
    const book = await this.booksRepository.findOne({ 
        where: { id: bookId },
        relations: ['borrowedBy'], // חשוב לטעון את הקשר!
    });

    // שלב 2: בדוק אם הספר בכלל קיים
    if (!book) {
        throw new NotFoundException(`Book with ID ${bookId} not found`);
    }

    // שלב 3: בדוק אם הספר בכלל מושאל
    if (book.isAvailable || !book.borrowedBy) {
        throw new BadRequestException(`Book with ID ${bookId} is already available and not borrowed.`);
    }

    // שלב 4: בדוק אם הספר מושאל על ידי המשתמש הנכון
    if (book.borrowedBy.id !== userId) {
        throw new BadRequestException(`You have not borrowed book with ID ${bookId}.`);
    }

    // אם כל הבדיקות עברו, בצע את ההחזרה
    book.isAvailable = true;
    book.borrowedBy = null;
    book.borrowedDate = null;
    
    await this.booksRepository.save(book);

    return { message: `You have successfully returned book with ID: ${bookId}` };

}
  async  create(createBookDto: any): Promise<Book> {
        const bookToSave = {
        title: createBookDto.title,
        author: createBookDto.author,
        isbn: createBookDto.isbn,
        }
    return this.booksRepository.save(bookToSave);
}
}