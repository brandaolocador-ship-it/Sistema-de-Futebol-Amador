import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { UserPlus, Search, Star, Edit2, Trash2, X, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface Player {
  id: string;
  name: string;
  level: number;
  active: boolean;
  organizerId: string;
}

export default function Players() {
  const { user } = useAuth();
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [formData, setFormData] = useState({ name: "", level: 3.0 });

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const res = await fetch("/api/players");
      const data = await res.json();
      setPlayers(data);
    } catch (error) {
      toast.error("Erro ao carregar jogadores.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingPlayer ? "PUT" : "POST";
    const url = editingPlayer ? `/api/players/${editingPlayer.id}` : "/api/players";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, organizerId: user?.id }),
      });

      if (res.ok) {
        toast.success(editingPlayer ? "Jogador atualizado!" : "Jogador cadastrado!");
        setIsModalOpen(false);
        setEditingPlayer(null);
        setFormData({ name: "", level: 3.0 });
        fetchPlayers();
      }
    } catch (error) {
      toast.error("Erro ao salvar jogador.");
    }
  };

  const handleEdit = (player: Player) => {
    setEditingPlayer(player);
    setFormData({ name: player.name, level: player.level });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja desativar este jogador?")) return;

    try {
      const res = await fetch(`/api/players/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Jogador desativado!");
        fetchPlayers();
      }
    } catch (error) {
      toast.error("Erro ao desativar jogador.");
    }
  };

  const filteredPlayers = players.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderStars = (level: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i + 0.5 <= level ? "fill-yellow-400 text-yellow-400" : "text-neutral-200"
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium text-neutral-600">{level.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Meus Jogadores</h1>
          <p className="text-neutral-500">Cadastre e gerencie o nível dos seus jogadores</p>
        </div>
        <button
          onClick={() => {
            setEditingPlayer(null);
            setFormData({ name: "", level: 3.0 });
            setIsModalOpen(true);
          }}
          className="px-6 py-2 bg-neutral-900 text-white rounded-xl font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Novo Jogador
        </button>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Buscar jogador por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900 transition-all bg-white"
        />
      </div>

      {loading ? (
        <div className="text-center py-12 text-neutral-400 italic">Carregando jogadores...</div>
      ) : filteredPlayers.length > 0 ? (
        <div className="grid gap-4">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              className="bg-white p-4 rounded-2xl border border-neutral-200 flex items-center justify-between group hover:border-neutral-400 transition-all"
            >
              <div className="space-y-1">
                <h3 className="font-bold text-neutral-900">{player.name}</h3>
                {renderStars(player.level)}
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(player)}
                  className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all"
                  title="Editar"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(player.id)}
                  className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Desativar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-2xl border border-dashed border-neutral-300 text-center space-y-4">
          <p className="text-neutral-500 italic">Nenhum jogador encontrado.</p>
        </div>
      )}

      {/* Modal Cadastro/Edição */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-neutral-200">
            <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
              <h2 className="text-xl font-bold text-neutral-900">
                {editingPlayer ? "Editar Jogador" : "Novo Jogador"}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-neutral-900">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Nome do Jogador</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  placeholder="Ex: Neymar Jr"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-neutral-700">Nível Técnico (Estrelas)</label>
                  <span className="text-lg font-bold text-neutral-900">{formData.level.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseFloat(e.target.value) })}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-neutral-900"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                  <span>Iniciante</span>
                  <span>Profissional</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> {editingPlayer ? "Salvar Alterações" : "Cadastrar Jogador"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
