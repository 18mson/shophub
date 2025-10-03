import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { ShoppingBag } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex justify-center">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
          <ShoppingBag className="h-6 w-6" />
          <span>ShopHub</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
