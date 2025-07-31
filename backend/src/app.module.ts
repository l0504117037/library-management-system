// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import {TypeOrmModule} from '@nestjs/typeorm'
// import { BooksModule } from './books/books.module';
// import { UsersModule } from './users/users.module';
// import { ConfigModule } from '@nestjs/config';
// import { User } from './users/user.entity';
// import { Book } from './books/book.entity';
// import { AuthModule } from './auth/auth.module';



// @Module({
//   imports: [
//     ConfigModule.forRoot({
//       isGlobal: true,
//     }),
//     TypeOrmModule.forRoot({
//       type: 'sqlite',
//       database: 'library.db',
//       entities: [__dirname + '/**/*.entity{.ts,.js}'],
//       synchronize: true,
//     }),
//     AuthModule,
//     BooksModule,
//     UsersModule,
//      TypeOrmModule.forFeature([Book]),
//   ],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksModule } from './books/books.module';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { User } from './users/user.entity';
import { Book } from './books/book.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'library.db',
      // עדיף לציין את ה-entities במפורש כאן
      entities: [User, Book], 
      synchronize: true,
    }),
    AuthModule,
    BooksModule,
    UsersModule,
    // תקן את השורה הזו
    TypeOrmModule.forFeature([User, Book]), 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}