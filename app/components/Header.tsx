import { Link } from "react-router";
import { Search, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-border bg-white sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Top Bar with Logo */}
        <div className="py-6 flex items-center justify-between">
          <button className="lg:hidden">
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="text-3xl font-serif tracking-tight">
            The Chronicle
          </Link>

          <button className="hover:bg-gray-100 p-2 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="border-t border-border">
          <ul className="flex items-center justify-center gap-8 py-3 text-sm overflow-x-auto">
            <li>
              <Link to="/" className="hover:text-foreground transition-colors whitespace-nowrap">
                Home
              </Link>
            </li>
            <li>
              <Link to="/technology" className="hover:text-foreground transition-colors whitespace-nowrap">
                Technology
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                World
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Politics
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Business
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Science
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Health
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Sports
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground transition-colors whitespace-nowrap">
                Culture
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
