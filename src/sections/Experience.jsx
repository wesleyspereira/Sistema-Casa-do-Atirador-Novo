import { ArrowUpRight } from "lucide-react";
import heroBackground from "../assets/fundo.png";
export default function Experience() {
  return <section className="experience"><img src={heroBackground} alt="" className="experience__background" loading="lazy"/><div className="experience__overlay"/><div className="container experience__content"><span className="eyebrow">Nossa essência</span><h2>Mais que uma loja.<span>Uma história de confiança.</span></h2><p>Tradição, atenção aos detalhes e atendimento para quem busca informação especializada e soluções ligadas ao tiro esportivo.</p><a href="#empresa" className="experience__link">Conheça a Casa do Atirador <ArrowUpRight size={17}/></a></div></section>;
}
