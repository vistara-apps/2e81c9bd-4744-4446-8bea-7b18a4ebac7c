'use client';

import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="px-4 max-w-2xl mx-auto">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">⚡</div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">TaskSpark</h1>
                <p className="text-xs text-text-secondary">Ignite your impact</p>
              </div>
            </div>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute top-16 right-4 bg-white rounded-lg shadow-lg p-4 min-w-48">
            <nav className="space-y-2">
              <a href="#" className="block px-3 py-2 text-sm text-foreground hover:bg-gray-100 rounded-md">
                My Tasks
              </a>
              <a href="#" className="block px-3 py-2 text-sm text-foreground hover:bg-gray-100 rounded-md">
                Impact Dashboard
              </a>
              <a href="#" className="block px-3 py-2 text-sm text-foreground hover:bg-gray-100 rounded-md">
                Settings
              </a>
              <hr className="my-2" />
              <a href="#" className="block px-3 py-2 text-sm text-text-secondary hover:bg-gray-100 rounded-md">
                Help & Support
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="px-4 max-w-2xl mx-auto pb-8">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
