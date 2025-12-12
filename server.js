import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/api/search", async (req, res) => {
  const q = req.query.q;
  if (!q) return res.json([]);
  try {
    const meli = await axios.get(
      `https://api.mercadolibre.com/sites/MLB/search?q=${encodeURIComponent(q)}`
    );
    const results = meli.data.results.map((item) => ({
      title: item.title,
      price: item.price,
      link: item.permalink,
      thumbnail: item.thumbnail
    }));
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar produtos." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Servidor rodando na porta " + port));