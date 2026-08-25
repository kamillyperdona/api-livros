const express = require("express");

const router = express.Router();

let livros = [
    {
        id: 1,
        titulo: "Harry Potter e a Pedra Filosofal",
        autor: "J.K. Rowling",
        ano: 1997
    },
    {
        id: 2,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        ano: 1943
    },
    {
        id: 3,
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        ano: 1899
    }
];


// GET /livros
// Lista todos os livros
router.get("/", (req, res) => {
    res.status(200).json(livros);
});


// GET /livros/:id
// Busca um livro pelo ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(livro => livro.id === id);

    if (!livro) {
        return res.status(404).json({
            sucesso: false,
            mensagem: "Livro não encontrado."
        });
    }

    res.status(200).json(livro);
});


// POST /livros
// Cria um novo livro
router.post("/", (req, res) => {
    const { titulo, autor, ano } = req.body;

    if (!titulo || !autor || !ano) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "Título, autor e ano são obrigatórios."
        });
    }

    const novoLivro = {
        id: livros.length > 0 ? livros[livros.length - 1].id + 1 : 1,
        titulo,
        autor,
        ano
    };

    livros.push(novoLivro);

    res.status(201).json({
        sucesso: true,
        mensagem: "Livro criado com sucesso.",
        livro: novoLivro
    });
});


// PUT /livros/:id
// Atualiza um livro existente
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const livro = livros.find(livro => livro.id === id);

    if (!livro) {
        return res.status(404).json({
            sucesso: false,
            mensagem: "Livro não encontrado."
        });
    }

    const { titulo, autor, ano } = req.body;

    if (!titulo || !autor || !ano) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "Título, autor e ano são obrigatórios."
        });
    }

    livro.titulo = titulo;
    livro.autor = autor;
    livro.ano = ano;

    res.status(200).json({
        sucesso: true,
        mensagem: "Livro atualizado com sucesso.",
        livro
    });
});


// DELETE /livros/:id
// Remove um livro
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = livros.findIndex(livro => livro.id === id);

    if (indice === -1) {
        return res.status(404).json({
            sucesso: false,
            mensagem: "Livro não encontrado."
        });
    }

    const livroRemovido = livros.splice(indice, 1)[0];

    res.status(200).json({
        sucesso: true,
        mensagem: "Livro removido com sucesso.",
        livro: livroRemovido
    });
});


module.exports = router;
