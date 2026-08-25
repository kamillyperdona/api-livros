const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        sucesso: true,
        mensagem: "API de Livros funcionando corretamente!"
    });
});

const livrosRoutes = require("./routes/livros");

app.use("/livros", livrosRoutes);

module.exports = app;
