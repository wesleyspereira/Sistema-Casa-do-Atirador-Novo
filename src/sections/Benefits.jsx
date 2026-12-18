import { BadgeCheck, FileText, MapPin, MessageCircle } from "lucide-react";

const benefits = [
  { icon: BadgeCheck, title: "Atendimento especializado", desc: "Atenção a cada detalhe" },
  { icon: FileText, title: "Orientação documental", desc: "Informações sobre requisitos legais" },
  { icon: MapPin, title: "Estamos em Guarapari", desc: "Espírito Santo" },
  { icon: MessageCircle, title: "Fale com a equipe", desc: "Contato direto pelo WhatsApp" },
];
export default function Benefits() {
  return <section className="benefits" id="beneficios" aria-label="Nossos diferenciais"><div className="container benefits__inner">{benefits.map(({icon: Icon, title, desc}) => <div className="benefit" key={title}><Icon size={23} strokeWidth={1.6} aria-hidden="true"/><span><strong>{title}</strong><small>{desc}</small></span></div>)}</div></section>;
}
