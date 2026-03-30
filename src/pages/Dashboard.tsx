import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Plus, Calendar, MapPin, Users, Clock, DollarSign, ArrowRight, X, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Pelada {
  id: string;
  titulo: string;
  dataHora: string;
  local: string;
  duracaoMinutos: number;
  jogadoresPorTime: number;
  timesSimultaneos: number;
  valorPorJogador: number;
  status: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [peladas, setPeladas] = useState<Pelada[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    titulo: "",
    dataHora: "",
    local: "",
    duracaoMinutos: 90,
    jogadoresPorTime: 5,
    timesSimultaneos: 2,
    valorPorJogador: 0,
  });

  useEffect(() => {
    fetchPeladas();
  }, []);

  const fetchPeladas = async () => {
    try {
      const res = await fetch("/api/peladas");
      const data = await res.json();
      setPeladas(data);
    } catch (error) {
      toast.error("Erro ao carregar peladas.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/peladas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, organizerId: user?.id }),
      });

      if (res.ok) {
        toast.success("Pelada criada com sucesso!");
        setIsModalOpen(false);
        setFormData({
          titulo: "",
          dataHora: "",
          local: "",
          duracaoMinutos: 90,
          jogadoresPorTime: 5,
          timesSimultaneos: 2,
          valorPorJogador: 0,
        });
        fetchPeladas();
      }
    } catch (error) {
      toast.error("Erro ao criar pelada.");
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Minhas Peladas</h1>
          <p className="text-neutral-500">Gerencie suas partidas agendadas e passadas</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 bg-neutral-900 text-white rounded-xl font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Nova Pelada
        </button>
      </header>

      {loading ? (
        <div className="text-center py-12 text-neutral-400 italic">Carregando peladas...</div>
      ) : peladas.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {peladas.map((pelada) => (
            <Link
              key={pelada.id}
              to={`/peladas/${pelada.id}`}
              className="bg-white p-6 rounded-3xl border border-neutral-200 hover:border-neutral-900 transition-all group space-y-4 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-neutral-900 group-hover:underline">{pelada.titulo}</h3>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  pelada.status === 'agendada' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                }`}>
                  {pelada.status}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(pelada.dataHora), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <MapPin className="w-4 h-4" />
                  {pelada.local}
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1 text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-lg">
                    <Users className="w-3 h-3" /> {pelada.jogadoresPorTime}x{pelada.jogadoresPorTime}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-lg">
                    <Clock className="w-3 h-3" /> {pelada.duracaoMinutos}min
                  </div>
                  {pelada.valorPorJogador > 0 && (
                    <div className="flex items-center gap-1 text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-lg">
                      <DollarSign className="w-3 h-3" /> R${pelada.valorPorJogador}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end text-neutral-400 group-hover:text-neutral-900 transition-colors">
                <span className="text-xs font-bold uppercase tracking-widest mr-2">Detalhes</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-dashed border-neutral-300 text-center space-y-4">
          <p className="text-neutral-500 italic">Você ainda não criou nenhuma pelada.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2 bg-neutral-900 text-white rounded-xl font-medium hover:bg-neutral-800 transition-colors"
          >
            Criar Primeira Pelada
          </button>
        </div>
      )}

      {/* Modal Nova Pelada */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-neutral-200">
            <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
              <h2 className="text-xl font-bold text-neutral-900">Nova Pelada</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-neutral-900">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Título da Pelada</label>
                <input
                  type="text"
                  required
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  placeholder="Ex: Pelada dos Amigos"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Data e Hora</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.dataHora}
                    onChange={(e) => setFormData({ ...formData, dataHora: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Local</label>
                  <input
                    type="text"
                    required
                    value={formData.local}
                    onChange={(e) => setFormData({ ...formData, local: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    placeholder="Ex: Arena Soccer"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Duração (min)</label>
                  <input
                    type="number"
                    required
                    value={formData.duracaoMinutos}
                    onChange={(e) => setFormData({ ...formData, duracaoMinutos: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Jogadores/Time</label>
                  <input
                    type="number"
                    required
                    value={formData.jogadoresPorTime}
                    onChange={(e) => setFormData({ ...formData, jogadoresPorTime: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Valor (R$)</label>
                  <input
                    type="number"
                    required
                    value={formData.valorPorJogador}
                    onChange={(e) => setFormData({ ...formData, valorPorJogador: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <Save className="w-4 h-4" /> Criar Pelada
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
