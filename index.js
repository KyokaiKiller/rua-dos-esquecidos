const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

const API_KEY = process.env.HUGGINGFACE_API_KEY;

app.post('/perguntar', async (req, res) => {
  try {
    const { modelo, texto } = req.body;
    
    const resposta = await axios.post(
      `https://api-inference.huggingface.co/models/${modelo}`,
      { inputs: texto },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    );

    res.json(resposta.data);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao chamar a IA', detalhe: erro.message });
  }
});

app.get('/', (req, res) => {
  res.send('Servidor funcionando! 🚀');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor rodando na porta ' + PORT));
