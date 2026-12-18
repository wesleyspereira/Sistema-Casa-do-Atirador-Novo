import { ArrowRight, Instagram, MapPin, Menu, Moon, Search, ShoppingCart, Sun, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logoCasaAtirador from "../assets/logo-casa-atirador.png";
import "../styles/header.css";

const links = [
  { href: "#inicio", text: "Início" },
  { href: "#categorias", text: "Categorias" },
  { href: "#destaques", text: "Destaques" },
  { href: "#servicos", text: "Serviços" },
  { href: "#empresa", text: "A empresa" },
  { href: "#contato", text: "Contato" },
  { href: "#formulario", text: "Formulário" },
];
const catalog = ["Pistolas", "Revólveres", "Rifles e carabinas", "Esportivas"];

export default function Header({ onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("casa-atirador-theme") === "light" ? "light" : "dark"; }
    catch { return "dark"; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("casa-atirador-theme", theme); } catch { /* modo privado */ }
  }, [theme]);
  useEffect(() => { if (searchOpen) searchInputRef.current?.focus(); }, [searchOpen]);
  useEffect(() => {
    const escape = (event) => { if (event.key === "Escape") { setMenuOpen(false); setSearchOpen(false); setCartOpen(false); } };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  function search(event) {
    event.preventDefault();
    const term = query.trim().toLocaleLowerCase("pt-BR");
    if (!term) return;
    const match = term.includes("pist") || term.includes("glock") ? "Pistolas" :
      term.includes("rev") ? "Revólveres" :
      term.includes("rif") || term.includes("carab") ? "Rifles e carabinas" :
      term.includes("esport") ? "Esportivas" : "Todas";
    onSearch(match);
    setSearchOpen(false);
    setQuery("");
  }
  function selectCatalog(category) {
    onSearch(category);
    setMenuOpen(false);
  }
  return (
    <header className="header" id="topo">
      <div className="store-topline">
        <div className="store-topline__inner">
          <span><MapPin size={12} aria-hidden="true" /> Guarapari • Espírito Santo</span>
          <span className="store-topline__message">Tradição, precisão e atendimento especializado</span>
          <a href="https://www.instagram.com/casadoatiradorguarapari/" target="_blank" rel="noopener noreferrer"><Instagram size={13} aria-hidden="true" /> Instagram oficial</a>
        </div>
      </div>
      <div className="header__inner">
        <a className="header__brand" href="#inicio" aria-label="Início — Casa do Atirador" onClick={() => setMenuOpen(false)}>
          <img src={logoCasaAtirador} alt="Casa do Atirador" className="header__logo" />
        </a>
        <nav className={`header__nav ${menuOpen ? "header__nav--open" : ""}`} id="site-navigation" aria-label="Navegação principal">
          {links.map(({ href, text }) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{text}</a>)}
          <div className="header__nav-mobile-catalog" aria-label="Categorias da loja">
            <strong>Explore o catálogo</strong>
            {catalog.map(item => <button type="button" key={item} onClick={() => selectCatalog(item)}>{item} <ArrowRight size={15} /></button>)}
          </div>
        </nav>
        <div className="header__actions">
          <button className="icon-button" type="button" aria-label={searchOpen ? "Fechar pesquisa" : "Abrir pesquisa"} aria-expanded={searchOpen} onClick={() => {setSearchOpen(!searchOpen);setMenuOpen(false);setCartOpen(false);}}>{searchOpen ? <X size={19}/> : <Search size={19}/>}</button>
          <button className="icon-button icon-button--future" type="button" disabled title="Área do cliente em desenvolvimento" aria-label="Área do cliente em desenvolvimento"><UserRound size={19}/></button>
          <button className="icon-button theme-toggle" type="button" aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <button className="icon-button cart-toggle" type="button" aria-label="Informações do carrinho" aria-expanded={cartOpen} aria-controls="cart-notice" onClick={() => {setCartOpen(!cartOpen);setMenuOpen(false);setSearchOpen(false);}}><ShoppingCart size={19}/></button>
          <button className="icon-button header__menu-button" type="button" aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => {setMenuOpen(!menuOpen);setSearchOpen(false);setCartOpen(false);}}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
        </div>
      </div>
      <div className="catalog-bar" aria-label="Acesso rápido às categorias">
        <div className="catalog-bar__inner">
          <span className="catalog-bar__label">Explore nossas linhas</span>
          {catalog.map(item => <button type="button" key={item} onClick={() => selectCatalog(item)}>{item}</button>)}
          <a href="#destaques">Ver destaques <ArrowRight size={14}/></a>
        </div>
      </div>
      {cartOpen && <div id="cart-notice" className="header__cart-notice" role="status"><strong>Catálogo informativo</strong><p>O carrinho está em desenvolvimento. Esta versão não realiza compras online.</p><button type="button" onClick={() => setCartOpen(false)}>Entendi</button></div>}
      {searchOpen && <form className="header__search" onSubmit={search} role="search"><label htmlFor="site-search">O que você procura?</label><div><input id="site-search" ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar uma categoria..." required /><button type="submit">Buscar</button></div><small>Busque por categoria. Os produtos são ilustrativos e não estão à venda online.</small></form>}
    </header>
  );
}
