import { ArrowUpRight, ClipboardList } from "lucide-react";
import "../styles/online-form.css";

// Link oficial do formulário: o preenchimento acontece somente no Google Forms.
const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf4OtFxnngb2k1ZLOJU5jQDaEixBifka-gRS1oKkh94xbIAEw/viewform";

export default function OnlineForm() {
  return (
    <section className="section form-section" id="formulario" aria-labelledby="formulario-titulo">
      <div className="container">
        <div className="form-section__heading">
          <div>
            <span className="eyebrow"><ClipboardList size={17} aria-hidden="true" /> Atendimento digital</span>
            <h2 id="formulario-titulo">Formulário <em>online.</em></h2>
          </div>
          <div className="form-section__intro">
            <p>Acesse nosso formulário oficial no Google Forms para preencher e enviar suas informações.</p>
            <a className="form-section__open" href={formUrl} target="_blank" rel="noopener noreferrer">
              Abrir no Google Forms <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
