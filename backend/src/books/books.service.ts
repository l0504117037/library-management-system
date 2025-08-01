

import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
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

  /**
   * מחזיר את כל הספרים, עם אפשרות לחיפוש לפי כותרת.
   * טוען גם את מי שהשאיל (אם בכלל).
   *
   * @param searchTerm - מחרוזת לחיפוש בתוך הכותרת (לא חובה)
   * @returns רשימת ספרים התואמים
   */
  async findAll(searchTerm?: string): Promise<Book[]> {
    const queryOptions: any = {
      relations: ['borrowedBy'],
    };

    if (searchTerm) {
      queryOptions.where = {
        title: Like(`%${searchTerm}%`), // חיפוש חלקי בכותרת
      };
    }

    return this.booksRepository.find(queryOptions);
  }

  /**
   * מחזיר ספרים שמספרם זמין (לא מושאלים כרגע).
   *
   * @returns רשימת ספרים זמינים
   */
  findAvailable(): Promise<Book[]> {
    return this.booksRepository.find({ where: { isAvailable: true } });
  }

  /**
   * השאלת ספר למשתמש.
   * בודק קיום ספר, זמינות, קיום משתמש, והגבלה של עד 3 ספרים מושאלים.
   *
   * @param bookId - מזהה הספר
   * @param userId - מזהה המשתמש
   * @returns הודעת אישור
   */
  async borrow(bookId: number, userId: number): Promise<{ message: string }> {
    const book = await this.booksRepository.findOneBy({ id: bookId });
    if (!book) {
      throw new NotFoundException(`Book with ID ${bookId} not found`);
    }
    if (!book.isAvailable) {
      throw new BadRequestException('Book is not available');
    }

    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['borrowedBooks'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    if (user.borrowedBooks.length >= 3) {
      throw new BadRequestException('User cannot borrow more than 3 books');
    }

    book.isAvailable = false;
    book.borrowedBy = user;
    book.borrowedDate = new Date();

    await this.booksRepository.save(book);

    return { message: `You have successfully borrowed book with ID: ${bookId}` };
  }

  /**
   * החזרת ספר שהושאל.
   * בודק קיום ספר, אם הוא בכלל מושאל, ואם אכן המחזיר הוא זה שהשאיל.
   *
   * @param bookId - מזהה הספר
   * @param userId - מזהה המשתמש שמחזיר
   * @returns הודעת אישור
   */
  async return(bookId: number, userId: number): Promise<{ message: string }> {
    // טוען את הספר כולל מי השאיל אותו
    const book = await this.booksRepository.findOne({
      where: { id: bookId },
      relations: ['borrowedBy'],
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${bookId} not found`);
    }

    if (book.isAvailable || !book.borrowedBy) {
      throw new BadRequestException(
        `Book with ID ${bookId} is already available and not borrowed.`,
      );
    }

    if (book.borrowedBy.id !== userId) {
      throw new BadRequestException(`You have not borrowed book with ID ${bookId}.`);
    }

    book.isAvailable = true;
    book.borrowedBy = null;
    book.borrowedDate = null;

    await this.booksRepository.save(book);

    return { message: `You have successfully returned book with ID: ${bookId}` };
  }

  /**
   * יצירת ספר חדש (ללא ולידציה מורכבת).
   *
   * @param createBookDto - DTO המכיל שדות בסיסיים של ספר
   * @returns הספר שנשמר
   */
  async create(createBookDto: any): Promise<Book> {
    const bookToSave = {
      title: createBookDto.title,
      author: createBookDto.author,
      isbn: createBookDto.isbn,
      description: createBookDto.description,
    };
    return this.booksRepository.save(bookToSave);
  }
}