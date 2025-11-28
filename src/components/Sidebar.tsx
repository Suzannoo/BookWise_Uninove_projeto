
import { BookOpen, Users, FileText, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Sidebar = ({ currentPage, setCurrentPage }: SidebarProps) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "books", label: "Livros", icon: BookOpen },
    { id: "users", label: "Usuários", icon: Users },
    { id: "loans", label: "Empréstimos", icon: FileText },
  ];

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen">
      <nav className="mt-6">
        <div className="px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={cn(
                  "w-full flex items-center px-3 py-3 mb-2 text-left rounded-lg transition-colors duration-200",
                  currentPage === item.id
                    ? "bg-blue-100 text-blue-800 border-r-4 border-blue-800"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                )}
              >
                <Icon className="h-5 w-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
