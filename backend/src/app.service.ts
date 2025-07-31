
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users/user.entity';
import { Book } from './books/book.entity';
import { UsersService } from './users/users.service';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    // בודקים אם קיימים משתמשים. אם לא, מניחים שה-DB ריק.
    const userCount = await this.usersRepository.count();
    if (userCount === 0) {
      console.log('Seeder: Database is empty. Running seeder...');

      // 1. יצירת משתמש דיפולטיבי
      await this.usersService.create({
        name: 'Default User',
        email: 'user@example.com',
        password: 'password123',
      });
      console.log('Seeder: Default user created (email: user@example.com, pass: password123)');

      // 2. יצירת ספרים
      console.log('Seeder: Creating 5 books...');
      const booksData = [
        { title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '978-0345339683' },
        { title: '1984', author: 'George Orwell', isbn: '978-0451524935' },
        { title: 'Dune', author: 'Frank Herbert', isbn: '978-0441013593' },
        { title: 'Foundation', author: 'Isaac Asimov', isbn: '978-0553803716' },
        { title: 'Brave New World', author: 'Aldous Huxley', isbn: '978-0060850524' },
      ];
      
      const books = this.booksRepository.create(booksData);
      await this.booksRepository.save(books);
      console.log('Seeder: Books created successfully.');
      
      console.log('Seeder: Finished successfully!');
    } else {
        console.log('Seeder: Database is not empty, skipping seeding.');
    }
  }

  getHello(): string {
    return 'Library API is running!';
  }
}