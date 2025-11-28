
import { useState } from "react";
import { Plus, Search, Calendar, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const LoansPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const loans = [
    {
      id: 1,
      user: "Maria Silva",
      book: "Dom Casmurro",
      author: "Machado de Assis",
      loanDate: "2024-05-20",
      dueDate: "2024-06-03",
      status: "Ativo",
      overdue: false,
    },
    {
      id: 2,
      user: "João Santos",
      book: "O Cortiço",
      author: "Aluísio Azevedo",
      loanDate: "2024-05-18",
      dueDate: "2024-06-01",
      status: "Ativo",
      overdue: true,
    },
    {
      id: 3,
      user: "Ana Costa",
      book: "Iracema",
      author: "José de Alencar",
      loanDate: "2024-05-15",
      dueDate: "2024-05-29",
      status: "Devolvido",
      overdue: false,
    },
    {
      id: 4,
      user: "Pedro Oliveira",
      book: "O Guarani",
      author: "José de Alencar",
      loanDate: "2024-05-22",
      dueDate: "2024-06-05",
      status: "Ativo",
      overdue: false,
    },
  ];

  const filteredLoans = loans.filter(
    (loan) =>
      loan.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.book.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Gestão de Empréstimos</h2>
          <p className="text-gray-600">Controle empréstimos e devoluções</p>
        </div>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Plus className="h-4 w-4 mr-2" />
          Novo Empréstimo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Empréstimos Ativos</p>
              <p className="text-2xl font-bold text-blue-600">127</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Em Atraso</p>
              <p className="text-2xl font-bold text-red-600">8</p>
            </div>
            <AlertCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Devoluções Hoje</p>
              <p className="text-2xl font-bold text-green-600">15</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Pesquisar por usuário ou livro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Usuário</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Livro</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Período</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <p className="font-medium text-gray-900">{loan.user}</p>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{loan.book}</p>
                      <p className="text-sm text-gray-600">{loan.author}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>{formatDate(loan.loanDate)}</span>
                      <ArrowRight className="h-4 w-4" />
                      <span className={loan.overdue ? "text-red-600 font-medium" : ""}>
                        {formatDate(loan.dueDate)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        loan.status === "Ativo"
                          ? loan.overdue
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {loan.status === "Ativo" && loan.overdue ? "Em Atraso" : loan.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {loan.status === "Ativo" ? (
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Devolver
                      </Button>
                    ) : (
                      <span className="text-sm text-gray-500">Concluído</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LoansPage;
