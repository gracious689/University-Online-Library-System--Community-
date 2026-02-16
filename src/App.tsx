import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BookCatalog } from './components/BookCatalog';
import { MyBooks } from './components/MyBooks';
import { BookDetails } from './components/BookDetails';
import { QuickAccess } from './components/QuickAccess';
import { Book } from './types';
import { mockBooks } from './data/mockBooks';

export default function App() {
  const [activeView, setActiveView] = useState<'catalog' | 'my-books'>('catalog');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [borrowedBooks, setBorrowedBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleBorrowBook = (book: Book) => {
    if (!borrowedBooks.find(b => b.id === book.id)) {
      setBorrowedBooks([...borrowedBooks, { ...book, dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) }]);
    }
  };

  const handleReturnBook = (bookId: string) => {
    setBorrowedBooks(borrowedBooks.filter(b => b.id !== bookId));
  };

  const handleSearchSelect = (query: string) => {
    setSearchQuery(query);
  };

  const handleQuickAccessBookSelect = (book: Book) => {
    setSelectedBook(book);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <div className="flex max-w-[1400px] mx-auto">
        <Sidebar 
          activeView={activeView} 
          onViewChange={setActiveView}
          borrowedCount={borrowedBooks.length}
        />
        
        <main className="flex-1 p-8">
          {activeView === 'catalog' ? (
            <BookCatalog 
              searchQuery={searchQuery}
              onBookSelect={setSelectedBook}
              borrowedBooks={borrowedBooks}
            />
          ) : (
            <MyBooks 
              borrowedBooks={borrowedBooks}
              onReturnBook={handleReturnBook}
              onBookSelect={setSelectedBook}
            />
          )}
        </main>
      </div>

      <QuickAccess 
        onSearchSelect={handleSearchSelect}
        onBookSelect={handleQuickAccessBookSelect}
        books={mockBooks}
        currentSearchQuery={searchQuery}
      />

      {selectedBook && (
        <BookDetails
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onBorrow={handleBorrowBook}
          isBorrowed={borrowedBooks.some(b => b.id === selectedBook.id)}
        />
      )}
    </div>
  );
}
