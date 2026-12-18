import { ArrowUpRight } from "lucide-react";
import aboutGun from "../assets/glock-balas-g25.webp";
export default function About() {
  return <section className="about section--dark" id="empresa"><div className="about__media"><img src={aboutGun} alt="Fotografia ilustrativa de equipamento" loading="lazy"/><div className="about__media-overlay"/><span className="about__media-label">Casa do Atirador</span></div><div className="about__content"><span className="eyebrow">04 — Quem somos</span><h2>Tradição e atendimento que fazem a diferença.</h2><p>Uma presença em Guarapari dedicada a produtos, acessórios e serviços ligados ao tiro esportivo, com atendimento e orientação documental.</p><p>Conheça a loja, acompanhe as novidades e converse com a equipe.</p><a href="https://www.instagram.com/casadoatiradorguarapari/" target="_blank" rel="noopener noreferrer" className="button button--primary">Siga nosso Instagram <ArrowUpRight size={17}/></a></div></section>;
}
