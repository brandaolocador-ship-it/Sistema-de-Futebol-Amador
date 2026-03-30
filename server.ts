import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Socket.IO Echo Test
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);
    
    socket.on("echo", (message) => {
      console.log("Echoing message:", message);
      socket.emit("echo", message);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  // In-memory database for players
  let players: any[] = [
    { id: "1", name: "Gabriel Jesus", level: 4.5, active: true, organizerId: "1", createdAt: new Date() },
    { id: "2", name: "Vinícius Jr", level: 5.0, active: true, organizerId: "1", createdAt: new Date() },
  ];

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Backend is running!" });
  });

  // In-memory database for peladas
  let peladas: any[] = [];
  let peladaJogadores: any[] = [];

  // Players CRUD
  app.get("/api/players", (req, res) => {
    res.json(players.filter(p => p.active));
  });

  // Peladas CRUD
  app.get("/api/peladas", (req, res) => {
    res.json(peladas);
  });

  app.post("/api/peladas", express.json(), (req, res) => {
    const newPelada = {
      id: Math.random().toString(36).substr(2, 9),
      ...req.body,
      status: "agendada",
      createdAt: new Date(),
    };
    peladas.push(newPelada);
    res.status(201).json(newPelada);
  });

  app.get("/api/peladas/:id", (req, res) => {
    const pelada = peladas.find(p => p.id === req.params.id);
    if (!pelada) return res.status(404).json({ message: "Pelada not found" });
    
    const inscritos = peladaJogadores
      .filter(pj => pj.peladaId === req.params.id)
      .map(pj => {
        const player = players.find(p => p.id === pj.jogadorId);
        return { ...pj, player };
      })
      .sort((a, b) => a.ordemChegada - b.ordemChegada);

    res.json({ ...pelada, jogadores: inscritos });
  });

  app.put("/api/peladas/:id", express.json(), (req, res) => {
    const index = peladas.findIndex(p => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: "Pelada not found" });
    peladas[index] = { ...peladas[index], ...req.body };
    res.json(peladas[index]);
  });

  // Pelada Jogadores
  app.post("/api/peladas/:id/jogadores", express.json(), (req, res) => {
    const { jogadorId } = req.body;
    const peladaId = req.params.id;
    
    const exists = peladaJogadores.find(pj => pj.peladaId === peladaId && pj.jogadorId === jogadorId);
    if (exists) return res.status(400).json({ message: "Jogador já inscrito" });

    const currentCount = peladaJogadores.filter(pj => pj.peladaId === peladaId).length;
    
    const newInscrito = {
      peladaId,
      jogadorId,
      ordemChegada: currentCount + 1,
      presencaConfirmada: false,
      pagamentoConfirmado: false,
    };
    peladaJogadores.push(newInscrito);
    res.status(201).json(newInscrito);
  });

  app.delete("/api/peladas/:id/jogadores/:jogadorId", (req, res) => {
    const { id, jogadorId } = req.params;
    peladaJogadores = peladaJogadores.filter(pj => !(pj.peladaId === id && pj.jogadorId === jogadorId));
    res.json({ message: "Jogador removido" });
  });

  app.put("/api/peladas/:id/jogadores/confirmar-presenca", express.json(), (req, res) => {
    const { jogadorId, presencaConfirmada } = req.body;
    const pj = peladaJogadores.find(pj => pj.peladaId === req.params.id && pj.jogadorId === jogadorId);
    if (pj) {
      pj.presencaConfirmada = presencaConfirmada;
      res.json(pj);
    } else {
      res.status(404).json({ message: "Inscrição não encontrada" });
    }
  });

  app.put("/api/peladas/:id/jogadores/reordenar", express.json(), (req, res) => {
    const { newOrder } = req.body; // Array of { jogadorId, ordemChegada }
    newOrder.forEach((item: any) => {
      const pj = peladaJogadores.find(pj => pj.peladaId === req.params.id && pj.jogadorId === item.jogadorId);
      if (pj) pj.ordemChegada = item.ordemChegada;
    });
    res.json({ message: "Ordem atualizada" });
  });

  app.post("/api/players", express.json(), (req, res) => {
    const { name, level, organizerId } = req.body;
    const newPlayer = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      level: parseFloat(level),
      active: true,
      organizerId: organizerId || "1",
      createdAt: new Date(),
    };
    players.push(newPlayer);
    res.status(201).json(newPlayer);
  });

  app.put("/api/players/:id", express.json(), (req, res) => {
    const { id } = req.params;
    const { name, level, active } = req.body;
    const index = players.findIndex(p => p.id === id);
    if (index !== -1) {
      players[index] = { 
        ...players[index], 
        name: name !== undefined ? name : players[index].name,
        level: level !== undefined ? parseFloat(level) : players[index].level,
        active: active !== undefined ? active : players[index].active
      };
      res.json(players[index]);
    } else {
      res.status(404).json({ message: "Player not found" });
    }
  });

  app.delete("/api/players/:id", (req, res) => {
    const { id } = req.params;
    const index = players.findIndex(p => p.id === id);
    if (index !== -1) {
      players[index].active = false; // Soft delete
      res.json({ message: "Player deactivated" });
    } else {
      res.status(404).json({ message: "Player not found" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
