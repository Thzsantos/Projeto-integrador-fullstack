import { useState } from 'react';
import '../../styles/localizacao.css';

function Localizacao() {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    mensagem: '',
  });
  const [arquivoNome, setArquivoNome] = useState('');
  const [enviado, setEnviado] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <section id="localizacao" className="section-localizacao">
      <div className="localizacao-content">
        <h2>Nossa localização</h2>

        <p>Rua Pedro Klein do Nascimento, 05 — Parelheiros, São Paulo - SP (CEP: 04890-370)</p>
        <p>Telefones: (11) 5920-8723 / (11) 5920-8107 · WhatsApp: (11) 99952-6448</p>
        <p>E-mail: giroforma@giroforma.com.br</p>
        <p>Horário de funcionamento: Segunda a Sexta das 08h às 17h</p>

        <a
          href="https://wa.me/5511999526448?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20com%20a%20Renoforma."
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '16px',
            padding: '12px 20px',
            borderRadius: '8px',
            backgroundColor: '#669923',
            color: '#fff',
            fontWeight: 600,
            fontSize: '15px',
          }}
        >
          Orçamento pelo WhatsApp
        </a>

        <div className="mapa">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d912.4272543356833!2d-46.7300557303159!3d-23.828944171880284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce49954c815027%3A0xfacee6a1bb4a8758!2sR.%20Pedro%20Klein%20do%20Nascimento%2C%205%20-%20Parelheiros!5e0!3m2!1spt-BR!2sbr!4v1783084411342!5m2!1spt-BR!2sbr"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            title="Localização da Renoforma"
          />
        </div>
      </div>

      <div className="contact-container">
        <h2>Fale conosco</h2>

        {enviado ? (
          <div className="contact-form" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <h3 style={{ color: '#2B303A', marginBottom: '8px' }}>Mensagem enviada!</h3>
            <p style={{ color: '#3A404A', marginBottom: '20px' }}>
              Recebemos sua solicitação{formData.nome ? `, ${formData.nome}` : ''}. Nossa equipe responderá em breve.
            </p>
            <button
              type="button"
              onClick={() => {
                setEnviado(false);
                setFormData({ nome: '', telefone: '', email: '', mensagem: '' });
                setArquivoNome('');
              }}
              style={{ width: 'auto', padding: '0 24px', height: '42px', color: '#fff', fontWeight: 600 }}
            >
              Enviar nova mensagem
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Nome ou empresa"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              placeholder="Telefone / WhatsApp"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              placeholder="E-mail"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              placeholder="Descreva o serviço ou quantidade de cadeiras"
              name="mensagem"
              value={formData.mensagem}
              onChange={handleChange}
              required
            />

            <div className="upload-image">
              <label htmlFor="imagem">
                <span className="upload-icon">▣</span>
                {arquivoNome ? `Arquivo: ${arquivoNome}` : 'Enviar imagem (opcional)'}
              </label>

              <input
                type="file"
                id="imagem"
                accept="image/*"
                onChange={(e) => setArquivoNome(e.target.files?.[0]?.name || '')}
              />
            </div>

            <button type="submit">
              Enviar
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Localizacao;
