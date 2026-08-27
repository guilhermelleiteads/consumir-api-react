// 1. Importa as ferramentas (Hooks) do React que ajudam a controlar o estado e o ciclo de vida
import { useEffect, useState } from "react";

// 2. Cria a função principal do seu componente, chamada "App"
export default function App() {
  // 3. Cria uma caixinha de memória (estado) chamada "apiData" para guardar os dados da API.
  // Ela começa valendo "null" (vazia) porque a API ainda não foi chamada.
  const [apiData, setApiData] = useState(null);

  // 4. O useEffect avisa o React: "Assim que essa tela carregar, execute o código aqui de dentro"
  useEffect(() => {
    
    // 5. Cria uma função especial (async) que consegue esperar por respostas da internet
    const carregarDados = async () => {
      try {
        // 6. O "fetch" vai até o site da API e o "await" faz o código esperar a resposta chegar
        const resposta = await fetch(
          "https://projeto-api-express.onrender.com"
        );

        // 7. Transforma a resposta do site em um formato de texto que o JavaScript entende (JSON)
        const dados = await resposta.json();
        
        // 8. Guarda esses dados dentro da caixinha "apiData" que criamos lá em cima
        setApiData(dados);
        
      } catch (erro) {
        // 9. Se a internet cair ou o site der erro, essa parte captura o problema e avisa no console
        console.error("Erro ao buscar API:", erro);
      }
    };

    // 10. Executa a função que acabamos de criar para buscar os dados
    carregarDados();
    
  // 11. O "[]" vazio no final diz: "Só rode esse useEffect UMA vez", quando a tela abrir
  }, []);

  // 12. Aqui começa a parte visual que o usuário vai ver na tela (HTML/JSX)
  return (
    <div style={{ padding: "20px" }}>
      <h1>Consumindo API Express</h1>

      {/* 13. Pergunta: "Já temos dados na caixinha apiData?" */}
      {apiData ? (
        // 14. SE SIM (Temos dados): Mostra a Data e o Status que vieram da API
        <>
          <p>
            <strong>Data:</strong> {apiData.date}
          </p>

          <p>
            <strong>Status:</strong> {apiData.status}
          </p>
        </>
      ) : (
        // 15. SE NÃO (Ainda está vazio): Mostra a mensagem "Carregando..." na tela
        <p>Carregando...</p>
      )}
    </div>
  );
}
