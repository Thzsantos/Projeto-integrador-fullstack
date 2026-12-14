import { useParams, Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductsCard from '../components/home/ProductsCard';
import '../styles/categoriaProdutos.css';

import cadeiraref11 from '../assets/img/cadeiraref11.svg';
import cadeiraref10 from '../assets/img/cadeiraref10.svg';
import cadeiraref09 from '../assets/img/cadeiraref09.svg';
import cadeiraref08 from '../assets/img/cadeiraref08.svg';
import longarinasref07 from '../assets/img/longarinasref07.svg';
import sofasref06 from '../assets/img/sofasref06.svg';
import armariosref05 from '../assets/img/armariosref05.svg';
import mesasref04 from '../assets/img/mesasref04.svg';
import macasref03 from '../assets/img/macasref03.svg';

const CATALOGO_POR_CATEGORIA = {
  cadeiras: {
    titulo: 'Cadeiras para Escritório',
    descricao: 'Linha completa de cadeiras Presidente, Diretor, Secretária, Gamer e Fixas em conformidade com as normas de ergonomia.',
    itens: [
      { image: cadeiraref11, title: 'Vision Gamer', reference: 'REF. 11', slug: 'vision-gamer' },
      { image: cadeiraref10, title: 'Presidente Brizza', reference: 'REF. 10', slug: 'presidente-brizza' },
      { image: cadeiraref09, title: 'Diretor Pollux', reference: 'REF. 09', slug: 'diretor-pollux' },
      { image: cadeiraref08, title: 'Secretária Sky - Addit', reference: 'REF. 08', slug: 'secretaria-sky-addit' },
      { image: longarinasref07, title: 'Cadeiras Fixas e Longarinas', reference: 'REF. 07', slug: 'cadeiras-fixas' },
    ],
  },
  'sofas-e-longarinas': {
    titulo: 'Sofás e Longarinas',
    descricao: 'Modelos para recepção, salas de espera e áreas corporativas.',
    itens: [
      { image: sofasref06, title: 'Sofás Recepção', reference: 'REF. 06', slug: 'sofas-e-poltronas' },
      { image: longarinasref07, title: 'Longarinas - Modelos', reference: 'REF. 07', slug: 'cadeiras-fixas' },
    ],
  },
  'mesas-e-armarios': {
    titulo: 'Mesas e Armários',
    descricao: 'Estações de trabalho, mesas de reunião e armários corporativos.',
    itens: [
      { image: armariosref05, title: 'Armários - Modelos', reference: 'REF. 05', slug: 'armarios' },
      { image: mesasref04, title: 'Estação de trabalho', reference: 'REF. 04', slug: 'mesas-e-estacoes' },
    ],
  },
  clinica: {
    titulo: 'Macas e Mochos',
    descricao: 'Equipamentos ergonômicos para clínicas, consultórios e estética.',
    itens: [
      { image: macasref03, title: 'Macas e Mochos', reference: 'REF. 03', slug: 'macas-e-mochos' },
    ],
  },
};

function CategoriaProdutos() {
  const { categoria } = useParams();
  const dados = CATALOGO_POR_CATEGORIA[categoria] || CATALOGO_POR_CATEGORIA.cadeiras;

  return (
    <>
      <Header />

      <main className="categoria-page">
        <div className="categoria-container">
          <div className="categoria-header">
            <div>
              <Link to="/" className="categoria-voltar">← Voltar para a Home</Link>
              <h1>{dados.titulo}</h1>
              <p>{dados.descricao}</p>
            </div>

            <div className="categoria-atalhos">
              <Link to="/categoria/cadeiras" className={categoria === 'cadeiras' || !categoria ? 'active' : ''}>Cadeiras</Link>
              <Link to="/categoria/sofas-e-longarinas" className={categoria === 'sofas-e-longarinas' ? 'active' : ''}>Sofás e Longarinas</Link>
              <Link to="/categoria/mesas-e-armarios" className={categoria === 'mesas-e-armarios' ? 'active' : ''}>Mesas e Armários</Link>
              <Link to="/categoria/clinica" className={categoria === 'clinica' ? 'active' : ''}>Clínica</Link>
            </div>
          </div>

          <div className="categoria-grid">
            {dados.itens.map((item) => (
              <ProductsCard
                key={item.slug}
                image={item.image}
                title={item.title}
                reference={item.reference}
                slug={item.slug}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default CategoriaProdutos;
