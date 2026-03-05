import { Link } from "react-router-dom";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import Doutor from "../../assets/Doutor.png";
import "./home.scss";

export default function Home() {
  return (
    <>
      <Header />

      <main className="home">

      
        <section className="hero">
          <div className="hero__content">
            <span className="badge">Saúde para todos</span>

            <h1>Saúde e cuidado sem barreiras</h1>

            <p>
              Um projeto dedicado a oferecer atendimento médico e odontológico
              gratuito para pessoas que mais precisam na nossa comunidade.
            </p>

            <div className="hero__buttons">
              <Link to="/sejaVoluntario" className="btn-primary">
                Seja Voluntário
              </Link>

              <a href="#impacto" className="btn-outline">
                Como Ajudar
              </a>
            </div>
          </div>

          <div className="hero__image">
            <img src={Doutor} alt="Médico sorrindo" />
          </div>
        </section>


        <section className="mission">
          <div className="mission__container">
            <h2>Nossa Missão</h2>

            <p className="mission__subtitle">
              Transformar vidas através do acesso universal à saúde de qualidade
            </p>

            <div className="mission__cards">
              <div className="card">
                <h3>Acesso Equitativo</h3>
                <p>
                  Garantir que todos tenham acesso a cuidados de saúde de
                  qualidade, independentemente de sua situação financeira.
                </p>
              </div>

              <div className="card">
                <h3>Comunidade Forte</h3>
                <p>
                  Construir uma rede sólida de profissionais voluntários
                  dedicados a servir com compaixão.
                </p>
              </div>

              <div className="card">
                <h3>Bem-estar Total</h3>
                <p>
                  Oferecer atendimento integral em medicina geral e odontologia,
                  promovendo saúde completa.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section id="impacto" className="impact">
          <div className="impact__container">
            <h2>Nosso Impacto</h2>

            <p className="impact__subtitle">
              Transformando a saúde da nossa comunidade, um paciente de cada vez.
            </p>

            <div className="impact__grid">
              <div className="stat">
                <h3>2.500+</h3>
                <span>Pessoas Atendidas</span>
              </div>

              <div className="stat">
                <h3>150+</h3>
                <span>Profissionais Voluntários</span>
              </div>

              <div className="stat">
                <h3>98%</h3>
                <span>Satisfação dos Pacientes</span>
              </div>

              <div className="stat">
                <h3>5+</h3>
                <span>Anos de Dedicação</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}