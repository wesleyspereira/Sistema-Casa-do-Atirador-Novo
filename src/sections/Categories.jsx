import CategoryCard from "../components/CategoryCard";
import pistolasImage from "../assets/pistolas.jpg";
import revolverImage from "../assets/revolver-categoria.webp";
import riflesImage from "../assets/rifles-carabinas.jpg";
import esportivasImage from "../assets/esportivas.jpg";
import "../styles/sections.css";

export const categories = [
  { number: "01", title: "Pistolas", subtitle: "Linha de armas curtas", image: pistolasImage },
  { number: "02", title: "Revólveres", subtitle: "Modelos clássicos", image: revolverImage },
  { number: "03", title: "Rifles e carabinas", subtitle: "Linha de armas longas", image: riflesImage },
  { number: "04", title: "Esportivas", subtitle: "Esporte e acessórios", image: esportivasImage },
];
export default function Categories({ onSelect }) {
  return <section className="section categories-section" id="categorias" aria-labelledby="categories-title"><div className="container"><div className="section-heading"><div><span className="eyebrow">01 — Explore a Casa do Atirador</span><h2 id="categories-title">Encontre sua <em>categoria.</em></h2></div><p>Linhas e equipamentos organizados para uma navegação simples. Escolha uma categoria e explore nossa vitrine.</p></div><div className="categories-grid">{categories.map(category => <CategoryCard key={category.number} {...category} onClick={() => onSelect(category.title)} />)}</div><div className="category-bottomnote"><span>CONHEÇA AS PRINCIPAIS LINHAS</span><span>04 categorias</span></div></div></section>;
}
