import { Book } from '../types';
import { X, Calendar, BookOpen, Building, Hash, Heart } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FavoriteBook } from '../types/quickAccess';

interface BookDetailsProps {
  book: Book;
  onClose: () => void;
  onBorrow: (book: Book) => void;
  isBorrowed: boolean;
}

export function BookDetails({ book, onClose, onBorrow, isBorrowed }: BookDetailsProps) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteBook[]>('favorite-books', []);
  const isAvailable = book.available > 0;
  
  const isFavorite = favorites.some(f => f.bookId === book.id);
  
  const toggleFavorite = () => {
    setFavorites(prev => {
      const exists = prev.find(f => f.bookId === book.id);
      if (exists) {
        return prev.filter(f => f.bookId !== book.id);
      } else {
        return [...prev, {
          id: Date.now().toString(),
          bookId: book.id,
          addedAt: new Date()
        }];
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
          <h2 className="text-gray-900">Book Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-8">
          <div className="flex gap-8 mb-8">
            <div className="flex-shrink-0">
              <div className="w-48 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center overflow-hidden shadow-md">
                <img 
                  src={book.coverUrl} 
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">{book.title}</h3>
              <p className="text-gray-600 mb-6">by {book.author}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Building className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{book.publisher} ({book.year})</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <BookOpen className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">Category: {book.category}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">
                    Availability: {book.available} of {book.total} copies available
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={toggleFavorite}
                  className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                    isFavorite
                      ? 'bg-red-100 text-red-600 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? 'Favorited' : 'Add to Favorites'}
                </button>
                
                {isBorrowed ? (
                  <button
                    disabled
                    className="px-6 py-3 bg-gray-100 text-gray-500 rounded-lg cursor-not-allowed"
                  >
                    Already Borrowed
                  </button>
                ) : isAvailable ? (
                  <button
                    onClick={() => {
                      onBorrow(book);
                      onClose();
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Borrow This Book
                  </button>
                ) : (
                  <button
                    disabled
                    className="px-6 py-3 bg-gray-100 text-gray-500 rounded-lg cursor-not-allowed"
                  >
                    Currently Unavailable
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-gray-900 mb-3">Description</h4>
            <p className="text-gray-700 leading-relaxed">{book.description}</p>
          </div>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <h4 className="text-gray-900 mb-3">Borrowing Information</h4>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-sm text-gray-700">
                <strong>Loan Period:</strong> 14 days
              </p>
              <p className="text-sm text-gray-700">
                <strong>Late Fee:</strong> $0.50 per day
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
