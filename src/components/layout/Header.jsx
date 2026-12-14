import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Heart, Menu, X } from 'lucide-react';
import logo from '../../assets/img/logo-principal.svg';
import '../../styles/header.css';

const PRODUTO_CATEGORIAS = [
  { label: 'Vision Gamer', to: '/produto/vision-gamer' },
  { label: 'Presidente Brizza', to: '/produto/presidente-brizza' },
  { label: 'Secretária Sky - Addit', to: '/produto/secretaria-sky-addit' },
  { label: 'Diretor Pollux', to: '/produto/diretor-pollux' },
  { label: 'Cadeiras Fixas', to: '/produto/cadeiras-fixas' },
  { label: 'Sofás e Poltronas', to: '/produto/sofas-e-poltronas' },
  { label: 'Mesas e Estações', to: '/produto/mesas-e-estacoes' },
  { label: 'Macas e Mochos', to: '/produto/macas-e-mochos' },
  { label: 'Armários', to: '/produto/armarios' },
];

function Header({ favoritesCount = 0 }) {
  const [abrirProdutos, setAbrirProdutos] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAbrirProdutos(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <img src={logo} alt="Logo da empresa Renoforma" />
        </Link>

        <nav className={`menu ${menuAberto ? 'menu-open' : ''}`}>
          <Link to="/" onClick={() => setMenuAberto(false)}>Home</Link>
          <a href="/#sobre-nos" onClick={() => setMenuAberto(false)}>Sobre Nós</a>
          <a href="/#nossos-servicos" onClick={() => setMenuAberto(false)}>Nossos Serviços</a>

          <div
            className="menu-dropdown"
            ref={dropdownRef}
            onMouseEnter={() => setAbrirProdutos(true)}
            onMouseLeave={() => setAbrirProdutos(false)}
          >
            <button
              type="button"
              className={`menu-dropdown-trigger ${abrirProdutos ? 'active' : ''}`}
              onClick={() => setAbrirProdutos((prev) => !prev)}
              aria-expanded={abrirProdutos}
            >
              <span>Nossos Produtos</span>
              {abrirProdutos ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {abrirProdutos && (
              <div className="dropdown-produtos">
                <div className="categorias">
                  {PRODUTO_CATEGORIAS.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => {
                        setAbrirProdutos(false);
                        setMenuAberto(false);
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="/#localizacao" className="menu-contatos" onClick={() => setMenuAberto(false)}>
            <span>Contatos</span>
            <ChevronDown size={16} />
          </a>

          <Link to="/admin" onClick={() => setMenuAberto(false)}>Admin</Link>
        </nav>

        <div className="header-actions">
          <button type="button" className="favorites-btn" aria-label="Favoritos">
            <Heart size={22} strokeWidth={1.75} />
            <span className="favorites-badge">{favoritesCount}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuAberto((prev) => !prev)}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
