import { useState, useEffect } from "react";
import Header from "./components/Header";

const Test = () => {
  const nome = "Emerson";
  const h1ClassName = "text-3xl font-bold underline";

  const carro = { marca: "Uno" };

  const definirTexto = (texto: string) => {
    return texto;
  };

  const estilo = {
    color: "red",
    fontSize: "20px",
  };

  const estiloBotao = {
    width: "100px",
  };

  const alertMessage = () => alert("Isso é um alerta!");

  const nomesDePessoas: string[] = ["Emerson", "João", "Maria"];

  const [nomeAMudar, setNome] = useState("Emerson");

  /* Executa uma vez com [] */
  /* Quando o componente montou */
  useEffect(() => {
    console.log("Executou");
  }, []);

  /* Executa quando o nomeAMudar muda */
  useEffect(() => {
    console.log("nome mudou");
  }, [nomeAMudar]);

  return (
    <>
      <Header name="Emerson">Esse é filho do header</Header>
      <button
        style={estiloBotao}
        onClick={() => {
          if (nomeAMudar === "Emerson") {
            setNome("Marta");
            return;
          }
          setNome("Emerson");
        }}
      >
        Mude o nome
      </button>
      <p>Mudando o nome {nomeAMudar}</p>
      <h1 className={h1ClassName}>This is a test component</h1>
      <p>
        O nome é {nome} {"Leite"}
      </p>
      <p>{carro.marca}</p>
      <p style={estilo}>{definirTexto("Olá, mundo!")}</p>
      <div>
        {nomesDePessoas.map((nome, id) => {
          return <p key={id}>{nome}</p>;
        })}
      </div>
      <button style={estiloBotao} onClick={alertMessage}>
        clique aqui
      </button>
    </>
  );
};

export default Test;
