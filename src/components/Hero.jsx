import { ArrowDownRight, ArrowRight, MoveUpRight } from "lucide-react";
import "../styles/hero.css";
import heroCover from "../assets/capa-hero-estatica.webp";

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero__layout">
        <div className="hero__text">
          <span className="hero__eyebrow"><span className="hero__red-line" /> A tradição encontra a precisão</span>
          <h1 id="hero-title">Casa do <span>Atirador</span></h1>
          <p>Um universo de equipamentos, acessórios e atendimento especializado. Conheça a Casa do Atirador em Guarapari.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#categorias">Conheça nossas linhas <MoveUpRight size={17}/></a>
            <a className="button button--ghost" href="#empresa">Nossa história <ArrowRight size={16}/></a>
          </div>
          <div className="hero__micro"><span>01 / 04</span><span>Especialistas em atendimento e orientação</span></div>
        </div>
        <div className="hero__visual" aria-label="Equipamentos e acessórios de tiro esportivo">
          <img className="hero__cover-image" src={heroCover} alt="Equipamentos de tiro esportivo em composição fotográfica sobre fundo escuro" loading="eager" fetchPriority="high" />
        </div>
      </div>
      <a className="hero__down" href="#beneficios" aria-label="Conheça nossos diferenciais"><ArrowDownRight size={17}/> Descubra mais</a>
    </section>
  );
}
