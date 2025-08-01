
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Book } from "@/store/libraryStore";
import { addDays, format } from 'date-fns';

interface BookCardProps {
  book: Book;
  onBorrow: (bookId: number) => void;
  onReturn: (bookId: number) => void;
  isBorrowedByCurrentUser: boolean;
  isBorrowLimitReached: boolean;
}

export function BookCard({ book, onBorrow, onReturn, isBorrowedByCurrentUser, isBorrowLimitReached }: BookCardProps) {
  let buttonElement;

  if (isBorrowedByCurrentUser) {
    buttonElement = <Button className="w-full" variant="outline" onClick={() => onReturn(book.id)}>Return</Button>;
  } else if (book.isAvailable) {
    buttonElement = <Button className="w-full" disabled={isBorrowLimitReached} onClick={() => onBorrow(book.id)}>Borrow</Button>;
  } else {
    buttonElement = <Button className="w-full" disabled variant="secondary">Unavailable</Button>;
  }

  const getDueDate = () => {
    if (book.borrowedDate) {
      const borrowedDate = new Date(book.borrowedDate);
      const dueDate = addDays(borrowedDate, 7);
      return format(dueDate, 'PPP');
    }
    return null;
  };

  return (
   
    <Card className={`flex flex-col h-full ${!book.isAvailable ? 'opacity-60' : ''}`}>
      <CardHeader>
        <CardTitle>{book.title}</CardTitle>
        <CardDescription>{book.author}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2"> 
        {book.description && <p className="text-sm text-muted-foreground">{book.description}</p>}
        <div className="pt-2"> 
          {book.isAvailable ? (
            <Badge variant="secondary">Available</Badge>
          ) : (
            <Badge variant="destructive">Borrowed</Badge>
          )}
          {isBorrowedByCurrentUser && book.borrowedDate && (
            <p className="text-sm text-muted-foreground mt-2">Due Date: {getDueDate()}</p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        {buttonElement}
      </CardFooter>
    </Card>
  );
}