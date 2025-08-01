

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
      entities: [User, Book], 
      synchronize: true,
    }),
    AuthModule,
    BooksModule,
    UsersModule,

    TypeOrmModule.forFeature([User, Book]), 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}