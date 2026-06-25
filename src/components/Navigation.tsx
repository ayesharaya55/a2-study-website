'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              A2 Study Hub
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/business" className="hover:text-blue-600 transition">
              Business 9609
            </Link>
            <Link href="/accounting" className="hover:text-purple-600 transition">
              Accounting WAC12
            </Link>
            <Link href="/ict" className="hover:text-green-600 transition">
              ICT 9626
            </Link>
            <Link href="/chat" className="hover:text-orange-600 transition">
              Chat AI
            </Link>
            <Link href="/lectures" className="hover:text-indigo-600 transition">
              Lectures
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/business" className="block py-2 hover:text-blue-600">
              Business 9609
            </Link>
            <Link href="/accounting" className="block py-2 hover:text-purple-600">
              Accounting WAC12
            </Link>
            <Link href="/ict" className="block py-2 hover:text-green-600">
              ICT 9626
            </Link>
            <Link href="/chat" className="block py-2 hover:text-orange-600">
              Chat AI
            </Link>
            <Link href="/lectures" className="block py-2 hover:text-indigo-600">
              Lectures
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
