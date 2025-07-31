import { Injectable, NotFoundException,ConflictException } from '@nestjs/common';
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


    //    async getUserProfile(userId: number) {
    //     const user = await this.usersRepository.findOne({
    //         where: { id: userId },
    //         relations: ['borrowedBooks'], // טוענים את כל אובייקטי הספרים המושאלים
    //     });

    //     if (!user) {
    //         throw new NotFoundException(`User with ID ${userId} not found`);
    //     }

    //     const borrowedBookIds = user.borrowedBooks.map(book => book.id);
    //     const borrowedCount = user.borrowedBooks.length;

    //     return {
    //         id: user.id,
    //         name: user.name,
    //         email: user.email,
    //         borrowedBookIds: borrowedBookIds,
    //         borrowedCount: borrowedCount,
    //         isBorrowLimitReached: borrowedCount >= 3,
    //     };
    // }

    async getUserProfile(userId: number) {
    const user = await this.usersRepository.findOne({
        where: { id: userId },
        relations: ['borrowedBooks'], // טוענים את כל אובייקטי הספרים המושאלים
    });

    if (!user) {
        throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const borrowedCount = user.borrowedBooks.length;
    
    // נסנן את הסיסמה מהאובייקט user
    const { password, ...userProfile } = user;

    return {
        ...userProfile, // זה יכיל id, name, email, ו-borrowedBooks
        borrowedCount: borrowedCount,
        isBorrowLimitReached: borrowedCount >= 3,
    };
}
    // קבל את הספרים שהושאלו על ידי משתמש
    async findBorrowedByUser(userId: number): Promise<Book[]> {
         const user = await this.usersRepository.findOneBy({ id: userId });
        
        if (!user) {
            throw new NotFoundException(`User with ID ${userId} not found`);
        }
        const books = await this.booksRepository.find({
            where: { borrowedBy: { id: userId } },
        });
        if (!books) {
            throw new NotFoundException(`User with ID ${userId} not found or has no borrowed books`);
        }
        return books;
        
    }

async findOneById(id: number): Promise<User | null> {
    return this.usersRepository.findOneBy({ id });
}

    async findOneByEmail(email: string): Promise<User | null> {
    // נשתמש ב-query builder כדי להיות יותר מפורשים
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password') // <-- הוסף את השורה הזו
      .where('user.email = :email', { email })
      .getOne();
  }

  // פונקציה חדשה ליצירת משתמש (רישום)
 async create(userDto: any): Promise<User> {
    console.log(`[UsersService] Received request to create user: ${userDto.email}`);
    
    const existingUser = await this.findOneByEmail(userDto.email);
    if (existingUser) {
        console.error(`[UsersService] User ${userDto.email} already exists.`);
        throw new ConflictException('User with this email already exists');
    }

    const salt = await bcrypt.genSalt(10); // הוספתי 10, זו פרקטיקה טובה
    const hashedPassword = await bcrypt.hash(userDto.password, salt);
    
    console.log(`[UsersService] Hashed password for ${userDto.email}`);

    const userToSave = {
        name: userDto.name,
        email: userDto.email,
        password: hashedPassword,
    };

    const newUserEntity = this.usersRepository.create(userToSave);
    const savedUser = await this.usersRepository.save(newUserEntity);
    console.log(`[UsersService] SUCCESSFULLY SAVED USER with ID: ${savedUser.id} and email: ${savedUser.email}`);
    return savedUser;
}
}
