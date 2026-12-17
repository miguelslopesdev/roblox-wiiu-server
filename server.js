const express = require("express");
const app = express();
app.use(express.json());

const players = new Map();

app.post("/sync", (req, res) => {
  const { name, map, x, y, z, rot, colors } = req.body || {};
  const now = Date.now();
  if (name) {
    players.set(name, { name, map: map || 0, x: x || 0, y: y || 5, z: z || 0, rot: rot || 0, colors: colors || [], ts: now });
  }
  for (const [k, v] of players.entries()) {
    if (now - v.ts > 6000) players.delete(k);
  }
  const others = [];
  for (const [k, v] of players.entries()) {
    if (k !== name && v.map === (map || 0)) others.push(v);
  }
  res.json({ players: others });
});

app.get("/", (req, res) => res.send("Roblox Wii U Server Online!"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
