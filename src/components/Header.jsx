import { Menu } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    // This header is hidden on medium screens and up
    <header className="sticky top-0 bg-white border-b p-4 md:hidden">
      <div className="flex items-center justify-between">
         <span className="font-bold text-lg">ReadingBook</span>
      
      </div>
    </header>
  );
};

export default Header;