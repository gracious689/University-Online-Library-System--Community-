import { Book } from '../types';
import { Calendar, AlertCircle, CheckCircle } from 'lucide-react';

interface MyBooksProps {
  borrowedBooks: Book[];
  onReturnBook: (bookId: string) => void;
  onBookSelect: (book: Book) => void;
}

export function MyBooks({ borrowedBooks, onReturnBook, onBookSelect }: MyBooksProps) {
  const getDaysRemaining = (dueDate?: Date) => {
    if (!dueDate) return 0;
    const today = new Date();
    const diff = dueDate.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const formatDate = (date?: Date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-gray-900">My Borrowed Books</h2>
        <p className="text-gray-600 mt-1">
          {borrowedBooks.length} {borrowedBooks.length === 1 ? 'book' : 'books'} currently borrowed
        </p>
      </div>

      {borrowedBooks.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-gray-900 mb-2">No Borrowed Books</h3>
            <p className="text-gray-600">
              You haven't borrowed any books yet. Browse the catalog to find books to borrow.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {borrowedBooks.map(book => {
            const daysRemaining = getDaysRemaining(book.dueDate);
            const isOverdue = daysRemaining < 0;
            const isDueSoon = daysRemaining <= 3 && daysRemaining >= 0;

            return (
              <div
                key={book.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-6">
                  <div
                    onClick={() => onBookSelect(book)}
                    className="flex-shrink-0 cursor-pointer"
                  >
                    <div className="w-24 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded flex items-center justify-center overflow-hidden">
                      <img 
                        src={book.coverUrl} 
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div
                      onClick={() => onBookSelect(book)}
                      className="cursor-pointer"
                    >
                      <h3 className="text-gray-900 mb-1">{book.title}</h3>
                      <p className="text-gray-600 mb-3">{book.author}</p>
                    </div>

                    <div className="flex items-center gap-6 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          Due: {formatDate(book.dueDate)}
                        </span>
                      </div>
                      
                      {isOverdue ? (
                        <div className="flex items-center gap-1.5 text-red-600">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-sm">
                            {Math.abs(daysRemaining)} {Math.abs(daysRemaining) === 1 ? 'day' : 'days'} overdue
                          </span>
                        </div>
                      ) : isDueSoon ? (
                        <div className="flex items-center gap-1.5 text-amber-600">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-sm">
                            Due in {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">
                          {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} remaining
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onReturnBook(book.id)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Return Book
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {borrowedBooks.length > 0 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Reminder:</strong> Books can be borrowed for 14 days. Please return or renew before the due date to avoid late fees.
          </p>
        </div>
      )}
    </div>
  );
}
