import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { 
  Calendar, MapPin, Users, Clock, DollarSign, 
  ArrowLeft, UserPlus, Trash2, CheckCircle2, 
  ChevronUp, ChevronDown, Play, Search, X
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Player {
  id: string;
  name: string;
  level: number;
}

interface PeladaJogador {
  jogadorId: string;
  ordemChegada: number;
  presencaConfirmada: boolean;
  pagamentoConfirmado: boolean;
  player: Player;
}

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
  jogadores: PeladaJogador[];
}

export default function PeladaDetail() {
  const { id } = useParams<{ id: string }>();
  const [pelada, setPelada] = useState<Pelada | null>(null);
  const [allPlayers, setAllPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddPlayerModalOpen, setIsAddPlayerModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPelada();
    fetchAllPlayers();
  }, [id]);

  const fetchPelada = async () => {
    try {
      const res = await fetch(`/api/peladas/${id}`);
      const data = await res.json();
      setPelada(data);
    } catch (error) {
      toast.error("Erro ao carregar detalhes da pelada.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAllPlayers = async () => {
    try {
      const res = await fetch("/api/players");
      const data = await res.json();
      setAllPlayers(data);
    } catch (error) {
      console.error("Erro ao carregar lista de jogadores.");
    }
  };

  const handleAddPlayer = async (jogadorId: string) => {
    try {
      const res = await fetch(`/api/peladas/${id}/jogadores`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jogadorId }),
      });

      if (res.ok) {
        toast.success("Jogador adicionado!");
        fetchPelada();
      } else {
        const err = await res.json();
        toast.error(err.message || "Erro ao adicionar jogador.");
      }
    } catch (error) {
      toast.error("Erro ao adicionar jogador.");
    }
  };

  const handleRemovePlayer = async (jogadorId: string) => {
    if (!confirm("Remover jogador da lista?")) return;
    try {
      const res = await fetch(`/api/peladas/${id}/jogadores/${jogadorId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Jogador removido!");
        fetchPelada();
      }
    } catch (error) {
      toast.error("Erro ao remover jogador.");
    }
  };

  const handleTogglePresence = async (jogadorId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/peladas/${id}/jogadores/confirmar-presenca`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jogadorId, presencaConfirmada: !currentStatus }),
      });
      if (res.ok) {
        fetchPelada();
      }
    } catch (error) {
      toast.error("Erro ao atualizar presença.");
    }
  };

  const handleReorder = async (jogadorId: string, direction: 'up' | 'down') => {
    if (!pelada) return;
    const currentIndex = pelada.jogadores.findIndex(pj => pj.jogadorId === jogadorId);
    if (direction === 'up' && currentIndex === 0) return;
    if (direction === 'down' && currentIndex === pelada.jogadores.length - 1) return;

    const newJogadores = [...pelada.jogadores];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    // Swap
    [newJogadores[currentIndex], newJogadores[targetIndex]] = [newJogadores[targetIndex], newJogadores[currentIndex]];

    // Update orders
    const newOrder = newJogadores.map((pj, index) => ({
      jogadorId: pj.jogadorId,
      ordemChegada: index + 1
    }));

    try {
      const res = await fetch(`/api/peladas/${id}/jogadores/reordenar`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newOrder }),
      });
      if (res.ok) {
        fetchPelada();
      }
    } catch (error) {
      toast.error("Erro ao reordenar.");
    }
  };

  if (loading) return <div className="text-center py-12 text-neutral-400 italic">Carregando...</div>;
  if (!pelada) return <div className="text-center py-12 text-red-500">Pelada não encontrada.</div>;

  const filteredAllPlayers = allPlayers.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    !pelada.jogadores.some(pj => pj.jogadorId === p.id)
  );

  return (
    <div className="space-y-8">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Voltar para Minhas Peladas
      </Link>

      <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black tracking-tight text-neutral-900">{pelada.titulo}</h1>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {pelada.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-neutral-500">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {format(new Date(pelada.dataHora), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {pelada.local}
              </div>
            </div>
          </div>
          <button 
            className="px-8 py-3 bg-neutral-900 text-white rounded-2xl font-bold hover:bg-neutral-800 transition-all flex items-center gap-2 shadow-lg shadow-neutral-200"
            onClick={() => toast("Funcionalidade da próxima sprint!")}
          >
            <Play className="w-4 h-4 fill-white" /> Iniciar Sorteio
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 pt-4 border-t border-neutral-100">
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 space-y-1">
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Jogadores/Time</p>
            <p className="text-xl font-bold text-neutral-900">{pelada.jogadoresPorTime} vs {pelada.jogadoresPorTime}</p>
          </div>
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 space-y-1">
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Duração</p>
            <p className="text-xl font-bold text-neutral-900">{pelada.duracaoMinutos} min</p>
          </div>
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 space-y-1">
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Inscritos</p>
            <p className="text-xl font-bold text-neutral-900">{pelada.jogadores.length}</p>
          </div>
          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 space-y-1">
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Valor Individual</p>
            <p className="text-xl font-bold text-neutral-900">R$ {pelada.valorPorJogador}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-900">Lista de Inscritos</h2>
          <button
            onClick={() => setIsAddPlayerModalOpen(true)}
            className="px-4 py-2 bg-white text-neutral-900 border border-neutral-200 rounded-xl font-semibold hover:bg-neutral-50 transition-all flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" /> Adicionar Jogador
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Ordem</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">Jogador</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-center">Presença</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {pelada.jogadores.map((pj, index) => (
                <tr key={pj.jogadorId} className="group hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 flex items-center justify-center bg-neutral-100 rounded-lg text-xs font-bold text-neutral-600">
                        {pj.ordemChegada}
                      </span>
                      <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleReorder(pj.jogadorId, 'up')} className="text-neutral-400 hover:text-neutral-900">
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleReorder(pj.jogadorId, 'down')} className="text-neutral-400 hover:text-neutral-900">
                          <ChevronDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-neutral-900">{pj.player?.name}</span>
                      <span className="text-xs text-neutral-400">{pj.player?.level} estrelas</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleTogglePresence(pj.jogadorId, pj.presencaConfirmada)}
                      className={`p-2 rounded-xl transition-all ${
                        pj.presencaConfirmada 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'
                      }`}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleRemovePlayer(pj.jogadorId)}
                      className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {pelada.jogadores.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-neutral-400 italic">
                    Nenhum jogador na lista. Adicione jogadores para começar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Adicionar Jogador */}
      {isAddPlayerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-neutral-200">
            <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
              <h2 className="text-xl font-bold text-neutral-900">Adicionar Jogador</h2>
              <button onClick={() => setIsAddPlayerModalOpen(false)} className="text-neutral-400 hover:text-neutral-900">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Buscar jogador..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
              <div className="max-h-[40vh] overflow-y-auto space-y-2 pr-2">
                {filteredAllPlayers.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleAddPlayer(p.id)}
                    className="w-full p-3 flex items-center justify-between bg-neutral-50 hover:bg-neutral-100 rounded-xl border border-neutral-100 transition-colors group"
                  >
                    <div className="text-left">
                      <p className="font-bold text-neutral-900">{p.name}</p>
                      <p className="text-xs text-neutral-400">{p.level} estrelas</p>
                    </div>
                    <UserPlus className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900" />
                  </button>
                ))}
                {filteredAllPlayers.length === 0 && (
                  <p className="text-center py-4 text-neutral-400 italic text-sm">Nenhum jogador disponível.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
