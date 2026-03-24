const express = require("express");
const app = express();
const mysql = require ('./mysql');

app.get("/ver", async (req, res) =>{
    const result = await mysql.execute("SELECT * FROM central");
        return res.status(201).json(result);
});

app.post("/postar", async (req, res) =>{
    const post = await mysql.execute("insert into central (nome_pista, nome_equipe, total_voltas, melhor_volta, tempo_ultima_volta, velocidade_mmedia, posicao) values('Interlagos', 'Ferrari', 71, '00:01:10', '00:01:12', 215.5, 1)");
        return res.status(201).json(post);
});

module.exports = app;