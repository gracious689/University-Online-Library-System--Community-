import { useState, useEffect, useRef } from 'react';
import { Clock, Heart, Settings, Search, X, ChevronRight, Moon, Sun, Bell, RotateCcw, Globe } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { RecentSearch, FavoriteBook, UserSettings } from '../types/quickAccess';
import { Book } from '../types';

interface QuickAccessProps {
  onSearchSelect?: (query: string) => void;
  onBookSelect?: (book: Book) => void;
  books?: Book[];
  currentSearchQuery?: string;
}

export function QuickAccess({ onSearchSelect, onBookSelect, books = [], currentSearchQuery }: QuickAccessProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'recent' | 'favorites' | 'settings'>('recent');
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const [recentSearches, setRecentSearches] = useLocalStorage<RecentSearch[]>('recent-searches', []);
  const [favorites, setFavorites] = useLocalStorage<FavoriteBook[]>('favorite-books', []);
  const [settings, setSettings] = useLocalStorage<UserSettings>('user-settings', {
    theme: 'light',
    notifications: true,
    autoRenew: false,
    language: 'en'
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track search queries
  useEffect(() => {
    if (currentSearchQuery && currentSearchQuery.trim().length > 2) {
      const timer = setTimeout(() => {
        addRecentSearch(currentSearchQuery);
      }, 1000); // Add to recent searches after 1 second of typing

      return () => clearTimeout(timer);
    }
  }, [currentSearchQuery]);

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return;
    
    const newSearch: RecentSearch = {
      id: Date.now().toString(),
      query: query.trim(),
      timestamp: new Date()
    };

    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.query.toLowerCase() !== query.toLowerCase());
      return [newSearch, ...filtered].slice(0, 10);
    });
  };

  const toggleFavorite = (bookId: string) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.bookId === bookId);
      if (exists) {
        return prev.filter(f => f.bookId !== bookId);
      } else {
        return [...prev, {
          id: Date.now().toString(),
          bookId,
          addedAt: new Date()
        }];
      }
    });
  };

  const isFavorite = (bookId: string) => favorites.some(f => f.bookId === bookId);

  const getFavoriteBooks = () => {
    return books.filter(book => isFavorite(book.id));
  };

  const updateSetting = <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Quick Access Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          right: '20px',
          top: '100px',
          zIndex: 9999,
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '12px',
          borderRadius: '8px',
          border: '2px solid #1d4ed8',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        className="hover:bg-blue-700"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock className="w-4 h-4" />
              <Heart className="w-4 h-4" />
              <Settings className="w-4 h-4" />
            </div>
            <span style={{ fontSize: '10px', marginTop: '2px', fontWeight: '500' }}>Quick Access</span>
          </div>
          <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          style={{
            position: 'fixed',
            right: '20px',
            top: '160px', // Position directly below the button
            zIndex: 9999,
            width: '280px',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid #e5e7eb',
            maxHeight: '400px',
            overflow: 'hidden'
          }}
        >
          {/* Arrow pointing up */}
          <div 
            style={{
              position: 'absolute',
              top: '-8px',
              right: '30px',
              width: '16px',
              height: '16px',
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderBottom: 'none',
              borderRight: 'none',
              transform: 'rotate(45deg)'
            }}
          />
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Quick Access</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('recent')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'recent'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Clock className="w-4 h-4 inline mr-1" />
              Recent
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'favorites'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Heart className="w-4 h-4 inline mr-1" />
              Favorites
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Settings className="w-4 h-4 inline mr-1" />
              Settings
            </button>
          </div>

          {/* Content */}
          <div className="p-4 max-h-64 overflow-y-auto">
            {activeTab === 'recent' && (
              <div className="space-y-2">
                {recentSearches.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-4">No recent searches</p>
                ) : (
                  recentSearches.map(search => (
                    <button
                      key={search.id}
                      onClick={() => {
                        onSearchSelect?.(search.query);
                        setIsOpen(false);
                      }}
                      className="w-full text-left p-2 rounded hover:bg-gray-50 transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2">
                        <Search className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{search.query}</span>
                      </div>
                      <span className="text-xs text-gray-400">{formatTimeAgo(search.timestamp)}</span>
                    </button>
                  ))
                )}
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="space-y-2">
                {getFavoriteBooks().length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-4">No favorite books</p>
                ) : (
                  getFavoriteBooks().map(book => (
                    <button
                      key={book.id}
                      onClick={() => {
                        onBookSelect?.(book);
                        setIsOpen(false);
                      }}
                      className="w-full text-left p-2 rounded hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-start gap-2">
                        <img src={book.coverUrl} alt={book.title} className="w-8 h-12 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{book.title}</p>
                          <p className="text-xs text-gray-500 truncate">{book.author}</p>
                        </div>
                        <Heart className="w-4 h-4 text-red-500 fill-current" />
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-4">
                {/* Theme */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {settings.theme === 'light' ? <Sun className="w-4 h-4 text-gray-600" /> : <Moon className="w-4 h-4 text-gray-600" />}
                    <span className="text-sm text-gray-700">Theme</span>
                  </div>
                  <select
                    value={settings.theme}
                    onChange={(e) => updateSetting('theme', e.target.value as 'light' | 'dark')}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>
                </div>

                {/* Notifications */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Notifications</span>
                  </div>
                  <button
                    onClick={() => updateSetting('notifications', !settings.notifications)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.notifications ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.notifications ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                {/* Auto Renew */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Auto Renew</span>
                  </div>
                  <button
                    onClick={() => updateSetting('autoRenew', !settings.autoRenew)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      settings.autoRenew ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.autoRenew ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                {/* Language */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">Language</span>
                  </div>
                  <select
                    value={settings.language}
                    onChange={(e) => updateSetting('language', e.target.value as 'en' | 'es' | 'fr')}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
