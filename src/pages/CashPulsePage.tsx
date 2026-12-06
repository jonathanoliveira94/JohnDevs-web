import React, { useState } from 'react';
import {
  Wallet,
  CreditCard,
  Receipt,
  PieChart,
  TrendingUp,
  Users,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { FeedbackSection } from '../components/FeedbackSection';

interface ScreenShotSlide {
  id: string;
  titulo: string;
  subtitulo: string;
  icone: any;
  tag: string;
  descricaoCurta: string;
  destaques: string[];
  renderVisual: () => React.ReactNode;
}

export const CashPulsePage: React.FC = () => {
  const [slideAtual, setSlideAtual] = useState<number>(0);

  const slides: ScreenShotSlide[] = [
    {
      id: 'dashboard',
      titulo: 'Dashboard Mensal & Resumo',
      subtitulo: 'Visão clara de Total Pago, Saldo Restante e A Receber de Terceiros.',
      icone: PieChart,
      tag: 'VISÃO GERAL',
      descricaoCurta:
        'Painel financeiro completo com indicadores mensais em tempo real, gráficos interativos de distribuição de gastos e alternância instantânea entre tema claro e escuro.',
      destaques: [
        'Indicadores de Total Pago, Saldo Restante e A Receber',
        'Gráficos interativos com Recharts para análise mensal',
        'Sincronização em nuvem via Firebase Auth & Firestore'
      ],
      renderVisual: () => (
        <div
          style={{
            background: '#090d16',
            borderRadius: '18px',
            padding: '18px',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <Wallet size={16} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc' }}>Resumo de Dezembro</span>
            </div>
            <span style={{ fontSize: '0.72rem', padding: '3px 8px', borderRadius: '999px', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', fontWeight: 700 }}>
              BRL • Sincronizado
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '14px' }}>
            <div style={{ background: '#111827', borderRadius: '12px', padding: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '4px' }}>Total Pago</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#34d399' }}>R$ 3.420,00</div>
            </div>
            <div style={{ background: '#111827', borderRadius: '12px', padding: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '4px' }}>Saldo Restante</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>R$ 1.180,00</div>
            </div>
            <div style={{ background: '#111827', borderRadius: '12px', padding: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '4px' }}>A Receber</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#38bdf8' }}>R$ 890,00</div>
            </div>
          </div>

          <div style={{ background: '#111827', borderRadius: '12px', padding: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 600, marginBottom: '8px' }}>Distribuição por Categoria</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { nome: 'Cartões de Crédito', pct: 58, cor: '#10b981' },
                { nome: 'Contas Fixas & Seguros', pct: 28, cor: '#38bdf8' },
                { nome: 'Rateio Terceiros', pct: 14, cor: '#a855f7' }
              ].map((item) => (
                <div key={item.nome}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#94a3b8', marginBottom: '3px' }}>
                    <span>{item.nome}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                    <div style={{ width: `${item.pct}%`, height: '100%', background: item.cor, borderRadius: '999px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'cartoes',
      titulo: 'Cartões de Crédito com Rateio',
      subtitulo: 'Divisão automática da fatura por pessoa.',
      icone: CreditCard,
      tag: 'RATEIO INTELIGENTE',
      descricaoCurta:
        'Cadastre seus cartões com dia de vencimento e divida os gastos da fatura entre pessoas (ex: Você, Luis, Diogo), calculando automaticamente sua parte e o valor devido por terceiros.',
      destaques: [
        'Cálculo automático da sua parte vs. terceiros',
        'Controle por dia de vencimento de cada cartão',
        'Edição inline rápida de valores e participantes'
      ],
      renderVisual: () => (
        <div
          style={{
            background: '#090d16',
            borderRadius: '18px',
            padding: '18px',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CreditCard size={16} color="#38bdf8" /> Nubank • Venc. dia 10
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f8fafc' }}>Total: R$ 2.450,00</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { pessoa: 'Você', valor: 'R$ 1.560,00', cor: '#10b981', tag: 'Sua parte' },
              { pessoa: 'Luis', valor: 'R$ 540,00', cor: '#38bdf8', tag: 'A receber' },
              { pessoa: 'Diogo', valor: 'R$ 350,00', cor: '#a855f7', tag: 'A receber' }
            ].map((item) => (
              <div
                key={item.pessoa}
                style={{
                  background: '#111827',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={14} color={item.cor} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0' }}>{item.pessoa}</span>
                  <span style={{ fontSize: '0.68rem', padding: '2px 6px', borderRadius: '999px', background: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}>
                    {item.tag}
                  </span>
                </div>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: item.cor }}>{item.valor}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'contas',
      titulo: 'Contas Fixas & Seguros',
      subtitulo: 'Controle de recorrências com toggle rápido de Pago / Pendente.',
      icone: Receipt,
      tag: 'RECORRÊNCIAS',
      descricaoCurta:
        'Organize contas mensais como Luz, Internet, Telefone e Seguros com data de vencimento e atualização instantânea de status para nunca perder um prazo.',
      destaques: [
        'Toggle rápido entre Pago e Pendente',
        'Visualização clara de vencimentos do mês',
        'Integração direta com o Saldo Restante do painel'
      ],
      renderVisual: () => (
        <div
          style={{
            background: '#090d16',
            borderRadius: '18px',
            padding: '18px',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)'
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={16} color="#10b981" /> Contas Fixas do Mês
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { nome: 'Energia Elétrica', venc: 'Dia 05', valor: 'R$ 240,00', pago: true },
              { nome: 'Internet Fibra', venc: 'Dia 12', valor: 'R$ 129,90', pago: true },
              { nome: 'Seguro Auto', venc: 'Dia 20', valor: 'R$ 210,00', pago: false }
            ].map((c) => (
              <div
                key={c.nome}
                style={{
                  background: '#111827',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f8fafc' }}>{c.nome}</div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Vencimento: {c.venc}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#e2e8f0' }}>{c.valor}</span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      background: c.pago ? 'rgba(16, 185, 129, 0.15)' : 'rgba(250, 204, 21, 0.15)',
                      color: c.pago ? '#34d399' : '#facc15'
                    }}
                  >
                    {c.pago ? 'Pago' : 'Pendente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'importacao',
      titulo: 'Importação & Projeção de Parcelas',
      subtitulo: 'Leitura de faturas (.csv, .xlsx, .pdf) e previsão dos próximos meses.',
      icone: TrendingUp,
      tag: 'EVOLUÇÃO v1.1+',
      descricaoCurta:
        'Suporte estruturado para importação de faturas exportadas em CSV, Excel ou PDF, identificando compras parceladas (ex: 3/10) e projetando automaticamente os meses seguintes.',
      destaques: [
        'Leitura de arquivos .csv, .xlsx e .pdf',
        'Detecção automática de compras parceladas (ex: 3/10)',
        'Projeção de parcelas futuras integrada aos Dashboards'
      ],
      renderVisual: () => (
        <div
          style={{
            background: '#090d16',
            borderRadius: '18px',
            padding: '18px',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.45)'
          }}
        >
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={16} color="#a855f7" /> Parcelas & Projeção
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { item: 'Notebook Trabalho', parc: '3/10', valor: 'R$ 350,00/mês' },
              { item: 'Monitor Ultrawide', parc: '5/6', valor: 'R$ 280,00/mês' },
              { item: 'Manutenção Preventiva', parc: '2/4', valor: 'R$ 195,00/mês' }
            ].map((p) => (
              <div
                key={p.item}
                style={{
                  background: '#111827',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f8fafc' }}>{p.item}</div>
                  <div style={{ fontSize: '0.72rem', color: '#a855f7', fontWeight: 700 }}>Parcela {p.parc}</div>
                </div>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#e2e8f0' }}>{p.valor}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  const atual = slides[slideAtual];

  const proximoSlide = () => setSlideAtual((prev) => (prev + 1) % slides.length);
  const slideAnterior = () => setSlideAtual((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <>
      <header className="cabecalho-pagina">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <img
              src="/assets/cashpulse-logo.jpg"
              alt="Logo CashPulse"
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                objectFit: 'cover',
                border: '1px solid rgba(16, 185, 129, 0.4)'
              }}
            />
            <span className="tag-badge" style={{ marginBottom: 0 }}>
              <Wallet size={16} /> Next.js 16 • TypeScript • Firebase
            </span>
          </div>

          <h1>CashPulse</h1>
          <p className="subtitulo" style={{ marginLeft: 0, textAlign: 'left', maxWidth: '720px' }}>
            Aplicação web responsiva de controle financeiro pessoal com foco em <strong>cartões de crédito com rateio por pessoa</strong>, <strong>contas fixas/seguros</strong> e <strong>dashboard mensal</strong> em tempo real.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
            <a
              href="https://cashpulse0994.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primario"
            >
              <ExternalLink size={18} /> Acessar CashPulse ao Vivo
            </a>
          </div>
        </div>
      </header>

      <main className="container" style={{ display: 'flex', flexDirection: 'column', gap: '64px', paddingBottom: '64px' }}>
        {/* Galeria Interativa de Telas */}
        <section>
          <div className="secao-titulo" style={{ textAlign: 'left', marginBottom: '24px' }}>
            <span className="sub-rotulo">ARQUITETURA & MÓDULOS</span>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Layers size={24} color="var(--ciano)" /> Por dentro do CashPulse
            </h2>
          </div>

          <div
            style={{
              background: 'var(--fundo-card)',
              border: '1px solid var(--borda)',
              borderRadius: '20px',
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px',
              alignItems: 'center'
            }}
          >
            <div>{atual.renderVisual()}</div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10b981', letterSpacing: '0.8px' }}>
                  {atual.tag}
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={slideAnterior}
                    aria-label="Slide anterior"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      borderRadius: '8px',
                      width: '34px',
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={proximoSlide}
                    aria-label="Próximo slide"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      borderRadius: '8px',
                      width: '34px',
                      height: '34px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', color: '#fff' }}>{atual.titulo}</h3>
              <p style={{ color: 'var(--ciano)', fontSize: '0.95rem', fontWeight: 600, marginBottom: '14px' }}>
                {atual.subtitulo}
              </p>
              <p style={{ color: 'var(--texto-suave)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '18px' }}>
                {atual.descricaoCurta}
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', padding: 0 }}>
                {atual.destaques.map((d, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--texto-suave)' }}>
                    <CheckCircle2 size={16} color="#10b981" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Caixa de Feedback */}
        <FeedbackSection appId="cashpulse" appName="CashPulse" corTema="#10b981" />
      </main>
    </>
  );
};
