import { BookOpen, Library, Clock, Star, Settings } from 'lucide-react';

interface SidebarProps {
  activeView: 'catalog' | 'my-books';
  onViewChange: (view: 'catalog' | 'my-books') => void;
  borrowedCount: number;
}

export function Sidebar({ activeView, onViewChange, borrowedCount }: SidebarProps) {
  const menuItems = [
    { id: 'catalog' as const, label: 'Browse Catalog', icon: Library },
    { id: 'my-books' as const, label: 'My Borrowed Books', icon: BookOpen, badge: borrowedCount },
  ];

  const secondaryItems = [
    { label: 'Recent Searches', icon: Clock },
    { label: 'Favorites', icon: Star },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-88px)] p-6">
      <nav>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500 uppercase tracking-wider px-4 mb-3">
            Quick Access
          </p>
          <div className="space-y-1">
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </aside>
  );
}
