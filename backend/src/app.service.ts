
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
        { 
          title: 'Night', 
          author: 'Elie Wiesel', 
          isbn: '978-0374500016',
          description: 'A harrowing memoir of survival in Nazi death camps during the Holocaust, written by Nobel laureate Elie Wiesel.'
        },
        { 
          title: 'Man\'s Search for Meaning', 
          author: 'Viktor E. Frankl', 
          isbn: '978-0807014271',
          description: 'A psychiatrist\'s memoir of his experiences in Nazi concentration camps, exploring his psychotherapeutic method of finding meaning in suffering.'
        },
        { 
          title: 'The Diary of a Young Girl', 
          author: 'Anne Frank', 
          isbn: '978-0553296983',
          description: 'The world-renowned diary of a young Jewish girl hiding from the Nazis in Amsterdam during World War II.'
        },
        { 
          title: 'Maus', 
          author: 'Art Spiegelman', 
          isbn: '978-0679748403',
          description: 'A Pulitzer Prize-winning graphic novel in which the author interviews his father about his experiences as a Polish Jew and Holocaust survivor.'
        },
        { 
          title: 'If This Is a Man', 
          author: 'Primo Levi', 
          isbn: '978-0349100135',
          description: 'A powerful and analytical account of the author\'s year of imprisonment in the Auschwitz concentration camp.'
        },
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