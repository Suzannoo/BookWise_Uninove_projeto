
import { BookOpen, Users, FileText, TrendingUp } from "lucide-react";
import StatCard from "./StatCard";

const Dashboard = () => {
  const stats = [
    {
      title: "Total de Livros",
      value: "2,847",
      icon: BookOpen,
      color: "blue",
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Usuários Ativos",
      value: "456",
      icon: Users,
      color: "green",
      change: "+8%",
      changeType: "positive" as const,
    },
    {
      title: "Empréstimos Ativos",
      value: "127",
      icon: FileText,
      color: "orange",
      change: "-3%",
      changeType: "negative" as const,
    },
    {
      title: "Taxa de Circulação",
      value: "78%",
      icon: TrendingUp,
      color: "purple",
      change: "+5%",
      changeType: "positive" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Visão geral do sistema da biblioteca</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Livros Mais Emprestados</h3>
          <div className="space-y-3">
            {[
              { title: "Dom Casmurro", author: "Machado de Assis", loans: 23 },
              { title: "O Cortiço", author: "Aluísio Azevedo", loans: 19 },
              { title: "Iracema", author: "José de Alencar", loans: 17 },
              { title: "O Guarani", author: "José de Alencar", loans: 15 },
            ].map((book, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                <div>
                  <p className="font-medium text-gray-900">{book.title}</p>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                  {book.loans} empréstimos
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            {[
              { action: "Empréstimo realizado", user: "Maria Silva", book: "Dom Casmurro", time: "há 2 horas" },
              { action: "Devolução recebida", user: "João Santos", book: "O Cortiço", time: "há 4 horas" },
              { action: "Novo usuário cadastrado", user: "Ana Costa", book: "", time: "há 1 dia" },
              { action: "Livro cadastrado", user: "Admin", book: "Memórias Póstumas", time: "há 2 dias" },
            ].map((activity, index) => (
              <div key={index} className="flex justify-between items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">
                    {activity.user} {activity.book && `- ${activity.book}`}
                  </p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
