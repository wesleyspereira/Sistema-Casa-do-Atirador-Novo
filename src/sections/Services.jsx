import ServiceCard from "../components/ServiceCard";
const services = [
  { number: "01", title: "Assessoria documental", text: "Orientações sobre documentação e procedimentos legais aplicáveis." },
  { number: "02", title: "CR e transferências", text: "Informações sobre processos de concessão e transferência conforme normas vigentes." },
  { number: "03", title: "Treinamento e atendimento", text: "Informações sobre as atividades e os serviços oferecidos pela equipe." },
];
export default function Services() {
  return <section className="section section--cream" id="servicos"><div className="container"><div className="section-heading"><div><span className="eyebrow eyebrow--dark">03 — Suporte especializado</span><h2>Nossos <em>serviços.</em></h2></div><p>Atendimento para esclarecer dúvidas e orientar clientes sobre os serviços oferecidos pela loja.</p></div><div className="services-list">{services.map(s => <ServiceCard key={s.number} {...s}/>)}</div></div></section>;
}
