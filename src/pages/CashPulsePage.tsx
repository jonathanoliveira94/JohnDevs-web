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
  Layers,
  Calendar,
  ShieldCheck,
  Play,
  RotateCcw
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

interface ContaFixa {
  id: string;
  nome: string;
  vencimento: string;
  valor: number;
  pago: boolean;
}

interface RateioPessoa {
  id: string;
  pessoa: string;
  valor: number;
  isTitular?: boolean;
  pago: boolean;
}

interface CartaoDemo {
  id: string;
  nome: string;
  vencimento: string;
  cor: string;
  rateio: RateioPessoa[];
}

const CONTAS_INICIAIS: ContaFixa[] = [
  { id: 'energia', nome: 'Energia Elétrica', vencimento: 'Dia 05', valor: 240, pago: true },
  { id: 'internet', nome: 'Internet Fibra', vencimento: 'Dia 12', valor: 129.9, pago: true },
  { id: 'seguro', nome: 'Seguro Auto', vencimento: 'Dia 20', valor: 210, pago: false },
  { id: 'condominio', nome: 'Condomínio', vencimento: 'Dia 10', valor: 480, pago: true },
  { id: 'celular', nome: 'Plano Celular', vencimento: 'Dia 25', valor: 89.9, pago: false }
];

const CARTOES_INICIAIS: CartaoDemo[] = [
  {
    id: 'nubank',
    nome: 'Nubank',
    vencimento: 'Dia 10',
    cor: '#a855f7',
    rateio: [
      { id: 'voce', pessoa: 'Você', valor: 1560, isTitular: true, pago: true },
      { id: 'luis', pessoa: 'Luis', valor: 540, pago: false },
      { id: 'diogo', pessoa: 'Diogo', valor: 350, pago: true }
    ]
  },
  {
    id: 'itau',
    nome: 'Itaú Click',
    vencimento: 'Dia 18',
    cor: '#f97316',
    rateio: [
      { id: 'voce', pessoa: 'Você', valor: 920, isTitular: true, pago: false },
      { id: 'luis', pessoa: 'Luis', valor: 310, pago: false },
      { id: 'diogo', pessoa: 'Diogo', valor: 240, pago: false }
    ]
  }
];

const formatarBRL = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const CashPulsePage: React.FC = () => {
  const [slideAtual, setSlideAtual] = useState<number>(0);
  const [abaDemo, setAbaDemo] = useState<'dashboard' | 'cartoes' | 'contas'>('dashboard');
  const [contas, setContas] = useState<ContaFixa[]>(CONTAS_INICIAIS);
  const [cartoes, setCartoes] = useState<CartaoDemo[]>(CARTOES_INICIAIS);
  const [cartaoSelecionadoId, setCartaoSelecionadoId] = useState<string>('nubank');

  const alternarContaPaga = (id: string) => {
    setContas((prev) => prev.map((c) => (c.id === id ? { ...c, pago: !c.pago } : c)));
  };

  const alternarRateioPago = (cartaoId: string, pessoaId: string) => {
    setCartoes((prev) =>
      prev.map((cartao) =>
        cartao.id === cartaoId
          ? {
              ...cartao,
              rateio: cartao.rateio.map((r) => (r.id === pessoaId ? { ...r, pago: !r.pago } : r))
            }
          : cartao
      )
    );
  };

  const resetarDemo = () => {
    setContas(CONTAS_INICIAIS);
    setCartoes(CARTOES_INICIAIS);
    setCartaoSelecionadoId('nubank');
  };

  const totalContasPagas = contas.filter((c) => c.pago).reduce((acc, c) => acc + c.valor, 0);
  const totalContasPendentes = contas.filter((c) => !c.pago).reduce((acc, c) => acc + c.valor, 0);

  const totalCartoesSuaPartePaga = cartoes
    .flatMap((c) => c.rateio)
    .filter((r) => r.isTitular && r.pago)
    .reduce((acc, r) => acc + r.valor, 0);

  const totalCartoesSuaPartePendente = cartoes
    .flatMap((c) => c.rateio)
    .filter((r) => r.isTitular && !r.pago)
    .reduce((acc, r) => acc + r.valor, 0);

  const totalPago = totalContasPagas + totalCartoesSuaPartePaga;
  const saldoRestante = totalContasPendentes + totalCartoesSuaPartePendente;
  const aReceberTerceiros = cartoes
    .flatMap((c) => c.rateio)
    .filter((r) => !r.isTitular && !r.pago)
    .reduce((acc, r) => acc + r.valor, 0);

  const totalCartoesGeral = cartoes
    .flatMap((c) => c.rateio)
    .filter((r) => r.isTitular)
    .reduce((acc, r) => acc + r.valor, 0);
  const totalContasGeral = contas.reduce((acc, c) => acc + c.valor, 0);
  const totalTerceirosGeral = cartoes
    .flatMap((c) => c.rateio)
    .filter((r) => !r.isTitular)
    .reduce((acc, r) => acc + r.valor, 0);
  const somaCategorias = totalCartoesGeral + totalContasGeral + totalTerceirosGeral || 1;

  const pctCartoes = Math.round((totalCartoesGeral / somaCategorias) * 100);
  const pctContas = Math.round((totalContasGeral / somaCategorias) * 100);
  const pctTerceiros = Math.max(0, 100 - pctCartoes - pctContas);

  const cartaoAtivo = cartoes.find((c) => c.id === cartaoSelecionadoId) || cartoes[0];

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

        {/* Demo Interativa ao Vivo */}
        <section>
          <div className="secao-titulo" style={{ textAlign: 'left', marginBottom: '24px' }}>
            <span className="sub-rotulo">EXPERIMENTE AGORA</span>
            <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Play size={22} color="#10b981" /> Demo Interativa ao Vivo
            </h2>
            <p style={{ color: 'var(--texto-suave)', marginTop: '8px', maxWidth: '680px' }}>
              Teste o fluxo do CashPulse diretamente no navegador: alterne contas fixas entre Pago e Pendente, gerencie o rateio dos cartões e veja o Dashboard recalcular tudo em tempo real.
            </p>
          </div>

          <div
            style={{
              background: '#090d16',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.4)'
            }}
          >
            {/* Barra superior da Demo */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                paddingBottom: '18px',
                marginBottom: '20px',
                borderBottom: '1px solid rgba(255,255,255,0.08)'
              }}
            >
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[
                  { id: 'dashboard' as const, label: 'Dashboard', icone: PieChart },
                  { id: 'cartoes' as const, label: 'Cartões & Rateio', icone: CreditCard },
                  { id: 'contas' as const, label: 'Contas Fixas', icone: Receipt }
                ].map((aba) => {
                  const Icone = aba.icone;
                  const ativa = abaDemo === aba.id;
                  return (
                    <button
                      key={aba.id}
                      onClick={() => setAbaDemo(aba.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '9px 16px',
                        borderRadius: '10px',
                        border: ativa ? '1px solid rgba(16, 185, 129, 0.5)' : '1px solid rgba(255,255,255,0.08)',
                        background: ativa ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255,255,255,0.03)',
                        color: ativa ? '#34d399' : '#cbd5e1',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        cursor: 'pointer'
                      }}
                    >
                      <Icone size={16} />
                      {aba.label}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={resetarDemo}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'transparent',
                  color: '#94a3b8',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={14} /> Resetar dados
              </button>
            </div>

            {/* Aba Dashboard */}
            {abaDemo === 'dashboard' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div style={{ background: '#111827', borderRadius: '14px', padding: '16px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>Total Pago</div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#34d399' }}>{formatarBRL(totalPago)}</div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '4px' }}>Contas + sua parte quitada</div>
                  </div>
                  <div style={{ background: '#111827', borderRadius: '14px', padding: '16px', border: '1px solid rgba(250, 204, 21, 0.2)' }}>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>Saldo Restante</div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#facc15' }}>{formatarBRL(saldoRestante)}</div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '4px' }}>Pendente no mês</div>
                  </div>
                  <div style={{ background: '#111827', borderRadius: '14px', padding: '16px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '6px' }}>A Receber de Terceiros</div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#38bdf8' }}>{formatarBRL(aReceberTerceiros)}</div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '4px' }}>Rateio pendente nos cartões</div>
                  </div>
                </div>

                <div style={{ background: '#111827', borderRadius: '14px', padding: '18px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 700, marginBottom: '14px' }}>
                    Distribuição por Categoria
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { nome: 'Cartões de Crédito (Sua parte)', valor: totalCartoesGeral, pct: pctCartoes, cor: '#10b981' },
                      { nome: 'Contas Fixas & Seguros', valor: totalContasGeral, pct: pctContas, cor: '#38bdf8' },
                      { nome: 'Rateio Terceiros', valor: totalTerceirosGeral, pct: pctTerceiros, cor: '#a855f7' }
                    ].map((cat) => (
                      <div key={cat.nome}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#cbd5e1', marginBottom: '5px' }}>
                          <span>{cat.nome}</span>
                          <span style={{ fontWeight: 700 }}>
                            {formatarBRL(cat.valor)} ({cat.pct}%)
                          </span>
                        </div>
                        <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                          <div style={{ width: `${cat.pct}%`, height: '100%', background: cat.cor, borderRadius: '999px', transition: 'width 0.25s ease' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Aba Cartões & Rateio */}
            {abaDemo === 'cartoes' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {cartoes.map((c) => {
                    const selecionado = c.id === cartaoAtivo.id;
                    const totalCartao = c.rateio.reduce((acc, r) => acc + r.valor, 0);
                    return (
                      <button
                        key={c.id}
                        onClick={() => setCartaoSelecionadoId(c.id)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '12px',
                          border: selecionado ? `1px solid ${c.cor}` : '1px solid rgba(255,255,255,0.08)',
                          background: selecionado ? 'rgba(255,255,255,0.08)' : '#111827',
                          color: '#f8fafc',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{c.nome}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                          {c.vencimento} • {formatarBRL(totalCartao)}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {cartaoAtivo.rateio.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: '#111827',
                        borderRadius: '12px',
                        padding: '12px 14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px',
                        border: '1px solid rgba(255,255,255,0.06)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Users size={16} color={item.isTitular ? '#10b981' : '#38bdf8'} />
                        <div>
                          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f8fafc' }}>{item.pessoa}</div>
                          <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                            {item.isTitular ? 'Sua parte na fatura' : 'Rateio de terceiro'}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#e2e8f0' }}>
                          {formatarBRL(item.valor)}
                        </span>
                        <button
                          onClick={() => alternarRateioPago(cartaoAtivo.id, item.id)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '999px',
                            border: 'none',
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            background: item.pago ? 'rgba(16, 185, 129, 0.18)' : 'rgba(250, 204, 21, 0.18)',
                            color: item.pago ? '#34d399' : '#facc15'
                          }}
                        >
                          {item.pago ? 'Pago' : 'Pendente'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Aba Contas Fixas */}
            {abaDemo === 'contas' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {contas.map((conta) => (
                  <div
                    key={conta.id}
                    style={{
                      background: '#111827',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '10px',
                      border: '1px solid rgba(255,255,255,0.06)'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f8fafc' }}>{conta.nome}</div>
                      <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>Vencimento: {conta.vencimento}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#e2e8f0' }}>
                        {formatarBRL(conta.valor)}
                      </span>
                      <button
                        onClick={() => alternarContaPaga(conta.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '999px',
                          border: 'none',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          background: conta.pago ? 'rgba(16, 185, 129, 0.18)' : 'rgba(250, 204, 21, 0.18)',
                          color: conta.pago ? '#34d399' : '#facc15'
                        }}
                      >
                        {conta.pago ? 'Pago' : 'Pendente'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Caixa de Feedback */}
        <FeedbackSection appId="cashpulse" appName="CashPulse" corTema="#10b981" />
      </main>
    </>
  );
};
