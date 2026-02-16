import { useState } from 'react';
import { Book } from '../types';
import { BookCard } from './BookCard';
import { mockBooks } from '../data/mockBooks';
import { Filter } from 'lucide-react';

interface BookCatalogProps {
  searchQuery: string;
  onBookSelect: (book: Book) => void;
  borrowedBooks: Book[];
}

export function BookCatalog({ searchQuery, onBookSelect, borrowedBooks }: BookCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Computer Science', 'Mathematics', 'Physics', 'Literature', 'History', 'Business'];

  const filteredBooks = mockBooks.filter(book => {
    const matchesSearch = searchQuery === '' || 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);
    
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-gray-900">Library Catalog</h2>
          <p className="text-gray-600 mt-1">
            {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} available
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            onSelect={onBookSelect}
            isBorrowed={borrowedBooks.some(b => b.id === book.id)}
          />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500">No books found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}
