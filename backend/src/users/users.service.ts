
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { Book } from '../books/book.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
  ) {}

  /**
   * מחזיר פרופיל משתמש לפי ID כולל ספירת ספרים מושאלים.
   * מסיר את השדה password מהאובייקט המוחזר.
   *
   * @param userId - מזהה המשתמש
   * @returns פרטי המשתמש + borrowedCount + האם הגיע למגבלת השאלה
   * @throws NotFoundException אם המשתמש לא קיים
   */
  async getUserProfile(userId: number) {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['borrowedBooks'], // טוען את הספרים שהושאלו
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const borrowedCount = user.borrowedBooks.length;

    // מסיר סיסמה מהאובייקט לפני החזרתו
    const { password, ...userProfile } = user;

    return {
      ...userProfile, // כולל id, name, email ו-borrowedBooks
      borrowedCount: borrowedCount,
      isBorrowLimitReached: borrowedCount >= 3,
    };
  }

  /**
   * מחזיר את כל הספרים שהמשתמש השאיל.
   *
   * @param userId - מזהה המשתמש
   * @returns מערך ספרים
   * @throws NotFoundException אם המשתמש לא קיים או שאין לו ספרים מושאלים
   */
  async findBorrowedByUser(userId: number): Promise<Book[]> {
    const user = await this.usersRepository.findOneBy({ id: userId });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const books = await this.booksRepository.find({
      where: { borrowedBy: { id: userId } },
    });

    if (!books || books.length === 0) {
      throw new NotFoundException(`User with ID ${userId} has no borrowed books`);
    }

    return books;
  }

  /**
   * מוצא משתמש לפי מזהה (ללא סיסמה).
   *
   * @param id - מזהה המשתמש
   * @returns המשתמש או null אם לא קיים
   */
  async findOneById(id: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ id });
  }

  /**
   * מוצא משתמש לפי אימייל כולל שדה הסיסמה (נדרש לאימות).
   *
   * @param email - אימייל של המשתמש
   * @returns המשתמש עם הסיסמה או null אם לא קיים
   */
  async findOneByEmail(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password') // כולל את hash הסיסמה בתוצאה
      .where('user.email = :email', { email })
      .getOne();
  }

  /**
   * יוצר משתמש חדש עם hashing לסיסמה.
   * מוודא שלא קיים משתמש קיים עם אותו אימייל.
   *
   * @param userDto - אובייקט שמכיל name, email, password
   * @returns המשתמש החדש שנשמר
   * @throws ConflictException אם כבר קיים משתמש עם אותו אימייל
   */
  async create(userDto: any): Promise<User> {
    console.log(`[UsersService] Received request to create user: ${userDto.email}`);

    const existingUser = await this.findOneByEmail(userDto.email);
    if (existingUser) {
      console.error(`[UsersService] User ${userDto.email} already exists.`);
      throw new ConflictException('User with this email already exists');
    }

    // יצירת salt ו-hash בצורה בטוחה
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userDto.password, salt);
    console.log(`[UsersService] Hashed password for ${userDto.email}`);

    const userToSave = {
      name: userDto.name,
      email: userDto.email,
      password: hashedPassword,
    };

    const newUserEntity = this.usersRepository.create(userToSave);
    const savedUser = await this.usersRepository.save(newUserEntity);
    console.log(
      `[UsersService] SUCCESSFULLY SAVED USER with ID: ${savedUser.id} and email: ${savedUser.email}`,
    );
    return savedUser;
  }
}