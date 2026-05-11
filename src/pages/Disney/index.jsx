import { useState } from 'react';
import './style.css';

const disneyList = [
  { id: 4703, nome: 'Mickey Mouse' },
  { id: 1947, nome: 'Donald Duck' },
  { id: 4704, nome: 'Minnie Mouse' },
  { id: 309, nome: 'Ariel' },
  { id: 6448, nome: 'Stitch' },
  { id: 156, nome: 'Aladdin' },
  { id: 6160, nome: 'Simba' },
  { id: 2183, nome: 'Fa Mulan' },
];

function Disney() {
  const [disneyGlobal, setDisneyGlobal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busca, setBusca] = useState('');

  const getDisneyData = (idDisney) => {
    setLoading(true);
    const uri = `https://api.disneyapi.dev/character/${idDisney}`;

    fetch(uri)
      .then((res) => res.json())
      .then((json) => {
        const disneyFetch = {
          nome: json.data.name,
          filmes:
            json.data.films.length > 0
              ? json.data.films.slice(0, 5).join(', ')
              : 'Nenhum filme',
          series:
            json.data.tvShows.length > 0
              ? json.data.tvShows.slice(0, 5).join(', ')
              : 'Nenhuma série',
          imagem: json.data.imageUrl,
        };
        setDisneyGlobal(disneyFetch);
        setLoading(false);
        console.log(disneyFetch);
      })
      .catch(() => {
        alert('Não foi possível acessar os dados do personagem');
        setLoading(false);
      });
  };

  const getRandomCharacter = () => {
    const randomIndex = Math.floor(Math.random() * disneyList.length);
    getDisneyData(disneyList[randomIndex].id);
  };

  const handleBusca = (e) => {
    setBusca(e.target.value);
  };

  const personagensExibidos = disneyList.filter((item) =>
    item.nome.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <div className="container">
      <div className="header">
        <h1>Personagens Disney</h1>
        <p>Explore o universo mágico dos personagens Disney</p>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Buscar personagem..."
          value={busca}
          onChange={handleBusca}
          className="search-input"
        />
        <button onClick={getRandomCharacter} className="btn-random">
          Personagem Aleatório
        </button>
      </div>

      {loading && (
        <div className="loading">
          <p>Carregando informações...</p>
        </div>
      )}

      {disneyGlobal && !loading && (
        <div className="disney-info">
          <div className="disney-image-wrap">
            {disneyGlobal.imagem ? (
              <img
                src={disneyGlobal.imagem}
                alt={disneyGlobal.nome}
                className="disney-img"
              />
            ) : (
              <div className="no-image">{disneyGlobal.nome[0]}</div>
            )}
          </div>
          <div className="disney-details">
            <h2>{disneyGlobal.nome}</h2>
            <div className="detail-section">
              <h4>Filmes</h4>
              <p>{disneyGlobal.filmes}</p>
            </div>
            <div className="detail-section">
              <h4>Séries de TV</h4>
              <p>{disneyGlobal.series}</p>
            </div>
          </div>
        </div>
      )}

      <div className="cards-section">
        <h3>Selecione um Personagem</h3>
        <div className="card-grid">
          {personagensExibidos.length > 0 ? (
            personagensExibidos.map((item) => (
              <div className="card" key={item.id}>
                <p className="card-title">{item.nome}</p>
                <button
                  onClick={() => getDisneyData(item.id)}
                  className="btn-saiba-mais"
                >
                  Saiba mais
                </button>
              </div>
            ))
          ) : (
            <p className="no-results">Nenhum personagem encontrado</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Disney;
