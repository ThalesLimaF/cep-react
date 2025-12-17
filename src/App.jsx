import { useState } from "react";

function App() {
  const [cep, setCep] = useState("");
  const [street, setStreet] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const buscarCep = async () => {
    const cepLimpo = cep.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      setError(true);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const response = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );
      const dados = await response.json();

      if (dados.erro) {
        setError(true);
        return;
      }

      setStreet(dados.logradouro);
      setNeighborhood(dados.bairro);
      setCity(dados.localidade);
      setState(dados.uf);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form>
        <h2>Cadastro de Endereço</h2>

        <input
          type="text"
          placeholder="CEP"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          onBlur={buscarCep}
        />

        {loading && <p>Carregando...</p>}
        {error && <p id="cepError">CEP inválido</p>}

        <input type="text" placeholder="Rua" value={street} readOnly />
        <input type="text" placeholder="Bairro" value={neighborhood} readOnly />
        <input type="text" placeholder="Cidade" value={city} readOnly />
        <input type="text" placeholder="Estado" value={state} readOnly />
      </form>
    </main>
  );
}

export default App;
