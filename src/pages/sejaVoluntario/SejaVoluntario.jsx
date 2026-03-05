import { useState } from "react";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import "./sejaVoluntario.scss";

export default function SejaVoluntario() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();

    alert("Inscrição enviada! Em breve entraremos em contato.");
    setForm({ nome: "", email: "", telefone: "", mensagem: "" });
  }

  return (
    <>
      <Header />

      <main className="voluntario">
        
        <section className="voluntario__top">
          <h1>Seja Voluntário</h1>
          <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>

          <div className="voluntario__cards">
            <div className="infoCard">
              <h3>Impacto Direto</h3>
              <p>Sua dedicação salva vidas e transforma comunidades</p>
            </div>

            <div className="infoCard">
              <h3>Crescimento Pessoal</h3>
              <p>Desenvolva habilidades e cresça profissionalmente</p>
            </div>

            <div className="infoCard">
              <h3>Comunidade</h3>
              <p>Faça parte de uma rede de profissionais comprometidos</p>
            </div>
          </div>
        </section>

      
        <section className="voluntario__formArea">
          <div className="formCard">
            <h2>Inscrição para Voluntários</h2>

            <form onSubmit={onSubmit}>
              <h4>Dados Pessoais</h4>

              <div className="row">
                <div className="field">
                  <label htmlFor="nome">Seu Nome *</label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    placeholder="Seu Nome *"
                    value={form.nome}
                    onChange={onChange}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Seu Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Seu Email *"
                    value={form.email}
                    onChange={onChange}
                    required
                  />
                </div>
              </div>

              <div className="row row--single">
                <div className="field">
                  <label htmlFor="telefone">Seu Telefone *</label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    placeholder="Seu Telefone *"
                    value={form.telefone}
                    onChange={onChange}
                    required
                  />
                </div>
              </div>

              <h4>Mensagem Adicional</h4>

              <div className="field">
                <label htmlFor="mensagem">
                  Conte-nos porque você quer ser voluntário...
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  placeholder="Conte-nos porque você quer ser voluntário..."
                  value={form.mensagem}
                  onChange={onChange}
                  rows={6}
                />
              </div>

              <p className="hint">Entraremos em contato para mais informações</p>

              <button className="btn-submit" type="submit">
                Enviar Inscrição
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}