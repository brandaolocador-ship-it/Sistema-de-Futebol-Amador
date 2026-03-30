import React, { useEffect, useState } from "react";
import socket from "../services/socket";
import { Toaster, toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { 
  Trophy, 
  Users, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Shield, 
  Zap, 
  Clock, 
  MapPin,
  ChevronRight,
  Play
} from "lucide-react";

const SoccerBall = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m12 12-4.3 3.1" />
    <path d="m12 12 4.3 3.1" />
    <path d="M12 12V7" />
    <path d="M12 7 8.5 4.5" />
    <path d="M12 7l3.5-2.5" />
    <path d="M7.7 15.1 4.5 14" />
    <path d="M16.3 15.1 19.5 14" />
    <path d="m12 22-.1-4.9" />
  </svg>
);

export default function Home() {
  const [echoMessage, setEchoMessage] = useState("");
  const [echoResponse, setEchoResponse] = useState("");
  const [healthStatus, setHealthStatus] = useState<any>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setHealthStatus(data))
      .catch((err) => console.error("API Error:", err));

    socket.on("echo", (message) => {
      setEchoResponse(message);
      toast.success(`Echo recebido: ${message}`);
    });

    return () => {
      socket.off("echo");
    };
  }, []);

  const handleSendEcho = () => {
    if (echoMessage) {
      socket.emit("echo", echoMessage);
      setEchoMessage("");
    }
  };

  return (
    <div className="space-y-24 pb-24">
      <Toaster position="top-right" />
      
      {/* Hero Section - Split Layout Style */}
      <section className="relative pt-12 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Lançamento Oficial 2026
            </div>
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-neutral-900 leading-[0.9] uppercase">
              A Pelada <br />
              <span className="text-neutral-400 italic">Evoluiu</span>.
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed max-w-lg">
              O sistema definitivo para gestores de futebol amador. 
              Equilibre times, controle presenças e profissionalize sua resenha.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-neutral-900 text-white rounded-2xl font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 shadow-xl shadow-neutral-200 group"
              >
                Criar Minha Conta <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 border border-neutral-200 rounded-2xl font-bold hover:bg-neutral-50 transition-all flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" /> Ver Demo
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4 border-t border-neutral-100">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-neutral-500 font-medium">+500 organizadores ativos</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-neutral-200 rounded-[3rem] rotate-3 -z-10"></div>
            <div className="bg-white p-4 rounded-[3rem] border border-neutral-200 shadow-2xl relative overflow-hidden">
              <div className="aspect-square bg-neutral-50 rounded-[2.5rem] flex items-center justify-center relative group">
                <SoccerBall className="w-48 h-48 text-neutral-900 opacity-20 group-hover:opacity-30 transition-opacity animate-bounce-slow" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-white shadow-xl max-w-xs space-y-3 transform -rotate-3 group-hover:rotate-0 transition-transform">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Próxima Pelada</span>
                      <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-bold rounded-full">Confirmada</span>
                    </div>
                    <h4 className="font-bold text-lg">Arena Central - 20:00</h4>
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <Users className="w-4 h-4" /> 18/20 Jogadores
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div className="h-full bg-neutral-900 w-[90%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-neutral-100">
        <div className="text-center space-y-1">
          <div className="text-4xl font-black text-neutral-900">10k+</div>
          <div className="text-sm font-bold text-neutral-400 uppercase tracking-tighter">Jogadores</div>
        </div>
        <div className="text-center space-y-1">
          <div className="text-4xl font-black text-neutral-900">2.5k</div>
          <div className="text-sm font-bold text-neutral-400 uppercase tracking-tighter">Peladas/Mês</div>
        </div>
        <div className="text-center space-y-1">
          <div className="text-4xl font-black text-neutral-900">98%</div>
          <div className="text-sm font-bold text-neutral-400 uppercase tracking-tighter">Satisfação</div>
        </div>
        <div className="text-center space-y-1">
          <div className="text-4xl font-black text-neutral-900">0.5s</div>
          <div className="text-sm font-bold text-neutral-400 uppercase tracking-tighter">Tempo de Sorteio</div>
        </div>
      </section>

      {/* Features Grid - Hardware/Specialist Tool Style */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black uppercase tracking-tighter">Funcionalidades <span className="text-neutral-400 italic">Premium</span></h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Ferramentas desenvolvidas especificamente para as dores de quem organiza o futebol de toda semana.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Nível Técnico Real",
              desc: "Avalie jogadores de 0.5 a 5 estrelas. O algoritmo aprende com o histórico.",
              icon: Star,
              color: "text-yellow-500"
            },
            {
              title: "Presença em Tempo Real",
              desc: "Confirmações via WebSocket. Saiba quem vai jogar no exato momento.",
              icon: Zap,
              color: "text-blue-500"
            },
            {
              title: "Sorteio Equilibrado",
              desc: "Acabe com as panelas. Times gerados com base na média técnica.",
              icon: Shield,
              color: "text-green-500"
            },
            {
              title: "Gestão de Local",
              desc: "Integração com mapas e controle de mensalistas vs convidados.",
              icon: MapPin,
              color: "text-red-500"
            },
            {
              title: "Histórico de Peladas",
              desc: "Acompanhe quem mais jogou, quem mais faltou e as estatísticas.",
              icon: Clock,
              color: "text-purple-500"
            },
            {
              title: "Múltiplos Grupos",
              desc: "Gerencie a pelada de terça, a de quinta e a do final de semana em um só lugar.",
              icon: Users,
              color: "text-neutral-900"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className={`w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">{feature.title}</h3>
              <p className="text-neutral-500 leading-relaxed text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps Section - Brutalist Style */}
      <section className="bg-neutral-900 text-white rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <SoccerBall className="w-96 h-96 rotate-12" />
        </div>
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-black uppercase leading-none tracking-tighter">
              Como <br />
              <span className="text-neutral-500 italic">Funciona</span>
            </h2>
            <div className="space-y-6">
              {[
                { step: "01", title: "Crie seu Perfil", desc: "Cadastre-se como organizador em menos de 1 minuto." },
                { step: "02", title: "Adicione a Galera", desc: "Importe ou cadastre seus jogadores com seus respectivos níveis." },
                { step: "03", title: "Agende a Pelada", desc: "Defina local, data, hora e o limite de jogadores." },
                { step: "04", title: "Sorteie e Jogue", desc: "Deixe o sistema equilibrar os times e aproveite o jogo." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <span className="text-2xl font-black text-neutral-700 group-hover:text-white transition-colors">{item.step}</span>
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-neutral-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="aspect-[4/5] bg-neutral-800 rounded-[2.5rem] border border-neutral-700 p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-1.5 bg-neutral-700 rounded-full"></div>
                <div className="w-24 h-1.5 bg-neutral-700 rounded-full"></div>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-16 bg-neutral-900 rounded-2xl border border-neutral-700 flex items-center px-4 gap-4">
                    <div className="w-8 h-8 rounded-full bg-neutral-800"></div>
                    <div className="flex-1 space-y-2">
                      <div className="w-20 h-2 bg-neutral-800 rounded-full"></div>
                      <div className="w-12 h-1.5 bg-neutral-800 rounded-full"></div>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3].map(j => <Star key={j} className="w-3 h-3 text-yellow-500 fill-current" />)}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 bg-white text-neutral-900 rounded-2xl font-black uppercase tracking-widest text-xs">
                Sortear Times Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black tracking-tight text-neutral-900 uppercase">Planos Simples</h2>
            <p className="text-neutral-500 max-w-2xl mx-auto">
              Escolha o plano que melhor se adapta à sua pelada. Comece grátis e evolua conforme sua comunidade cresce.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 space-y-8 flex flex-col">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-neutral-900">Várzea</h3>
                <p className="text-neutral-500 text-sm">Para quem está começando a organizar.</p>
              </div>
              <div className="text-4xl font-black text-neutral-900">Grátis</div>
              <ul className="space-y-4 flex-grow">
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Até 20 jogadores
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> 1 pelada por semana
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Sorteio básico
                </li>
              </ul>
              <Link to="/register" className="w-full py-3 border border-neutral-200 rounded-2xl font-bold text-center hover:bg-neutral-50 transition-colors">
                Começar Agora
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-neutral-900 p-8 rounded-[2.5rem] border border-neutral-800 space-y-8 flex flex-col relative overflow-hidden">
              <div className="absolute top-4 right-4 px-3 py-1 bg-white text-neutral-900 text-[10px] font-bold uppercase tracking-widest rounded-full">Popular</div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Profissional</h3>
                <p className="text-neutral-400 text-sm">Para organizadores sérios.</p>
              </div>
              <div className="text-4xl font-black text-white">R$ 29<span className="text-lg text-neutral-400 font-normal">/mês</span></div>
              <ul className="space-y-4 flex-grow">
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> Jogadores ilimitados
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> Peladas ilimitadas
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> Sorteio inteligente (IA)
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> Gestão financeira
                </li>
              </ul>
              <Link to="/register" className="w-full py-3 bg-white text-neutral-900 rounded-2xl font-bold text-center hover:bg-neutral-100 transition-colors">
                Assinar Pro
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-neutral-200 space-y-8 flex flex-col">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-neutral-900">Arena</h3>
                <p className="text-neutral-500 text-sm">Para centros esportivos e ligas.</p>
              </div>
              <div className="text-4xl font-black text-neutral-900">Sob consulta</div>
              <ul className="space-y-4 flex-grow">
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Múltiplos organizadores
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> API de integração
                </li>
                <li className="flex items-center gap-3 text-sm text-neutral-600">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Suporte prioritário
                </li>
              </ul>
              <button onClick={() => toast("Entre em contato conosco!")} className="w-full py-3 border border-neutral-200 rounded-2xl font-bold text-center hover:bg-neutral-50 transition-colors">
                Falar com Vendas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-8 py-12">
        <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter">
          Pronto para o <br />
          <span className="text-neutral-400 italic">Próximo Nível?</span>
        </h2>
        <p className="text-neutral-500 max-w-lg mx-auto">
          Junte-se a centenas de organizadores que transformaram suas peladas com o nosso sistema.
        </p>
        <div className="flex justify-center">
          <Link
            to="/register"
            className="px-12 py-5 bg-neutral-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-2xl shadow-neutral-300 flex items-center gap-3 group"
          >
            Começar Gratuitamente <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Technical Status - Kept for dev visibility but styled as a footer detail */}
      <footer className="pt-24 border-t border-neutral-100">
        <div className="grid md:grid-cols-2 gap-12 items-start opacity-50 hover:opacity-100 transition-opacity">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <SoccerBall className="w-6 h-6" />
              <span className="font-black uppercase tracking-widest text-sm">Sistema de Gestão de Futebol Amador</span>
            </div>
            <p className="text-xs text-neutral-400 max-w-xs">
              &copy; 2026 Pelada Manager. Desenvolvido para quem ama o jogo. 
              Todos os direitos reservados.
            </p>
          </div>
          
          <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400">System Diagnostics</h3>
              <div className="flex gap-2">
                <div className="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-600 rounded-full text-[8px] font-bold uppercase">API OK</div>
                <div className="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-600 rounded-full text-[8px] font-bold uppercase">WS OK</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-[8px] font-bold text-neutral-400 uppercase">Health Status</p>
                <div className="p-2 bg-white rounded-lg border border-neutral-100 text-[10px] font-mono truncate">
                  {healthStatus ? JSON.stringify(healthStatus) : "Checking..."}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[8px] font-bold text-neutral-400 uppercase">WS Echo</p>
                <div className="flex gap-1">
                  <input
                    type="text"
                    value={echoMessage}
                    onChange={(e) => setEchoMessage(e.target.value)}
                    className="flex-1 p-2 bg-white rounded-lg border border-neutral-100 text-[10px] focus:outline-none"
                    placeholder="Test..."
                  />
                  <button onClick={handleSendEcho} className="p-2 bg-neutral-900 text-white rounded-lg text-[10px]">Go</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
