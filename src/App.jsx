import { useState } from "react";

import hpLogo from "./assets/hp.png";
import dellLogo from "./assets/dell.png";
import positivoLogo from "./assets/positivo.png";
import asusLogo from "./assets/asus.png";
import genericoLogo from "./assets/xinglinggenerico.png";

export default function App() {
  const [secao, setSecao] = useState("");
  const [marca, setMarca] = useState("");
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [condicao, setCondicao] = useState("");
  const [produtos, setProdutos] = useState([]);

  function inserirProduto() {
    if (!secao || !marca || !nome || !preco || !condicao) return;

    const icones = {
      hp: hpLogo,
      dell: dellLogo,
      positivo: positivoLogo,
      asus: asusLogo,
      generico: genericoLogo
    };

    const novoProduto = {
      secao,
      marca,
      nome,
      preco,
      condicao,
      icone: icones[marca]
    };

    setProdutos([...produtos, novoProduto]);

    setNome("");
    setPreco("");
    setCondicao("");
    setSecao("");
    setMarca("");
  }

  const inputStyle = {
    width: "200px"
  };

  const buttonStyle = {
    backgroundColor: "lightgray",
    border: "1px solid black",
    padding: "5px",
    cursor: "default",
    width: "200px"
  };

  const secoes = ["Computadores", "Acessórios", "Impressoras", "Games", "Gadgets"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dados do Produto</h2>

      <div>
        <label>Seção:</label><br />
        <select value={secao} onChange={e => setSecao(e.target.value)} style={inputStyle}>
          <option value=""></option>
          <option>Computadores</option>
          <option>Acessórios</option>
          <option>Impressoras</option>
          <option>Games</option>
          <option>Gadgets</option>
        </select>

        <br /><br />

        <label>Marca:</label><br />
        <select value={marca} onChange={e => setMarca(e.target.value)} style={inputStyle}>
          <option value=""></option>
          <option value="hp">HP</option>
          <option value="dell">Dell</option>
          <option value="positivo">Positivo</option>
          <option value="asus">Asus</option>
          <option value="generico">Xing Ling Genérico</option>
        </select>

        <br /><br />

        <label>Nome:</label><br />
        <input value={nome} onChange={e => setNome(e.target.value)} style={inputStyle} />

        <br /><br />

        <label>Preço:</label><br />
        <input value={preco} onChange={e => setPreco(e.target.value)} style={inputStyle} />

        <br /><br />

        <label>Condição:</label><br />
        <input
          type="radio"
          value="Novo"
          checked={condicao === "Novo"}
          onChange={e => setCondicao(e.target.value)}
        /> Novo

        <input
          type="radio"
          value="Usado"
          checked={condicao === "Usado"}
          onChange={e => setCondicao(e.target.value)}
          style={{ marginLeft: "10px" }}
        /> Usado

        <br /><br />

        <button onClick={inserirProduto} style={buttonStyle}>
          Inserir Produto
        </button>
      </div>

      <hr />

      <h2>Produtos Cadastrados</h2>

      {secoes
        .filter(sec => produtos.some(p => p.secao === sec))
        .map(sec => (
          <div key={sec} style={{ marginBottom: "20px" }}>
            <h3>{sec}</h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {produtos
                .filter(p => p.secao === sec)
                .map((p, i) => (
                  <div
                    key={i}
                    style={{
                      border: "1px solid black",
                      padding: "10px",
                      width: "200px",
                      textAlign: "center"
                    }}
                  >
                    <img
                      src={p.icone}
                      width="80"
                      height="80"
                      style={{ borderRadius: "50%" }}
                      alt={p.nome}
                    />
                    <h4>{p.nome}</h4>
                    <p>R$ {p.preco}</p>
                    <p>{p.condicao}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
    </div>
  );
}