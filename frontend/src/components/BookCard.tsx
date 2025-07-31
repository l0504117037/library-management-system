// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Book } from "@/store/libraryStore";
// import { toast } from "sonner"; // נייבא את sonner בשביל ההודעות

// interface BookCardProps {
//   book: Book;
//   currentUserId?: number;
//   borrowedCount: number;
//   onBorrow: (bookId: number) => void;
//   onReturn: (bookId: number) => void;
//   view: 'all-books' | 'my-books'; // סוג התצוגה שבה הכרטיס נמצא
// }

// export function BookCard({ book, currentUserId, borrowedCount, onBorrow, onReturn, view }: BookCardProps) {
//   const isBorrowedByCurrentUser = book.borrowedBy?.id === currentUserId;

//   const handleBorrowClick = () => {
//     // פתרון בעיה 3: הצגת הודעה יפה
//     if (borrowedCount >= 3) {
//       toast.error("You cannot borrow more than 3 books at a time.");
//       return;
//     }
//     onBorrow(book.id);
//   };

//   // --- קביעת התצוגה והתנהגות הכפתור ---
//   let button;
  
//   if (view === 'all-books') {
//     // פתרון בעיה 2: בתצוגת "כל הספרים"
//     button = (
//       <Button 
//         className="w-full"
//         disabled={!book.isAvailable} // הכפתור מושבת אם הספר לא זמין
//         onClick={handleBorrowClick}
//       >
//         {book.isAvailable ? "Borrow" : "Unavailable"}
//       </Button>
//     );
//   } else { // view === 'my-books'
//     // פתרון בעיה 1: בתצוגת "הספרים שלי"
//     button = (
//       <Button 
//         className="w-full"
//         variant="outline"
//         onClick={() => onReturn(book.id)}
//       >
//         Return
//       </Button>
//     );
//   }
  
//   return (
//     <Card className={!book.isAvailable ? 'opacity-75 bg-muted/50' : ''}>
//       <CardHeader>
//         <CardTitle>{book.title}</CardTitle>
//         <CardDescription>{book.author}</CardDescription>
//       </CardHeader>
//       <CardContent>
//         {book.isAvailable ? (
//           <Badge variant="secondary">Available</Badge>
//         ) : (
//           <Badge variant="destructive">Borrowed</Badge>
//         )}
//       </CardContent>
//       <CardFooter>
//         {button}
//       </CardFooter>
//     </Card>
//   );
// }
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Book } from "@/store/libraryStore";
import { toast } from "sonner";

interface BookCardProps {
  book: Book;
  view: 'all-books' | 'my-books';
  currentUserId?: number;
  borrowedCount: number;
  onBorrow: (bookId: number) => void;
  onReturn: (bookId: number) => void;
}

export function BookCard({ book, view, currentUserId, borrowedCount, onBorrow, onReturn }: BookCardProps) {
  
  const handleBorrowClick = () => {
    if (borrowedCount >= 3) {
      toast.error("You cannot borrow more than 3 books.");
      return;
    }
    onBorrow(book.id);
  };

  let buttonElement;

  if (view === 'all-books') {
    // בתצוגת "כל הספרים", הכפתור תמיד יהיה להשאלה, ויהיה מושבת אם הספר תפוס
    buttonElement = (
      <Button
        className="w-full"
        disabled={!book.isAvailable}
        onClick={handleBorrowClick}
      >
        {book.isAvailable ? "Borrow" : "Unavailable"}
      </Button>
    );
  } else { // view === 'my-books'
    // בתצוגת "הספרים שלי", הכפתור תמיד יהיה להחזרה
    buttonElement = (
      <Button
        className="w-full"
        variant="outline"
        onClick={() => onReturn(book.id)}
      >
        Return
      </Button>
    );
  }
  
  return (
    <Card className={!book.isAvailable ? 'opacity-60' : ''}>
      <CardHeader>
        <CardTitle>{book.title}</CardTitle>
        <CardDescription>{book.author}</CardDescription>
      </CardHeader>
      <CardContent>
        {book.isAvailable ? (
          <Badge variant="secondary">Available</Badge>
        ) : (
          <Badge variant="destructive">Borrowed</Badge>
        )}
      </CardContent>
      <CardFooter>
        {buttonElement}
      </CardFooter>
    </Card>
  );
}