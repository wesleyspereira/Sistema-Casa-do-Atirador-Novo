import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import pistolasImage from "../assets/featured/destaque-pistolas.webp";
import revolverImage from "../assets/featured/destaque-revolver.webp";
import riflesImage from "../assets/featured/destaque-rifles.webp";
import esportivasImage from "../assets/featured/destaque-esportivas.webp";
import glockImage from "../assets/glock G25.jpg";
import sportingImage from "../assets/glock-balas-g25.webp";

// Fotos ilustrativas fornecidas no projeto, sem preços ou disponibilidade afirmados.
const products = [
  { name: "Seleção de pistolas", category: "Pistolas", image: pistolasImage, tag: "Seleção", description: "Explore as linhas da categoria." },
  { name: "Seleção de revólveres", category: "Revólveres", image: revolverImage, tag: "Seleção", description: "Conheça nossa vitrine." },
  { name: "Rifles e carabinas", category: "Rifles e carabinas", image: riflesImage, tag: "Seleção", description: "Confira a categoria." },
  { name: "Linha esportiva", category: "Esportivas", image: esportivasImage, tag: "Seleção", description: "Equipamentos para a prática esportiva." },
  { name: "Pistolas compactas", category: "Pistolas", image: glockImage, tag: "No catálogo", description: "Veja nossas linhas ilustrativas." },
  { name: "Acessórios esportivos", category: "Esportivas", image: sportingImage, tag: "Vitrine", description: "Itens e acessórios apresentados pela loja." },
];
const filters = ["Todas", "Pistolas", "Revólveres", "Rifles e carabinas", "Esportivas"];
export default function Featured({ selected, onSelect }) {
  const scroller = useRef(null);
  const shown = products.filter(p => selected === "Todas" || p.category === selected);
  useEffect(() => { scroller.current?.scrollTo({ left: 0, behavior: "smooth" }); }, [selected]);
  function slide(direction) { scroller.current?.scrollBy({ left: direction * 315, behavior: "smooth" }); }
  return <section className="section featured-section" id="destaques" aria-labelledby="featured-title"><div className="container"><div className="section-heading section-heading--featured"><div><span className="eyebrow">02 — Nossa vitrine</span><h2 id="featured-title">Destaques da <em>loja.</em></h2></div><div className="featured-heading-actions"><p>Uma seleção das principais linhas apresentadas pela Casa do Atirador.</p><div className="featured-controls" aria-label="Navegar entre destaques"><button type="button" onClick={() => slide(-1)} aria-label="Ver destaques anteriores"><ArrowLeft size={19}/></button><button type="button" onClick={() => slide(1)} aria-label="Ver próximos destaques"><ArrowRight size={19}/></button></div></div></div><div className="featured-filters" aria-label="Filtrar por categoria">{filters.map(filter => <button key={filter} type="button" onClick={() => onSelect(filter)} className={selected === filter ? "is-active" : ""} aria-pressed={selected === filter}>{filter}</button>)}</div><div ref={scroller} className="featured-grid" aria-label="Produtos e linhas em destaque">{shown.map(product => <ProductCard key={product.name} {...product} onClick={() => onSelect(product.category)}/>)}</div><div className="featured-footer"><span>VITRINE ILUSTRATIVA · SEM VENDA ONLINE</span><span>Consulte informações e requisitos diretamente com a loja.</span></div></div></section>;
}
