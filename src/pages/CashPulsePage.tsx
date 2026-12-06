import React, { useState } from 'react';
import {
  Wallet,
  CreditCard,
  Receipt,
  CheckCircle2,
  Clock,
  Layers,
  Users,
  RotateCcw,
  TrendingUp,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { FeedbackSection } from '../components/FeedbackSection';

interface RateioPessoa {
  pessoa: string;
  valor: number;
  isTitular?: boolean;
}

interface ItemFinanceiro {
  id: string;
  nome: string;
  tipo: 'cartao' | 'conta';
  vencimento: string;
  cor: string;
  valor: number;
  pago: boolean;
  rateio?: RateioPessoa[];
}

const RENDA_INICIAL = 6500;

const ITENS_INICIAIS: ItemFinanceiro[] = [
  {
    id: 'nubank',
    nome: 'Nubank Ultravioleta',
    tipo: 'cartao',
    vencimento: 'Dia 10',
    cor: '#a855f7',
    valor: 2450,
    pago: true,
    rateio: [
      { pessoa: 'Você', valor: 1560, isTitular: true },
      { pessoa: 'Luis', valor: 540 },
      { pessoa: 'Diogo', valor: 350 }
    ]
  },
  {
    id: 'inter',
    nome: 'Banco Inter Black',
    tipo: 'cartao',
    vencimento: 'Dia 15',
    cor: '#f97316',
    valor: 1320,
    pago: false,
    rateio: [
      { pessoa: 'Você', valor: 890, isTitular: true },
      { pessoa: 'Luis', valor: 430 }
    ]
  },
  {
    id: 'picpay',
    nome: 'PicPay Card',
    tipo: 'cartao',
    vencimento: 'Dia 22',
    cor: '#10b981',
    valor: 640,
    pago: false,
    rateio: [
      { pessoa: 'Você', valor: 400, isTitular: true },
      { pessoa: 'Diogo', valor: 240 }
    ]
  },
  {
    id: 'aluguel',
    nome: 'Aluguel + Condomínio',
    tipo: 'conta',
    vencimento: 'Dia 05',
    cor: '#38bdf8',
    valor: 1850,
    pago: true
  },
  {
    id: 'seguro',
    nome: 'Seguro Auto',
    tipo: 'conta',
    vencimento: 'Dia 20',
    cor: '#facc15',
    valor: 280,
    pago: false
  }
];

const formatarBRL = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const CashPulsePage: React.FC = () => {
  const [rendaMensal, setRendaMensal] = useState<number>(RENDA_INICIAL);
  const [itens, setItens] = useState<ItemFinanceiro[]>(ITENS_INICIAIS);

  const alternarPago = (id: string) => {
    setItens((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pago: !item.pago } : item))
    );
  };

  const atualizarValor = (id: string, novoValorStr: string) => {
    const parsed = parseFloat(novoValorStr.replace(',', '.'));
    const valorValido = isNaN(parsed) || parsed < 0 ? 0 : parsed;

    setItens((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (!item.rateio || item.valor === 0) {
          return { ...item, valor: valorValido };
        }
        const fator = valorValido / item.valor;
        return {
          ...item,
          valor: valorValido,
          rateio: item.rateio.map((r) => ({
            ...r,
            valor: Math.round(r.valor * fator * 100) / 100
          }))
        };
      })
    );
  };

  const resetarDemo = () => {
    setRendaMensal(RENDA_INICIAL);
    setItens(ITENS_INICIAIS);
  };

  const totalComprometido = itens.reduce((acc, item) => acc + item.valor, 0);
  const totalPago = itens
    .filter((item) => item.pago)
    .reduce((acc, item) => acc + item.valor, 0);
  const saldoLivre = rendaMensal - totalComprometido;

  const aReceberTerceiros = itens.reduce((acc, item) => {
    if (!item.rateio) return acc;
    const somaTerceiros = item.rateio
      .filter((r) => !r.isTitular)
      .reduce((s, r) => s + r.valor, 0);
    return acc + somaTerceiros;
  }, 0);

  return (
    <>
      <header className="pagina-cabecalho">
        <div className="badge-categoria">
          <Wallet size={16} /> Web App • Finanças Pessoais
        </div>
        <h1>
          Cash<span style={{ color: '#10b981' }}>Pulse</span>
        </h1>
        <p>
          Controle financeiro pessoal com gestão de cartões, contas fixas, rateio por pessoa e previsão de saldo livre em tempo real.
        </p>
      </header>

      <main className="conteudo-container">
        {/* Destaque */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            marginBottom: '50px',
            alignItems: 'center'
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '14px' }}>
              Clareza total sobre sua renda e faturas
            </h2>
            <p style={{ color: 'var(--texto-suave)', marginBottom: '16px', fontSize: '1.05rem' }}>
              O <strong>CashPulse</strong> foi projetado para eliminar planilhas complexas. Acompanhe o quanto da sua renda já está comprometido, o que já foi pago no mês e quanto ainda vai sobrar livre.
            </p>
            <p style={{ color: 'var(--texto-suave)', fontSize: '1.05rem' }}>
              Com suporte nativo a <strong>rateio de cartões</strong>, você sabe exatamente quanto cada pessoa (ex: Luis, Diogo) precisa transferir para cobrir a fatura compartilhada.
            </p>
          </div>

          <div
            style={{
              background: 'var(--card)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius)',
              padding: '26px'
            }}
          >
            <h4
              style={{
                color: '#10b981',
                marginBottom: '12px',
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Layers size={20} /> Pilares do Sistema:
            </h4>
            <ul className="recursos-lista" style={{ marginBottom: 0 }}>
              <li>
                <strong>Resumo em Tempo Real:</strong> Total Comprometido, Pago e Saldo Livre
              </li>
              <li>
                <strong>Cartões & Faturas:</strong> Acompanhamento por bandeira e vencimento
              </li>
              <li>
                <strong>Rateio Inteligente:</strong> Divisão automática por pessoa com impacto no A Receber
              </li>
              <li>
                <strong>Contas Fixas:</strong> Controle rápido de status Pago / Pendente
              </li>
              <li>
                <strong>Interface Dark Emerald:</strong> Foco visual limpo e sem distrações
              </li>
            </ul>
          </div>
        </section>

        {/* Demo Interativa Fiel ao CashPulse */}
        <section style={{ marginBottom: '60px' }}>
          <div className="secao-titulo" style={{ textAlign: 'left', marginBottom: '20px' }}>
            <span className="sub-rotulo">EXPERIMENTE AO VIVO</span>
            <h2 style={{ fontSize: '1.8rem' }}>Demo Interativa do CashPulse</h2>
            <p style={{ color: 'var(--texto-suave)' }}>
              Edite sua renda mensal, altere valores das faturas ou marque contas como pagas para ver os cálculos em tempo real:
            </p>
          </div>

          {/* Janela/Frame estilizada como o CashPulse real */}
          <div
            style={{
              background: '#020617',
              border: '1px solid #1e293b',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65), 0 0 30px rgba(16, 185, 129, 0.08)'
            }}
          >
            {/* Header do App CashPulse */}
            <div
              style={{
                background: '#0f172a',
                borderBottom: '1px solid #1e293b',
                padding: '16px 24px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src="/assets/cashpulse-logo.jpg"
                  alt="CashPulse Logo"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    objectFit: 'cover',
                    border: '1px solid rgba(16, 185, 129, 0.4)'
                  }}
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>
                      CashPulse
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#10b981',
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        padding: '3px 10px',
                        borderRadius: '999px'
                      }}
                    >
                      <ShieldCheck size={12} /> BRL • Sincronizado
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                    Painel Financeiro Mensal
                  </span>
                </div>
              </div>

              {/* Input Editável de Renda Mensal + Botão Resetar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#020617',
                    border: '1px solid #1e293b',
                    borderRadius: '14px',
                    padding: '8px 14px'
                  }}
                >
                  <Wallet size={16} color="#10b981" />
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                    Renda Mensal:
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>R$</span>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={rendaMensal}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setRendaMensal(isNaN(val) || val < 0 ? 0 : val);
                      }}
                      aria-label="Renda Mensal"
                      style={{
                        width: '92px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid rgba(16, 185, 129, 0.4)',
                        color: '#f8fafc',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        outline: 'none',
                        padding: '2px 4px'
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={resetarDemo}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#1e293b',
                    color: '#e2e8f0',
                    border: '1px solid #334155',
                    borderRadius: '14px',
                    padding: '9px 14px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <RotateCcw size={14} /> Resetar Demo
                </button>
              </div>
            </div>

            {/* Corpo Interno do CashPulse */}
            <div style={{ padding: '24px' }}>
              {/* 3 Cards de Resumo Financeiro */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '16px',
                  marginBottom: '24px'
                }}
              >
                {/* Total Comprometido */}
                <div
                  style={{
                    background: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '16px',
                    padding: '18px 20px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600 }}>
                      Total Comprometido
                    </span>
                    <Receipt size={18} color="#94a3b8" />
                  </div>
                  <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#f8fafc' }}>
                    {formatarBRL(totalComprometido)}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                    {rendaMensal > 0
                      ? `${Math.round((totalComprometido / rendaMensal) * 100)}% da renda mensal`
                      : 'Defina uma renda mensal'}
                  </div>
                </div>

                {/* Pago até agora */}
                <div
                  style={{
                    background: '#0f172a',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '16px',
                    padding: '18px 20px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600 }}>
                      Pago até agora
                    </span>
                    <CheckCircle2 size={18} color="#10b981" />
                  </div>
                  <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#10b981' }}>
                    {formatarBRL(totalPago)}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                    {itens.filter((i) => i.pago).length} de {itens.length} itens quitados
                  </div>
                </div>

                {/* Saldo Livre */}
                <div
                  style={{
                    background: '#0f172a',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    borderRadius: '16px',
                    padding: '18px 20px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600 }}>
                      Saldo Livre
                    </span>
                    <TrendingUp size={18} color="#38bdf8" />
                  </div>
                  <div
                    style={{
                      fontSize: '1.55rem',
                      fontWeight: 800,
                      color: saldoLivre >= 0 ? '#38bdf8' : '#f87171'
                    }}
                  >
                    {formatarBRL(saldoLivre)}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                    + {formatarBRL(aReceberTerceiros)} a receber de rateios
                  </div>
                </div>
              </div>

              {/* Cabeçalho da Lista + Badge A Receber */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CreditCard size={18} color="#10b981" />
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f8fafc', margin: 0 }}>
                    Cartões & Contas Fixas
                  </h3>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    borderRadius: '999px',
                    padding: '5px 12px',
                    fontSize: '0.8rem',
                    color: '#34d399',
                    fontWeight: 600
                  }}
                >
                  <Users size={14} /> A Receber (Rateios): {formatarBRL(aReceberTerceiros)}
                </div>
              </div>

              {/* Lista Interativa de Cartões & Contas Fixas */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {itens.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: '#0f172a',
                      border: '1px solid #1e293b',
                      borderRadius: '16px',
                      padding: '16px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14px'
                      }}
                    >
                      {/* Identificação do Item */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '210px' }}>
                        <span
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            background: item.cor,
                            boxShadow: `0 0 10px ${item.cor}`,
                            flexShrink: 0
                          }}
                        />
                        <div>
                          <div style={{ fontSize: '0.98rem', fontWeight: 700, color: '#f8fafc' }}>
                            {item.nome}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                            {item.tipo === 'cartao' ? 'Cartão de Crédito' : 'Conta Fixa'} • Vencimento {item.vencimento}
                          </div>
                        </div>
                      </div>

                      {/* Controles: Valor Editável + Botão Pago/Pendente */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: '#020617',
                            border: '1px solid #1e293b',
                            borderRadius: '12px',
                            padding: '6px 12px'
                          }}
                        >
                          <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600 }}>R$</span>
                          <input
                            type="number"
                            min={0}
                            step={10}
                            value={item.valor}
                            onChange={(e) => atualizarValor(item.id, e.target.value)}
                            aria-label={`Valor de ${item.nome}`}
                            style={{
                              width: '84px',
                              background: 'transparent',
                              border: 'none',
                              color: '#f8fafc',
                              fontSize: '0.95rem',
                              fontWeight: 700,
                              outline: 'none'
                            }}
                          />
                        </div>

                        <button
                          onClick={() => alternarPago(item.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 14px',
                            borderRadius: '12px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            border: item.pago
                              ? '1px solid rgba(16, 185, 129, 0.4)'
                              : '1px solid rgba(250, 204, 21, 0.35)',
                            background: item.pago
                              ? 'rgba(16, 185, 129, 0.15)'
                              : 'rgba(250, 204, 21, 0.1)',
                            color: item.pago ? '#10b981' : '#facc15',
                            transition: 'all 0.2s'
                          }}
                        >
                          {item.pago ? (
                            <>
                              <CheckCircle2 size={14} /> Pago
                            </>
                          ) : (
                            <>
                              <Clock size={14} /> Pendente
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Rateio por Pessoa (para cartões) */}
                    {item.rateio && item.rateio.length > 0 && (
                      <div
                        style={{
                          borderTop: '1px solid #1e293b',
                          paddingTop: '10px',
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginRight: '4px' }}>
                          Rateio:
                        </span>
                        {item.rateio.map((r) => (
                          <span
                            key={r.pessoa}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '0.78rem',
                              padding: '4px 10px',
                              borderRadius: '999px',
                              background: r.isTitular
                                ? 'rgba(56, 189, 248, 0.1)'
                                : 'rgba(16, 185, 129, 0.1)',
                              border: r.isTitular
                                ? '1px solid rgba(56, 189, 248, 0.25)'
                                : '1px solid rgba(16, 185, 129, 0.25)',
                              color: r.isTitular ? '#38bdf8' : '#34d399',
                              fontWeight: 600
                            }}
                          >
                            <Sparkles size={11} />
                            {r.pessoa}: {formatarBRL(r.valor)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Caixa de Feedback Híbrida */}
        <FeedbackSection appId="cashpulse" appName="CashPulse" corTema="#10b981" />
      </main>
    </>
  );
};
