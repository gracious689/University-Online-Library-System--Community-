import { Book } from '../types';
import { CheckCircle2, Circle } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  isBorrowed?: boolean;
}

export function BookCard({ book, onSelect, isBorrowed = false }: BookCardProps) {
  const isAvailable = book.available > 0;

  return (
    <div
      onClick={() => onSelect(book)}
      className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-20 h-28 bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center overflow-hidden">
            <img 
              src={book.coverUrl} 
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-gray-900 mb-1 line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{book.author}</p>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
              {book.category}
            </span>
            <span className="text-xs text-gray-500">{book.year}</span>
          </div>

          <div className="flex items-center justify-between">
            {isBorrowed ? (
              <div className="flex items-center gap-1.5 text-green-600">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs">Borrowed</span>
              </div>
            ) : isAvailable ? (
              <div className="flex items-center gap-1.5 text-blue-600">
                <Circle className="w-4 h-4" />
                <span className="text-xs">{book.available} available</span>
              </div>
            ) : (
              <span className="text-xs text-red-600">Not available</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
