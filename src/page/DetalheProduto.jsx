
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/DetalheProduto.css';

import longarinasref07 from '../assets/img/longarinasref07.svg';
import cadeiraref08 from '../assets/img/cadeiraref08.svg';
import cadeiraref09 from '../assets/img/cadeiraref09.svg';
import cadeiraref10 from '../assets/img/cadeiraref10.svg';
import cadeiraref11 from '../assets/img/cadeiraref11.svg';
import sofasref06 from '../assets/img/sofasref06.svg';
import mesasref04 from '../assets/img/mesasref04.svg';
import macasref03 from '../assets/img/macasref03.svg';
import armariosref05 from '../assets/img/armariosref05.svg';

// Componentes compartilhados
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Localizacao from '../components/home/Localizacao';
import ModalOrcamento from '../components/home/ModalOrcamento';

const PRODUTOS_POR_SLUG = {
  'vision-gamer': {
    titulo: 'VISION GAMER',
    subtitulo: 'Ergonomia e conforto prolongado para longas jornadas de trabalho.',
    imagem: cadeiraref11,
    referencia: '11',
    categoria: 'Cadeiras Gamer / Ergonômicas',
    cores: 'Sob consulta',
    peso: '150Kg',
    revestimento: 'Tela mesh e couro ecológico',
    descricaoTecnica: [
      'Encosto alto em tela mesh respirável com apoio lombar integrado',
      'Mecanismo Relax com trava de inclinação e ajuste de tensão',
      'Braços reguláveis em altura com apoio macio em PU',
      'Pistão a gás classe 4 com base reforçada e rodízios anti-risco',
    ],
  },
  'presidente-brizza': {
    titulo: 'PRESIDENTE BRIZZA',
    subtitulo: 'Suporte de até 135 kg com rodízios PA ou PU, mecanismos ajustáveis e opcional de apoio de cabeça.',
    imagem: cadeiraref10,
    referencia: '10',
    categoria: 'Cadeiras Presidente',
    cores: 'Sob consulta',
    peso: '135Kg',
    revestimento: 'Tela mesh e tecido',
    descricaoTecnica: [
      'Conformidade com NR-17 e ABNT NBR 13962',
      'Assento em espuma injetada anatômica de alta densidade (45mm)',
      'Mecanismo Back System ou Relax com pistão a gás classe 3/4',
      'Apoio lombar regulável, braços 3D e apoio de cabeça opcional',
    ],
  },
  'secretaria-sky-addit': {
    titulo: 'SECRETÁRIA SKY - ADDIT',
    subtitulo: 'Linha voltada à inovação e leveza para estações de trabalho, com configurações variadas e duas alturas de encosto.',
    imagem: cadeiraref08,
    referencia: '08',
    categoria: 'Cadeiras Secretária',
    cores: 'Sob consulta',
    peso: '120Kg',
    revestimento: 'Tecido ou couro ecológico',
    descricaoTecnica: [
      'Conformidade com NR-17 com borda frontal do assento arredondada',
      'Duas opções de altura de encosto para uso operacional',
      'Mecanismo de contato permanente (Back System) com regulagem a gás',
      'Base giratória em nylon reforçado com 5 rodízios em PA ou PU',
    ],
  },
  'diretor-pollux': {
    titulo: 'DIRETOR POLLUX',
    subtitulo: 'Conforto e elegância para ambientes corporativos que buscam alta resiliência e design clássico.',
    imagem: cadeiraref09,
    referencia: '09',
    categoria: 'Cadeiras Diretor',
    cores: 'Sob consulta',
    peso: '135Kg',
    revestimento: 'Tela mesh e tecido',
    descricaoTecnica: [
      'Espaldar médio com acabamento executivo e apoio lombar anatômico',
      'Estrutura disponível em aço cromado, alumínio ou standard diretor',
      'Mecanismo Syncron ou Relax com regulagem de altura a gás',
      'Braços fixos ou reguláveis em PU de alta durabilidade',
    ],
  },
  'cadeiras-fixas': {
    titulo: 'CADEIRAS FIXAS E LONGARINAS',
    subtitulo: 'Assento e encosto injetados em polipropileno com estrutura trapézio em aço carbono e pintura eletrostática preta.',
    imagem: longarinasref07,
    referencia: '07',
    categoria: 'Cadeiras Fixas / Longarinas',
    cores: 'Sob consulta',
    peso: '120Kg',
    revestimento: 'Polipropileno, tecido ou tela',
    descricaoTecnica: [
      'Assento, contra-assento e encosto injetados em polipropileno de alta resistência',
      'Estrutura trapézio em aço carbono maciço com pintura eletrostática a pó',
      'Opções individuais (fixa) ou em longarina de 2 a 5 lugares',
      'Sapatas niveladoras antiderrapantes de fácil manutenção',
    ],
  },
  'sofas-e-poltronas': {
    titulo: 'SOFÁS E POLTRONAS',
    subtitulo: 'Opções corporativas voltadas para recepções, salas de espera e áreas de atendimento.',
    imagem: sofasref06,
    referencia: '06',
    categoria: 'Sofás e Poltronas',
    cores: 'Sob consulta',
    peso: '150Kg por assento',
    revestimento: 'Couro ecológico ou tecido corporativo',
    descricaoTecnica: [
      'Estrutura interna em madeira de reflorestamento tratada',
      'Espuma D28/D33 de alta resiliência para uso contínuo em recepções',
      'Pés em aço cromado, alumínio ou madeira maciça',
      'Revestimento em couro ecológico, poliéster ou tecido impermeável',
    ],
  },
  'mesas-e-estacoes': {
    titulo: 'MESAS E ESTAÇÕES',
    subtitulo: 'Posições de trabalho que unem praticidade e robustez, com opções fabricadas sob medida para o espaço corporativo.',
    imagem: mesasref04,
    referencia: '04',
    categoria: 'Mesas e Estações',
    cores: 'Sob consulta',
    peso: 'Estrutura reforçada',
    revestimento: 'MDP/MDF com acabamento em fita de borda',
    descricaoTecnica: [
      'Tampo em MDP/MDF de 25mm com fita de borda em PVC 2mm',
      'Estrutura metálica em aço com pintura eletrostática e sapatas niveladoras',
      'Opções com calha para passagem de cabos e biombos divisores',
      'Fabricação em medidas padrão ou sob medida para o layout do escritório',
    ],
  },
  'macas-e-mochos': {
    titulo: 'MACAS E MOCHOS',
    subtitulo: 'Soluções ergonômicas para clínicas, consultórios e estética.',
    imagem: macasref03,
    referencia: '03',
    categoria: 'Macas e Mochos',
    cores: 'Sob consulta',
    peso: '140Kg',
    revestimento: 'Couro ecológico de fácil higienização',
    descricaoTecnica: [
      'Estofamento sem costuras aparentes para higienização rápida',
      'Mochos com regulagem de altura a gás e aro de apoio para os pés',
      'Macas com estrutura tubular reforçada e ajuste de encosto por cremalheira',
      'Serviço disponível também para reforma e vulcanização de estofados',
    ],
  },
  armarios: {
    titulo: 'ARMÁRIOS',
    subtitulo: 'Soluções voltadas para organização, segmentação, guarda e separação de materiais em ambientes corporativos.',
    imagem: armariosref05,
    referencia: '05',
    categoria: 'Armários Corporativos',
    cores: 'Sob consulta',
    peso: 'Estrutura reforçada',
    revestimento: 'MDP/MDF ou aço',
    descricaoTecnica: [
      'Disponível em versões altas, baixas, credenzas e arquivos de pastas',
      'Chapas em MDP/MDF 18mm ou aço tratado com pintura eletrostática',
      'Portas com dobradiças amortecidas e fechadura com chave dobrável',
      'Prateleiras internas reguláveis e sapatas niveladoras de piso',
    ],
  },
};

function DetalheProduto() {
    const [modalAberto, setModalAberto] = useState(false);
    const { slug } = useParams();
    const produto = PRODUTOS_POR_SLUG[slug] || PRODUTOS_POR_SLUG['presidente-brizza'];
    const [imagemAtiva, setImagemAtiva] = useState(produto.imagem);

    useEffect(() => {
      setImagemAtiva(produto.imagem);
    }, [produto.imagem]);

    const miniaturas = [
      { label: 'Vista frontal', src: produto.imagem },
      { label: 'Vista traseira', src: produto.imagem },
      { label: 'Detalhes', src: produto.imagem },
      { label: 'Ambiente', src: produto.imagem },
    ];
  return (
    <>
      {/* Cabeçalho */}
      <Header />

      {/* Detalhes do produto */}
      <main className="detalhe-produto">

        {/* Galeria de imagens */}
        <section className="produto-galeria">

          <div className="produto-imagem-principal">
            <img
              src={imagemAtiva}
              alt={produto.titulo}
            />
          </div>

          <div className="produto-miniaturas">
            {miniaturas.map((item) => (
              <img
                key={item.label}
                src={item.src}
                alt={`${item.label} - ${produto.titulo}`}
                className={imagemAtiva === item.src ? 'miniatura-ativa' : ''}
                onClick={() => setImagemAtiva(item.src)}
              />
            ))}
          </div>

        </section>

        {/* Informações do produto */}
        <section className="produto-informacoes">

          <h1>{produto.titulo}</h1>
          <p className="produto-subtitulo">
            {produto.subtitulo}
          </p>

          <div className="produto-ficha">
            {[
              { label: 'Referência:', valor: produto.referencia },
              { label: 'Categoria:', valor: produto.categoria },
              { label: 'Cores disponíveis:', valor: produto.cores },
              { label: 'Peso máximo:', valor: produto.peso },
              { label: 'Revestimento:', valor: produto.revestimento },
            ].map((item) => (
              <div className="produto-detalhe" key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.valor}</span>
              </div>
            ))}

            <div className="produto-descricao">

              <strong>Descrição técnica:</strong>

              <p>
                {produto.descricaoTecnica.map((linha, idx) => (
                  <span key={linha}>
                    {linha}
                    {idx < produto.descricaoTecnica.length - 1 && <br />}
                  </span>
                ))}
              </p>

            </div>

          </div>

          <button
            className="produto-botao"
            type="button"
             onClick={() => setModalAberto(true)}
>
    SOLICITAR ORÇAMENTO
</button>

        </section>

      </main>

      {modalAberto && (
    <ModalOrcamento
        produto={produto.titulo}
        onClose={() => setModalAberto(false)}
    />
)}

      {/* Localização */}
      <Localizacao />

      {/* Rodapé */}
      <Footer />

    </>
  );
}

export default DetalheProduto;
