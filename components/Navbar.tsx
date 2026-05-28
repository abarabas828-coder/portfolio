'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: "Услуги" },
    { href: "#projects", label: "Проекты" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#contact", label: "Контакты" },
  ];

  const telegramLink = "https://t.me/I_am_a_GOAT";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-5 flex items-center justify-between">
        
        {/* Логотип */}
        <div className="text-xl md:text-2xl font-bold tracking-tighter">
          БАРАБАШ ЕВГЕНИЙ 
          <span className="text-blue-500">.</span>
          <span className="hidden md:inline text-zinc-500 text-base font-normal"> ПОРТФОЛИО</span>
        </div>

        {/* Десктопное меню */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-zinc-300 hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          
          {/* Кнопка "Написать мне" → сразу в Telegram */}
          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-8 py-3 bg-white text-black font-semibold rounded-2xl
                       hover:bg-blue-600 hover:text-white transition-all duration-300
                       active:scale-95 shadow-lg shadow-blue-500/20"
            onClick={() => setIsOpen(false)}
          >
            Написать мне
          </a>
        </div>

        {/* Гамбургер для мобильных */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Мобильное меню */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-white/10 py-8">
          <div className="flex flex-col items-center gap-6 text-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-blue-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Кнопка в мобильном меню */}
            <a
              href={telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-10 py-4 bg-white text-black font-semibold rounded-2xl text-lg
                         hover:bg-blue-600 hover:text-white transition-all active:scale-95"
              onClick={() => setIsOpen(false)}
            >
              Написать мне
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}