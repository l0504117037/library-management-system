import { User } from '../users/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column()
  isbn: string;
  @Column({ nullable: true })
  description: string;

  @Column({ default: true })
  isAvailable: boolean;

  @ManyToOne(() => User, user => user.borrowedBooks, { nullable: true, onDelete: 'SET NULL' })
  borrowedBy?: User| null;

  @Column({ type: 'datetime', nullable: true })
  borrowedDate?: Date| null;
}