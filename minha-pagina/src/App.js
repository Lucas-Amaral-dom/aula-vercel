import React from 'react';
import './App.css';

function App() {
  return (
    <div className="portfolio-container">
      {/* Navegação Superior */}
      <header className="header">
        <div className="logo">Lucas Amaral</div>
        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        {/* Seção Principal / Apresentação */}
        <section id="sobre" className="hero-section">
          <h1>Olá, eu sou <span>Lucas Amaral</span></h1>
          <h2>Desenvolvedor & Estudante do SENAI - Criciúma</h2>
          <p>
            Apaixonado por tecnologia e em constante aprendizado na melhor
            instituição de ensino da América Latina. Focado em construir soluções
            modernas e eficientes.
          </p>
          <a href="#contato" className="btn-primary">Fale Comigo</a>
        </section>

        {/* Seção de Projetos */}
        <section id="projetos" className="projects-section">
          <h2>Meus Projetos</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Projeto 1</h3>
              <p>Descrição breve do seu primeiro projeto. Aqui você pode listar as tecnologias que utilizou, como HTML, CSS e JavaScript.</p>
            </div>
            <div className="project-card">
              <h3>Projeto 2</h3>
              <p>Descrição do segundo projeto. Explique o problema que ele resolve e como você o desenvolveu no seu curso.</p>
            </div>
            <div className="project-card">
              <h3>Projeto 3</h3>
              <p>Mais um espaço para mostrar seu trabalho. Pode ser um projeto de interface ou alguma lógica complexa que você resolveu.</p>
            </div>
          </div>
        </section>

        {/* Seção de Contato */}
        <section id="contato" className="contact-section">
          <h2>Contato</h2>
          <p>Interessado em trabalhar juntos ou trocar ideias sobre programação?</p>
          <a href="mailto:seu-email@exemplo.com" className="btn-secondary">Enviar E-mail</a>
        </section>
      </main>

      {/* Rodapé */}
      <footer>
        <p>&copy; 2026 Lucas Amaral. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;