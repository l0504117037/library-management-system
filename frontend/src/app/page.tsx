// 'use client';

// import { useEffect, useState, FormEvent, ChangeEvent } from 'react';
// import { useLibraryStore, hydrateStore } from '@/store/libraryStore';
// import { BookCard } from '@/components/BookCard';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Toaster } from 'sonner'; // ודא שזה מיובא אם עדיין לא הוספת ל-layout

// // AuthForm נשאר ללא שינוי, הוא כבר תקין.
// function AuthForm(): React.JSX.Element {
//   const { login, signup } = useLibraryStore();
//   const [isLoginView, setIsLoginView] = useState(true);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('user@example.com');
//   const [password, setPassword] = useState('password123');
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setError('');
//     try {
//       if (isLoginView) {
//         await login(email, password);
//       } else {
//         await signup(name, email, password);
//       }
//     } catch (err: any) {
//       setError(err.message || 'An error occurred.');
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen">
//       <Card className="w-[350px]">
//         <CardHeader>
//           <CardTitle>{isLoginView ? 'Login to Library' : 'Create an Account'}</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit}>
//             <div className="grid gap-4">
//               {!isLoginView && (
//                 <Input placeholder="Name" value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
//               )}
//               <Input placeholder="Email" type="email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
//               <Input placeholder="Password" type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
//               {error && <p className="text-sm text-red-500 text-center">{error}</p>}
//               <Button type="submit" className="w-full">{isLoginView ? 'Login' : 'Sign Up'}</Button>
//               <Button variant="link" type="button" onClick={() => setIsLoginView(!isLoginView)}>
//                 {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Login"}
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// export default function HomePage() {
//   const store = useLibraryStore();
//   const [activeTab, setActiveTab] = useState<'all' | 'my-books'>('all');
//   const [isHydrated, setIsHydrated] = useState(false);

//   useEffect(() => {
//     hydrateStore();
//     setIsHydrated(true);
//   }, []);
  
//   if (!isHydrated) return null;
//   if (!store.token) return <AuthForm />;
//   if (!store.allBooks) return <div className="flex justify-center items-center h-screen"><p>Loading your library...</p></div>;

//   const myBooks = store.allBooks.filter(book => book.borrowedBy?.id === store.user?.id);
//   const borrowedCount = myBooks.length;

//   return (
//     <main className="container mx-auto p-8">
//       {/* <Toaster richColors /> אם לא הוספת ב-layout, הוסף כאן */}
//       <header className="flex flex-wrap justify-between items-center mb-8 gap-4">
//         <div>
//           <h1 className="text-4xl font-bold">Library Management System</h1>
//           {store.user && <p className="text-muted-foreground">Welcome, {store.user.name}!</p>}
//           <div className="mt-2">
//             <Badge>You have {borrowedCount} / 3 books borrowed</Badge>
//           </div>
//         </div>
//         <Button variant="outline" onClick={store.logout}>Logout</Button>
//       </header>

//       <div className="flex gap-2 mb-6 border-b">
//         <Button variant={activeTab === 'all' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('all')}>All Books</Button>
//         <Button variant={activeTab === 'my-books' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('my-books')}>My Books</Button>
//       </div>

//       <div>
//         {activeTab === 'all' && (
//           <section>
//             <h2 className="text-2xl font-semibold mb-4">All Library Books</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//               {store.allBooks.map((book) => (
//                 <BookCard 
//                   key={book.id} 
//                   book={book} 
//                   view="all-books" // מציין שאנחנו בתצוגת "כל הספרים"
//                   onBorrow={store.borrowBook}
//                   onReturn={store.returnBook}
//                   currentUserId={store.user?.id}
//                   borrowedCount={borrowedCount}
//                 />
//               ))}
//             </div>
//           </section>
//         )}
//         {activeTab === 'my-books' && (
//           <section>
//             <h2 className="text-2xl font-semibold mb-4">My Borrowed Books</h2>
//             {myBooks.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                 {myBooks.map((book) => (
//                   <BookCard 
//                     key={book.id} 
//                     book={book} 
//                     view="my-books" // מציין שאנחנו בתצוגת "הספרים שלי"
//                     onBorrow={store.borrowBook}
//                     onReturn={store.returnBook}
//                     currentUserId={store.user?.id}
//                     borrowedCount={borrowedCount}
//                   />
//                 ))}
//               </div>
//             ) : (<p>You haven't borrowed any books yet.</p>)}
//           </section>
//         )}
//       </div>
//     </main>
//   );
// }
'use client';

import { useEffect, useState, FormEvent, ChangeEvent } from 'react';
import { useLibraryStore, hydrateStore } from '@/store/libraryStore';
import { BookCard } from '@/components/BookCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// AuthForm נשאר ללא שינוי
function AuthForm() {
    // ...הקוד המלא של AuthForm נמצא כאן...
    const { login, signup } = useLibraryStore();
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('user@example.com');
    const [password, setPassword] = useState('password123');
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        try {
        if (isLoginView) {
            await login(email, password);
        } else {
            await signup(name, email, password);
        }
        } catch (err: any) {
        setError(err.message || 'An error occurred.');
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
        <Card className="w-[350px]">
            <CardHeader>
            <CardTitle>{isLoginView ? 'Login to Library' : 'Create an Account'}</CardTitle>
            </CardHeader>
            <CardContent>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-4">
                {!isLoginView && (
                    <Input placeholder="Name" value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
                )}
                <Input placeholder="Email" type="email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
                <Input placeholder="Password" type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
                {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                <Button type="submit" className="w-full">{isLoginView ? 'Login' : 'Sign Up'}</Button>
                <Button variant="link" type="button" onClick={() => setIsLoginView(!isLoginView)}>
                    {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </Button>
                </div>
            </form>
            </CardContent>
        </Card>
        </div>
    );
}


export default function HomePage() {
  const store = useLibraryStore();
  const [activeTab, setActiveTab] = useState<'all' | 'my-books'>('all');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    hydrateStore();
    setIsHydrated(true);
  }, []);
  
  if (!isHydrated) return null;
  if (!store.token) return <AuthForm />;
  if (!store.userProfile || !store.allBooks) {
      return <div className="flex justify-center items-center h-screen"><p>Loading your library...</p></div>
  }

  const myBooks = store.userProfile?.borrowedBooks || [];

  return (
    <main className="container mx-auto p-8">
      <header className="flex flex-wrap justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold">Library Management System</h1>
          <p className="text-muted-foreground">Welcome, {store.userProfile.name}!</p>
          <div className="mt-2">
            <Badge>You have {store.userProfile.borrowedCount} / 3 books borrowed</Badge>
          </div>
        </div>
        <Button variant="outline" onClick={store.logout}>Logout</Button>
      </header>

      <div className="flex gap-2 mb-6 border-b">
        <Button variant={activeTab === 'all' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('all')}>All Books</Button>
        <Button variant={activeTab === 'my-books' ? 'secondary' : 'ghost'} onClick={() => setActiveTab('my-books')}>My Books</Button>
      </div>

      <div>
        {activeTab === 'all' && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">All Library Books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {store.allBooks.map((book) => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  view="all-books" // <-- מחזירים את הלוגיקה של התצוגה
                  onBorrow={store.borrowBook}
                  onReturn={store.returnBook}
                  currentUserId={store.userProfile?.id}
                  borrowedCount={store.userProfile?.borrowedCount || 0}
                />
              ))}
            </div>
          </section>
        )}
        {activeTab === 'my-books' && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">My Borrowed Books</h2>
            {myBooks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {myBooks.map((book) => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    view="my-books" // <-- מחזירים את הלוגיקה של התצוגה
                    onBorrow={store.borrowBook}
                    onReturn={store.returnBook}
                    currentUserId={store.userProfile?.id}
                    borrowedCount={store.userProfile?.borrowedCount || 0}
                  />
                ))}
              </div>
            ) : (<p>You haven't borrowed any books yet.</p>)}
          </section>
        )}
      </div>
    </main>
  );
}