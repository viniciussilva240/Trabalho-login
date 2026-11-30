'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [hackerVisible, setHackerVisible] = useState(true);
  const [hackerText, setHackerText] = useState('');
  const dockRef = useRef(null);

  // ── Hacker intro animation ──────────────────────────────
  const HACKER_FULL = 'hacked by vini506744';
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!<>';

  useEffect(() => {
    let frame = 0;
    const total = HACKER_FULL.length;
    const interval = setInterval(() => {
      frame++;
      const revealed = Math.min(Math.floor(frame / 3), total);
      const scrambled = Array.from({ length: total }, (_, i) => {
        if (i < revealed) return HACKER_FULL[i];
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join('');
      setHackerText(scrambled);
      if (revealed >= total) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const dockElem = dockRef.current;
    if (!dockElem) return;
    const handleWheel = (e) => {
      if (e.deltaY !== 0) { e.preventDefault(); dockElem.scrollLeft += e.deltaY; }
    };
    dockElem.addEventListener('wheel', handleWheel, { passive: false });
    return () => dockElem.removeEventListener('wheel', handleWheel);
  }, [mounted]);

  const routeCategories = [
    {
      name: 'Autenticação', icon: '🔐', color: '#ec4899',
      routes: [
        { method: 'POST', path: '/api/auth/login', desc: 'Realiza o login e cria a sessão (cookie + Bearer token)' },
        { method: 'GET', path: '/api/auth/me', desc: 'Valida a sessão atual do usuário' },
        { method: 'POST', path: '/api/auth/me', desc: 'Faz o logout (remove a sessão atual)' },
        { method: 'POST', path: '/api/test-senha', desc: 'Verifica o hash e a força de uma senha específica' }
      ]
    },
    {
      name: 'Usuários e Perfil', icon: '👥', color: '#8b5cf6',
      routes: [
        { method: 'GET', path: '/api/usuarios', desc: 'Lista de todos os usuários do sistema (Gestão)' },
        { method: 'POST', path: '/api/usuarios', desc: 'Cadastro de um novo usuário geral' },
        { method: 'GET', path: '/api/usuarios/[id]', desc: 'Exibe informações de um usuário pelo ID' },
        { method: 'PUT', path: '/api/usuarios/[id]', desc: 'Atualiza dados básicos de um usuário' },
        { method: 'DELETE', path: '/api/usuarios/[id]', desc: 'Deleta um usuário do sistema permanentemente' },
        { method: 'POST', path: '/api/create-user', desc: 'Endpoint direto para criação de conta de cliente' },
        { method: 'GET', path: '/api/users/profile', desc: 'Retorna somente o perfil ativo do usuário logado' },
        { method: 'PUT', path: '/api/users/profile', desc: 'Atualiza detalhes do perfil pessoal do usuário logado' },
        { method: 'GET', path: '/api/users/avatar', desc: 'Retorna a URL do avatar do usuário' },
        { method: 'POST', path: '/api/users/avatar', desc: 'Upload de foto de perfil (Multipart)' },
        { method: 'DELETE', path: '/api/users/avatar', desc: 'Apaga a foto de perfil do sistema' }
      ]
    },
    {
      name: 'Endereços e Geofencing', icon: '📍', color: '#3b82f6',
      routes: [
        { method: 'GET', path: '/api/enderecos', desc: 'Lista os endereços salvos pelo usuário' },
        { method: 'POST', path: '/api/enderecos', desc: 'Registra um novo endereço de entrega' },
        { method: 'PUT', path: '/api/enderecos/[id]', desc: 'Altera os dados do endereço' },
        { method: 'DELETE', path: '/api/enderecos/[id]', desc: 'Deleta o endereço' },
        { method: 'GET', path: '/api/cep?cep=', desc: 'Busca as informações completas a partir de um CEP (?cep=)' }
      ]
    },
    {
      name: 'Produtos e Cardápio', icon: '🍔', color: '#f59e0b',
      routes: [
        { method: 'GET', path: '/api/categorias', desc: 'Lista as categorias do cardápio' },
        { method: 'POST', path: '/api/categorias', desc: 'Cria uma nova categoria no sistema' },
        { method: 'GET', path: '/api/produtos', desc: 'Lista todos os itens disponíveis no cardápio' },
        { method: 'POST', path: '/api/produtos', desc: 'Adiciona um novo produto ao estoque (somente admin)' },
        { method: 'GET', path: '/api/produtos/[id]', desc: 'Traz detalhes, fotos e preço de um produto selecionado' },
        { method: 'PUT', path: '/api/produtos/[id]', desc: 'Modifica um produto' },
        { method: 'DELETE', path: '/api/produtos/[id]', desc: 'Remove um item do cardápio' },
        { method: 'GET', path: '/api/combos', desc: 'Lista todos os combos promocionais ativos' },
        { method: 'GET', path: '/api/search', desc: 'Busca e filtro textual no catálogo' },
        { method: 'GET', path: '/api/produtos-structure', desc: 'Verifica a estrutura das colunas e metadata' }
      ]
    },
    {
      name: 'Sabores e Medidas', icon: '🍕', color: '#ef4444',
      routes: [
        { method: 'GET', path: '/api/ingredientes', desc: 'Lista todos os ingredientes individuais do banco' },
        { method: 'POST', path: '/api/ingredientes', desc: 'Registra novo ingrediente' },
        { method: 'GET', path: '/api/massas', desc: 'Lista todos os tipos de massas customizáveis' },
        { method: 'POST', path: '/api/massas', desc: 'Registra novo tipo de massa' },
        { method: 'GET', path: '/api/bordas', desc: 'Lista todos os tipos de bordas recheadas' },
        { method: 'POST', path: '/api/bordas', desc: 'Registra nova variação de borda' },
        { method: 'GET', path: '/api/sabores', desc: 'Puxa todo o catálogo de sabores de pizza' },
        { method: 'POST', path: '/api/sabores', desc: 'Define os componentes e preço de um novo sabor' },
        { method: 'GET', path: '/api/sabores/[id]', desc: 'Traz informações isoladas do sabor selecionado' },
        { method: 'PUT', path: '/api/sabores/[id]', desc: 'Atualiza nome, descrição ou ingredientes do sabor' },
        { method: 'DELETE', path: '/api/sabores/[id]', desc: 'Remove um sabor do catálogo' },
        { method: 'GET', path: '/api/sabores-structure', desc: 'Validação da tabela no banco de dados' },
        { method: 'GET', path: '/api/tamanhos', desc: 'Lista todos os tamanhos (Ex: P, M, G, Maracanã)' },
        { method: 'POST', path: '/api/tamanhos', desc: 'Cria configuração e coeficientes de um tamanho novo' },
        { method: 'PUT', path: '/api/tamanhos/[id]', desc: 'Atualiza metragens e preço base do tamanho' },
        { method: 'DELETE', path: '/api/tamanhos/[id]', desc: 'Exclui o tamanho da estrutura de cálculos' }
      ]
    },
    {
      name: 'Pedidos e Logística', icon: '📦', color: '#10b981',
      routes: [
        { method: 'GET', path: '/api/carrinho', desc: 'Resgata os itens do carrinho na sessão atual' },
        { method: 'POST', path: '/api/carrinho', desc: 'Adiciona itens diretamente ao BD do carrinho' },
        { method: 'DELETE', path: '/api/carrinho', desc: 'Esvazia o carrinho de compras' },
        { method: 'GET', path: '/api/entrega', desc: 'Lista as entregas despachadas (App Entregador)' },
        { method: 'POST', path: '/api/entrega/atualizar-localizacao', desc: 'Sync de Background GPS do motoboy' },
        { method: 'GET', path: '/api/tracking/[pedidoId]', desc: 'Tracking GeoLocalizado dinâmico do motoboy' },
        { method: 'GET', path: '/api/tempo_entrega', desc: 'Calcula tempo estimado de entrega baseado na fila ativa' },
        { method: 'GET', path: '/api/avaliacoes', desc: 'Lista avaliações públicas recentes' },
        { method: 'GET', path: '/api/avaliacoes/top', desc: 'Lista as Top 5 avaliações em destaque' },
        { method: 'POST', path: '/api/avaliacoes', desc: 'Atribui estrelas e comentário em delivery recebido' },
        { method: 'GET', path: '/api/pedidos', desc: 'Puxa todo o histórico de pedidos' },
        { method: 'POST', path: '/api/pedidos', desc: 'Recebe o payload do carrinho e cria o Pedido Oficial' },
        { method: 'GET', path: '/api/pedidos/favoritos', desc: 'Retorna o item mais pedido pelo usuário logado' },
        { method: 'GET', path: '/api/pedidos/[id]', desc: 'Ver os status, itens e andamento do pedido pelo seu ID' },
        { method: 'PUT', path: '/api/pedidos/[id]', desc: 'Muda status do Pedido (Ex: preparando -> saiu_entrega)' },
        { method: 'POST', path: '/api/calculate', desc: 'Calcula todo o preço no carrinho de acordo com regras e frete' }
      ]
    },
    {
      name: 'Negócios e Integrações', icon: '💰', color: '#14b8a6',
      routes: [
        { method: 'POST', path: '/api/pagamentos', desc: 'Gera Copia e Cola PIX / Checkout simulado' },
        { method: 'GET', path: '/api/fidelidade', desc: 'Retorna a carteira em Pizzacoins gerada pelas regras' },
        { method: 'GET', path: '/api/recompensas', desc: 'Lista recompensas de fidelidade ativas para resgate' },
        { method: 'GET', path: '/api/resgates', desc: 'Lista histórico de recompensas resgatadas pelo usuário' },
        { method: 'POST', path: '/api/resgates', desc: 'Resgata uma recompensa usando TopCoins' },
        { method: 'GET', path: '/api/notificacoes', desc: 'Lista notificações do usuário logado' },
        { method: 'PUT', path: '/api/notificacoes', desc: 'Marca todas as notificações do usuário como lidas' },
        { method: 'GET', path: '/api/caixa', desc: 'Consulta turnos de caixa abertos/fechados (Admin/Gerente)' },
        { method: 'POST', path: '/api/caixa', desc: 'Abre um novo turno de caixa (Admin/Gerente)' },
        { method: 'PATCH', path: '/api/caixa', desc: 'Fecha turno de caixa com totais por pagamento' },
        { method: 'GET', path: '/api/configuracoes/loja', desc: 'Lógica mestre: retorna se a loja atende (aberta/fechada)' },
        { method: 'GET', path: '/api/cupons', desc: 'Consulta todos os cupons disponíveis/regentes' },
        { method: 'POST', path: '/api/cupons', desc: 'Gera um código de Voucher de descontos' },
        { method: 'POST', path: '/api/cupons/validate', desc: 'Valida elegibilidade, validade e limite de uso de um cupom' },
        { method: 'GET', path: '/api/cupons/[id]', desc: 'Verifica detalhes de um cupom específico' },
        { method: 'POST', path: '/api/ai/chat', desc: 'Garçom Virtual / Assistente IA (Gemini + fallback Groq)' },
        { method: 'POST', path: '/api/notify', desc: 'Gatilho manual para disparo de notificações' },
        { method: 'POST', path: '/api/webhooks', desc: 'Registra webhooks de eventos da loja' }
      ]
    },
    {
      name: 'DB', icon: '⚙️', color: '#64748b',
      routes: [
        { method: 'GET', path: '/api/backup', desc: 'Gerencia backups do banco MySQL atual' },
        { method: 'GET', path: '/api/optimizer', desc: 'Rotinas internas de otimização de índices no server' },
        { method: 'GET', path: '/api/database-structure', desc: 'Mapeia e retorna listagem de tabelas e colunas do App' },
        { method: 'GET', path: '/api/tables', desc: 'Lista tabelas brutas instaladas' },
        { method: 'GET', path: '/api/export', desc: 'Gera planilha em CSV/JSON das rotinas de balanço' },
        { method: 'GET', path: '/api/migrations', desc: 'Valida as migrações dos esquemas SQL ativos' }
      ]
    },
    {
      name: 'Diagnóstico e Tooling', icon: '🩺', color: '#cbd5e1',
      routes: [
        { method: 'GET', path: '/api/health', desc: 'HealthCheck do backend e conexão MySQL' },
        { method: 'GET', path: '/api/status', desc: 'Panorama geral do serviço, ambiente e endpoints' },
        { method: 'GET', path: '/api/ping', desc: 'Verifica a latência mínima e disponibilidade' },
        { method: 'GET', path: '/api/version', desc: 'Versão do build e dependências do package.json' },
        { method: 'GET', path: '/api/test-db', desc: 'Teste simples contra a pool do MySQL' },
        { method: 'GET', path: '/api/test-connection', desc: 'Relatório de status de conexão e URLs configuradas' },
        { method: 'GET', path: '/api/env-check', desc: 'Verificação das variáveis de ambiente (senha mascarada)' },
        { method: 'GET', path: '/api/stats', desc: 'Métricas gerais de faturamento, pedidos e sabores' },
        { method: 'GET', path: '/api/debug', desc: 'Inspeção de tabelas e colunas principais' }
      ]
    }
  ];

  const categoriesToDisplay = activeCategory === 'Todas'
    ? routeCategories
    : routeCategories.filter(cat => cat.name === activeCategory);

  const totalEndpoints = routeCategories.reduce((sum, cat) => sum + cat.routes.length, 0);

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return '#3b82f6';
      case 'POST': return '#10b981';
      case 'PUT': return '#f59e0b';
      case 'PATCH': return '#a855f7';
      case 'DELETE': return '#ef4444';
      default: return '#64748b';
    }
  };

  const parseRoutePath = (path) => {
    if (path === '/api/cep?cep=') return '/api/cep?cep=76801000';
    const base = path.startsWith('/api') ? path : '/api' + path;
    return base.replace('[id]', '1').replace('[cep]', '76801000').replace('[pedidoId]', '1');
  };

  const handleCardClick = (route) => { window.open(parseRoutePath(route.path), '_blank'); };
  const handleExplainClick = (e, route, category) => {
    e.stopPropagation();
    setSelectedRoute({ ...route, categoryColor: category.color });
  };
  const closeModal = () => setSelectedRoute(null);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div style={{
      minHeight: '100vh', color: '#f8fafc',
      fontFamily: '"Inter","Segoe UI",sans-serif',
      position: 'relative', overflowX: 'hidden',
      background: '#020408'
    }}>

      {/* ── HACKER BANNER ───────────────────────────────────── */}
      {hackerVisible && (
        <div style={{
          position: 'relative', zIndex: 100,
          background: 'linear-gradient(90deg, #000 0%, #0a0a0a 40%, #001100 60%, #000 100%)',
          borderBottom: '1px solid #00ff4133',
          padding: '10px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '12px', flexWrap: 'wrap',
          boxShadow: '0 2px 30px rgba(0,255,65,0.15)',
        }}>
          {/* left — blinking cursor + text */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{
              display: 'inline-block', width: '10px', height: '10px',
              borderRadius: '50%', background: '#00ff41',
              boxShadow: '0 0 10px #00ff41',
              animation: 'pulse 1s infinite',
            }} />
            <span style={{
              fontFamily: '"Courier New", monospace',
              fontSize: '0.9rem', letterSpacing: '3px',
              color: '#00ff41',
              textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41',
            }}>
              {hackerText}
              <span style={{ animation: 'blink 0.7s step-end infinite', color: '#00ff41' }}>█</span>
            </span>
          </div>

          {/* center — fake terminal lines */}
          <div style={{
            fontFamily: '"Courier New", monospace', fontSize: '0.72rem',
            color: '#00cc33', opacity: 0.7, letterSpacing: '1px',
            display: 'flex', gap: '20px', flexWrap: 'wrap',
          }}>
            <span style={{ color: '#ff4444' }}>[BREACH DETECTED]</span>
            <span>SYS: root@localhost</span>
            <span>IP: 192.168.{Math.floor(Math.random()*255)}.{Math.floor(Math.random()*255)}</span>
            <span style={{ color: '#ffaa00' }}>ACCESS: GRANTED</span>
          </div>

          {/* right — dismiss */}
          <button
            onClick={() => setHackerVisible(false)}
            style={{
              background: 'transparent', border: '1px solid #00ff4144',
              color: '#00ff41', padding: '4px 12px', borderRadius: '6px',
              fontFamily: '"Courier New", monospace', fontSize: '0.75rem',
              cursor: 'pointer', letterSpacing: '1px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#00ff4122'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          >
            [DISMISS]
          </button>
        </div>
      )}

      {/* ── KEYFRAMES (injected via style tag) ─────────────── */}
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.8)} }
        @keyframes floatUp {
          0%{transform:translateY(0);opacity:0.6}
          100%{transform:translateY(-100vh);opacity:0}
        }
        @keyframes blobWalk1 {
          0%{transform:translate(0,0) scale(1)}
          100%{transform:translate(10%,15%) scale(1.1)}
        }
        @keyframes blobWalk2 {
          0%{transform:translate(0,0) scale(1)}
          100%{transform:translate(-10%,-15%) scale(1.15)}
        }
        @keyframes slideDownFade {
          from{opacity:0;transform:translateY(-30px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes slideUpFade {
          from{opacity:0;transform:translateY(30px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes slideUpDock {
          from{opacity:0;transform:translateX(-50%) translateY(40px)}
          to{opacity:1;transform:translateX(-50%) translateY(0)}
        }
        @keyframes gradientFlow {
          0%{background-position:0% center}
          100%{background-position:200% center}
        }
        @keyframes floatBounce {
          0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)}
        }
        @keyframes fadeInOverlay {
          from{opacity:0} to{opacity:1}
        }
        @keyframes popupScaleIn {
          from{opacity:0;transform:scale(0.9) translateY(20px)}
          to{opacity:1;transform:scale(1) translateY(0)}
        }
        .route-card:hover {
          border-color: var(--hover-border-color) !important;
          box-shadow: 0 8px 30px var(--hover-shadow-color);
          background: var(--hover-bg) !important;
          transform: translateY(-3px);
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .route-card { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
        .dock-container::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ── AMBIENT BLOBS ───────────────────────────────────── */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '0%', left: '10%', width: '70vw', height: '70vw',
          background: 'radial-gradient(circle, rgba(239,68,68,0.12) 0%, rgba(0,0,0,0) 60%)',
          filter: 'blur(100px)', animation: 'blobWalk1 20s infinite alternate ease-in-out'
        }} />
        <div style={{
          position: 'absolute', bottom: '0%', right: '10%', width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(0,0,0,0) 60%)',
          filter: 'blur(100px)', animation: 'blobWalk2 25s infinite alternate-reverse ease-in-out'
        }} />
        {mounted && [...Array(40)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: Math.random() * 4 + 1 + 'px', height: Math.random() * 4 + 1 + 'px',
            backgroundColor: i % 2 === 0 ? '#ef4444' : '#3b82f6',
            borderRadius: '50%', bottom: '-10px', left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            animation: `floatUp ${Math.random() * 15 + 10}s linear infinite`,
            animationDelay: `${Math.random() * -20}s`,
            boxShadow: `0 0 15px ${i % 2 === 0 ? 'rgba(239,68,68,0.9)' : 'rgba(59,130,246,0.9)'}`
          }} />
        ))}
      </div>

      {/* ── MAIN ────────────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1300px', margin: '0 auto', padding: '80px 20px', paddingBottom: '160px' }}>

        <header style={{ textAlign: 'center', marginBottom: '80px', animation: 'slideDownFade 1s cubic-bezier(0.16,1,0.3,1) forwards' }}>
          <h1 style={{
            fontSize: 'clamp(3rem,6vw,5rem)', fontWeight: '800', marginBottom: '25px',
            background: 'linear-gradient(to right,#f87171,#f59e0b,#ec4899,#f87171)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            letterSpacing: '-1.5px', lineHeight: 1.1,
            animation: 'gradientFlow 5s linear infinite'
          }}>
            PizzaTop API
          </h1>
          <p style={{ fontSize: 'clamp(1.1rem,2vw,1.4rem)', color: '#cbd5e1', maxWidth: '650px', margin: '0 auto 40px', lineHeight: 1.7 }}>
            O coração digital interativo da nossa pizzaria. Clique em qualquer card para testar a rota diretamente! {totalEndpoints} endpoints mapeados.
          </p>
        </header>

        {/* Categories */}
        <div key={activeCategory} style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
          {categoriesToDisplay.map((category, index) => (
            <section key={index} style={{
              background: 'linear-gradient(145deg,rgba(30,41,59,0.4),rgba(15,23,42,0.6))',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '30px', padding: '45px',
              backdropFilter: 'blur(20px)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
              animation: 'slideUpFade 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
              animationDelay: `${index * 0.15}s`, opacity: 0
            }}>
              <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '35px', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '18px' }}>
                <span style={{ background: `linear-gradient(135deg,${category.color}40,${category.color}10)`, border: `1px solid ${category.color}40`, padding: '12px', borderRadius: '16px' }}>
                  {category.icon}
                </span>
                {category.name}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: '20px' }}>
                {category.routes.map((route, rIndex) => (
                  <div key={rIndex}
                    onClick={() => handleCardClick(route)}
                    className="route-card"
                    style={{
                      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '20px', padding: '24px', cursor: 'pointer',
                      position: 'relative', overflow: 'hidden',
                      animation: 'slideUpFade 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
                      animationDelay: `${(index * 0.1) + (rIndex * 0.08)}s`, opacity: 0,
                      '--hover-border-color': `${getMethodColor(route.method)}60`,
                      '--hover-shadow-color': `${getMethodColor(route.method)}40`,
                      '--hover-bg': 'rgba(255,255,255,0.08)'
                    }}
                  >
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: getMethodColor(route.method), borderRadius: '4px 0 0 4px' }} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px', paddingLeft: '8px' }}>
                      <span style={{ color: getMethodColor(route.method), fontWeight: '800', fontSize: '0.85rem', background: `${getMethodColor(route.method)}15`, padding: '6px 12px', borderRadius: '8px', letterSpacing: '1.5px' }}>
                        {route.method}
                      </span>
                      <button onClick={(e) => handleExplainClick(e, route, category)}
                        style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer' }}>
                        💡 Explicar
                      </button>
                    </div>
                    <div style={{ paddingLeft: '8px' }}>
                      <code style={{ color: '#f1f5f9', fontFamily: '"Courier New",monospace', fontSize: '1.05rem', fontWeight: '600', display: 'block', marginBottom: '8px' }}>
                        {route.path}
                      </code>
                      <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: 0, lineHeight: 1.6 }}>{route.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* ── DOCK ───────────────────────────────────────────── */}
      <div ref={dockRef} className="dock-container" style={{
        position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
        zIndex: 50, display: 'flex', gap: '10px', padding: '12px 20px',
        background: 'rgba(20,20,25,0.65)', backdropFilter: 'blur(30px)',
        border: '1px solid rgba(255,255,255,0.15)', borderRadius: '30px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)', maxWidth: '90vw',
        overflowX: 'auto', scrollbarWidth: 'none',
        animation: 'slideUpDock 0.8s cubic-bezier(0.16,1,0.3,1) forwards'
      }}>
        {[{ name: 'Todas', icon: '🌌' }, ...routeCategories.map(c => ({ name: c.name, icon: c.icon, color: c.color }))].map((item, idx) => (
          <button key={idx}
            onClick={() => { setActiveCategory(item.name); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{
              padding: '10px 16px', borderRadius: '20px',
              border: activeCategory === item.name ? `1px solid ${item.color ? item.color + '60' : 'rgba(255,255,255,0.3)'}` : '1px solid transparent',
              background: activeCategory === item.name ? (item.color ? `${item.color}25` : 'rgba(255,255,255,0.15)') : 'transparent',
              color: activeCategory === item.name ? '#fff' : '#94a3b8',
              fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0
            }}>
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      {/* ── MODAL ──────────────────────────────────────────── */}
      {selectedRoute && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div onClick={closeModal} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', cursor: 'pointer' }} />
          <div style={{
            position: 'relative', width: '100%', maxWidth: '700px', maxHeight: '90vh',
            background: 'rgba(20,20,25,0.85)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '24px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            backdropFilter: 'blur(40px)', overflowY: 'auto', padding: '40px',
            animation: 'popupScaleIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards'
          }}>
            <button onClick={closeModal} style={{ position: 'absolute', top: '25px', right: '25px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            <div style={{ marginBottom: '20px' }}>
              <span style={{ color: getMethodColor(selectedRoute.method), fontWeight: '800', background: `${getMethodColor(selectedRoute.method)}20`, padding: '6px 14px', borderRadius: '10px', marginRight: '12px' }}>{selectedRoute.method}</span>
              <span style={{ fontSize: '1.4rem', fontFamily: '"Courier New",monospace', fontWeight: '600' }}>{selectedRoute.path}</span>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '24px' }}>{selectedRoute.desc}</p>
            <div style={{ background: '#0d1117', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
              <div style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '8px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></span>
              </div>
              <pre style={{ margin: 0, padding: '20px', overflowX: 'auto', color: '#e2e8f0', fontFamily: '"Courier New",monospace', fontSize: '0.9rem' }}>
{`async function call() {
  const res = await fetch('${parseRoutePath(selectedRoute.path)}', {
    method: '${selectedRoute.method}',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' }
  });
  const json = await res.json();
  console.log(json);
}
call();`}
              </pre>
            </div>
            <button onClick={() => window.open(parseRoutePath(selectedRoute.path), '_blank')}
              style={{ marginTop: '20px', background: selectedRoute.categoryColor, color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '12px', fontWeight: '600', cursor: 'pointer', fontSize: '1rem' }}>
              Atirar Ping na Rota 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
