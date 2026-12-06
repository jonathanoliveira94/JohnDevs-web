import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shapes, UserCheck, Check, ArrowRight, Smartphone, Monitor, Wallet } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <main>
      <section className="hero">
        <div className="logo-wrapper">
          <img className="logo" src="/assets/john-persona.jfif" alt="John Dev's Avatar" />
        </div>
        <div className="tag-badge">
          <Sparkles size={16} /> Desenvolvimento com Inteligência Artificial
        </div>
        <h1>
          Construindo Soluções Modernas para <span>Mobile & Desktop</span>
        </h1>
        <p className="subtitulo">
          Bem-vindo ao laboratório de projetos do <strong>John Dev's</strong>. Explore meus aplicativos, conheça a arquitetura por trás de cada tela e experimente as demonstrações interativas direto no seu navegador.
        </p>
        <div className="hero-actions">
          <a href="#projetos" className="btn btn-primario">
            <Shapes size={18} /> Ver Aplicativos
          </a>
          <Link to="/sobre" className="btn btn-secundario">
            <UserCheck size={18} /> Conheça Minha Trajetória
          </Link>
        </div>
      </section>

      <section id="projetos" className="secao-projetos">
        <div className="secao-titulo">
          <span className="sub-rotulo">PROJETOS EM DESTAQUE</span>
          <h2>O que estamos desenvolvendo</h2>
        </div>

        <div className="cards-grid">
          {/* Card Garagem App */}
          <article className="card-projeto">
            <div className="card-icone android">
              <Smartphone size={32} />
            </div>
            <div className="card-tag">Android Nativo & Web (Multiplataforma / iOS)</div>
            <h3>Garagem App</h3>
            <p>
              Gestão automotiva completa, telemetria de consumo, controle de manutenções e mecânico inteligente. Agora com versão <strong>Web Multiplataforma</strong> para atender usuários de <strong>iPhone (iOS)</strong>, tablets e computadores diretamente pelo navegador!
            </p>
            <ul className="recursos-lista">
              <li><Check size={16} /> Acesso Web Multiplataforma (iPhone / iOS & Desktop)</li>
              <li><Check size={16} /> Gestão de múltiplos veículos e despesas</li>
              <li><Check size={16} /> Histórico de manutenções e mecânico Gemini IA</li>
            </ul>
            <div className="card-footer">
              <Link to="/garagem" className="btn-link">
                Conhecer o App & Testar Demo <ArrowRight size={16} />
              </Link>
            </div>
          </article>

          {/* Card CorePulse */}
          <article className="card-projeto">
            <div className="card-icone windows">
              <Monitor size={32} />
            </div>
            <div className="card-tag">Windows / Python & React</div>
            <h3>CorePulse</h3>
            <p>
              Central de comando e monitoramento avançado para PC. Monitora sensores de hardware em tempo real, gerencia drives e jogos, oferece benchmarks e overlay para gameplay.
            </p>
            <ul className="recursos-lista">
              <li><Check size={16} /> Telemetria de CPU/GPU/RAM em tempo real</li>
              <li><Check size={16} /> Gerenciador de armazenamento e drives</li>
              <li><Check size={16} /> Overlay para jogos e testes de benchmark</li>
            </ul>
            <div className="card-footer">
              <Link to="/corepulse" className="btn-link">
                Conhecer o App & Testar Demo <ArrowRight size={16} />
              </Link>
            </div>
          </article>

          {/* Card CashPulse */}
          <article className="card-projeto">
            <div className="card-icone" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.28)' }}>
              <Wallet size={32} />
            </div>
            <div className="card-tag">Web Responsivo • Next.js & Firebase</div>
            <h3>CashPulse</h3>
            <p>
              Controle financeiro pessoal com foco em <strong>cartões de crédito com rateio por pessoa</strong>, contas fixas/seguros e dashboard mensal sincronizado na nuvem.
            </p>
            <ul className="recursos-lista">
              <li><Check size={16} /> Rateio automático de faturas por pessoa</li>
              <li><Check size={16} /> Contas fixas e seguros com status Pago/Pendente</li>
              <li><Check size={16} /> Dashboard mensal com gráficos e projeção</li>
            </ul>
            <div className="card-footer">
              <Link to="/cashpulse" className="btn-link">
                Conhecer o App & Acessar <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};
