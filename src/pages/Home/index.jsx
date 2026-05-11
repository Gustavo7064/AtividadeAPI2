import { Link } from 'react-router-dom'
import './style.css'

function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Disney Universe</h1>
          <p>Explore o mundo mágico dos personagens Disney</p>
          <Link to="/disney" className="btn-primary">
            Descobrir Personagens
          </Link>
        </div>
      </section>

      <section className="curiosidades">
        <h2>Curiosidades sobre a Disney</h2>
        <div className="curiosidades-grid">
          <div className="curiosidade-card">
            <h3>Fundação Histórica</h3>
            <p>A Disney foi fundada em 1923 por Walt Disney e Roy Disney, começando com a produção de curtas de animação.</p>
          </div>
          <div className="curiosidade-card">
            <h3>Mickey Mouse</h3>
            <p>Mickey Mouse é o personagem mais icônico da Disney, criado em 1928 e conhecido mundialmente como símbolo da marca.</p>
          </div>
          <div className="curiosidade-card">
            <h3>Inovação Tecnológica</h3>
            <p>A Disney foi pioneira em muitas tecnologias de animação, incluindo o primeiro filme de animação em longa-metragem.</p>
          </div>
          <div className="curiosidade-card">
            <h3>Parques Temáticos</h3>
            <p>Os parques Disney atraem milhões de visitantes anualmente, oferecendo experiências imersivas e memoráveis.</p>
          </div>
          <div className="curiosidade-card">
            <h3>Filmes Clássicos</h3>
            <p>Clássicos como Cinderela, Branca de Neve e A Bela e a Fera marcaram gerações e continuam relevantes.</p>
          </div>
          <div className="curiosidade-card">
            <h3>Impacto Global</h3>
            <p>A Disney é uma das maiores produtoras de entretenimento do mundo, influenciando cultura e imaginação global.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Conheça Nossos Personagens</h2>
        <p>Descubra informações detalhadas sobre seus personagens Disney favoritos</p>
        <Link to="/disney" className="btn-secondary">
          Ver Personagens
        </Link>
      </section>
    </div>
  )
}

export default Home
