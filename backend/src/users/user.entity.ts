import { Book } from '../books/book.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;
@Column()
  @Exclude() 

  password: string;
  @OneToMany(() => Book, book => book.borrowedBy)
  borrowedBooks: Book[];
}