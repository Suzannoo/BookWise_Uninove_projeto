
import { BookOpen, User } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-blue-200" />
            <div>
              <h1 className="text-xl font-bold">Biblioteca Saber Digital</h1>
              <p className="text-sm text-blue-200">Sistema de Gestão Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span className="text-sm">Admin</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
