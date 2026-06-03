import { Link } from 'react-router-dom';
import { Globe, BookOpen } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a365d] text-white shadow-lg">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold transition-colors hover:text-blue-300 sm:text-xl"
        >
          <Globe className="h-6 w-6 sm:h-7 sm:w-7" />
          <span>走进国家</span>
        </Link>
        <Link
          to="/quiz"
          className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-blue-300 sm:text-base"
        >
          <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>练习题</span>
        </Link>
      </div>
    </nav>
  );
}
