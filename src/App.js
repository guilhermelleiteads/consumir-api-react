import { useEffect, useState } from "react";

export default function App() {
  const [apiData, setApiData] = useState(null);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const resposta = await fetch(
          "https://projeto-api-express.onrender.com"
        );

        const dados = await resposta.json();
        setApiData(dados);
      } catch (erro) {
        console.error("Erro ao buscar API:", erro);
      }
    };

    carregarDados();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Consumindo API Express</h1>

      {apiData ? (
        <>
          <p>
            <strong>Data:</strong> {apiData.date}
          </p>

          <p>
            <strong>Status:</strong> {apiData.status}
          </p>
        </>
      ) : (
        <p>Carregando...</p>
      )}
    </div>
  );
}