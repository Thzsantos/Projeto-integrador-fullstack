import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/admin.css';

const PRODUTOS_EXEMPLO = [
  { ref: 'REF. 11', nome: 'Vision Gamer', categoria: 'Cadeiras Gamer', status: 'Ativo' },
  { ref: 'REF. 10', nome: 'Presidente Brizza', categoria: 'Cadeiras Presidente', status: 'Ativo' },
  { ref: 'REF. 09', nome: 'Diretor Pollux', categoria: 'Cadeiras Diretor', status: 'Ativo' },
  { ref: 'REF. 08', nome: 'Secretária Sky - Addit', categoria: 'Cadeiras Secretária', status: 'Ativo' },
  { ref: 'REF. 06', nome: 'Sofás e Poltronas', categoria: 'Recepção', status: 'Ativo' },
];

function Admin() {
  const [abaAtiva, setAbaAtiva] = useState('produtos');

  return (
    <>
      <Header />

      <main className="admin-page">
        <div className="admin-container">
          <div className="admin-header">
            <div>
              <span className="admin-eyebrow">Área restrita</span>
              <h1>Painel Administrativo</h1>
              <p>Gerencie catálogo, solicitações de orçamento e dados da empresa.</p>
            </div>
            <div className="admin-auth-links">
              <Link to="/adminlogin" className="admin-btn-outline">Login Admin</Link>
              <Link to="/admincadastro" className="admin-btn-primary">Cadastrar Admin</Link>
            </div>
          </div>

          <div className="admin-stats">
            <div className="admin-stat-card">
              <span>Produtos no catálogo</span>
              <strong>9</strong>
            </div>
            <div className="admin-stat-card">
              <span>Categorias ativas</span>
              <strong>9</strong>
            </div>
            <div className="admin-stat-card">
              <span>Status do site</span>
              <strong className="stat-online">Online</strong>
            </div>
          </div>

          <div className="admin-tabs">
            <button
              type="button"
              className={abaAtiva === 'produtos' ? 'active' : ''}
              onClick={() => setAbaAtiva('produtos')}
            >
              Produtos
            </button>
            <button
              type="button"
              className={abaAtiva === 'orcamentos' ? 'active' : ''}
              onClick={() => setAbaAtiva('orcamentos')}
            >
              Orçamentos
            </button>
            <button
              type="button"
              className={abaAtiva === 'config' ? 'active' : ''}
              onClick={() => setAbaAtiva('config')}
            >
              Configurações
            </button>
          </div>

          <section className="admin-panel">
            {abaAtiva === 'produtos' && (
              <div className="admin-card">
                <div className="admin-card-head">
                  <h2>Catálogo de Produtos</h2>
                  <Link to="/produto/presidente-brizza" className="admin-btn-outline">
                    Ver página de produto
                  </Link>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Referência</th>
                        <th>Produto</th>
                        <th>Categoria</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRODUTOS_EXEMPLO.map((item) => (
                        <tr key={item.ref}>
                          <td>{item.ref}</td>
                          <td><strong>{item.nome}</strong></td>
                          <td>{item.categoria}</td>
                          <td><span className="admin-badge">{item.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {abaAtiva === 'orcamentos' && (
              <div className="admin-card">
                <h2>Solicitações de Orçamento</h2>
                <p className="admin-muted">
                  Os pedidos enviados pelo formulário de contato e pela página de detalhes do produto aparecerão aqui quando conectados ao back-end.
                </p>
              </div>
            )}

            {abaAtiva === 'config' && (
              <div className="admin-card">
                <h2>Configurações da Empresa</h2>
                <div className="admin-config-grid">
                  <div>
                    <strong>Endereço</strong>
                    <p>R. Pedro Klein do Nascimento, 05 — São Paulo, SP</p>
                  </div>
                  <div>
                    <strong>Horário de atendimento</strong>
                    <p>Segunda a Sexta, das 08h às 17h</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Admin;
