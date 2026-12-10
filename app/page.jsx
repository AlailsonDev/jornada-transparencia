import GameLoader from "./GameLoader";

/* Página única do jogo. O HTML abaixo é a estrutura que os scripts do jogo
 * (public/js/*.js) preenchem e controlam diretamente pelo DOM. Ele é
 * renderizado uma vez e não muda pelo React, então os scripts podem
 * alterá-lo à vontade. Mantenha os ids e classes: o jogo depende deles. */
export default function Home() {
  return (
    <>
    {/* ABERTURA (antes do menu): logo do CRI + "Games Institucionais" sobre fundo branco */}
    <div id="intro" aria-hidden="true">
      <div className="intro-mark">
        <img src="assets/logos/ctrl-lab.png" alt="" />
        <div className="intro-games"><span className="ig-a">Games</span> <span className="ig-b">Institucionais</span></div>
      </div>
      <p className="intro-gate" hidden><span className="only-kbd">Clique ou pressione qualquer tecla para começar</span><span className="only-touch">Toque na tela para começar</span></p>
    </div>
    {/* Tela do jogo (Three.js desenha aqui) */}
    <canvas id="game"></canvas>
    {/* TELA INICIAL */}
    <section id="title-screen" aria-label="Tela inicial">
      <div className="title-card">
        <h1 className="game-title">
          <picture>
            <source srcSet="assets/logos/titulo.webp" type="image/webp" />
            <img src="assets/logos/titulo.png" width="1400" height="289" alt="A Jornada da Transparência" decoding="async" fetchPriority="high" />
          </picture>
        </h1>
        <p className="title-lead" id="title-lead"></p>
        <nav className="menu-list title-menu" id="title-menu" aria-label="Menu principal">
          <button className="menu-btn primary" id="btn-start"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg><span className="label-text">CARREGANDO A CIDADE…</span><span className="kbd">ENTER</span></button>
          <button className="menu-btn" id="btn-phases"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg><span>SELECIONAR FASE</span></button>
          <button className="menu-btn" id="btn-ranking"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg><span>RANKING</span></button>
          <button className="menu-btn" id="btn-howto"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.6 2.6 0 0 1 5 .9c0 1.8-2.6 2.2-2.6 4"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg><span>COMO JOGAR</span></button>
          <button className="menu-btn" id="btn-credits"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg><span>CRÉDITOS</span></button>
        </nav>
        <p className="menu-hint only-kbd"><span className="kbd">↑</span><span className="kbd">↓</span> escolher <span className="dot">·</span> <span className="kbd">ENTER</span> confirmar</p>
        <div className="title-logos" id="title-logos" aria-label="Realização"></div>
      </div>
      {/* música do menu: mostra a faixa e liga/desliga só a música */}
      <button className="panel music-chip" id="title-music" aria-pressed="true" hidden>
        <span className="music-bars" aria-hidden="true"><i></i><i></i><i></i></span>
        <span className="music-text"><b id="music-title"></b><small id="music-sub"></small></span>
        <span className="music-state" id="music-state">MÚSICA LIGADA</span>
      </button>
    </section>
    {/* COMO JOGAR */}
    <div id="howto" className="modal" hidden role="dialog" aria-modal="true" aria-labelledby="howto-title">
      <div className="modal-card howto-card">
        <div className="modal-head"><div><div className="label">Tutorial</div><h2 id="howto-title">Como jogar</h2></div><button className="btn-dlg" data-close>VOLTAR <span className="kbd">ESC</span></button></div>
        <div className="howto-grid">
          <section>
            <h3>Objetivo</h3>
            <p>Percorra a cidade e visite os <b>8 prédios</b> da jornada, na ordem. Em cada um, um servidor conta uma curiosidade sobre transparência pública e faz uma pergunta. Acerte todas e enfrente o <b>Corrupson</b> na Torre da Transparência: cada uma das <b>3 perguntas</b> que você acertar tira um pedaço da vida dele.</p>
            <h3>Em cada prédio</h3>
            <ol className="howto-steps">
              <li><b>Curiosidade</b><span>Leia a explicação do personagem.</span></li>
              <li><b>Pergunta</b><span>Escolha uma de quatro alternativas (A, B, C ou D).</span></li>
              <li><b>Resultado</b><span>Acertou: +100 pontos, mais um bônus de até 100 pela rapidez, e a próxima rua se abre. Errou: veja a explicação e tente de novo (o tempo continua correndo).</span></li>
            </ol>
            <h3 id="howto-score-title">Pontuação e ranking</h3>
            <p id="howto-score-text">O tempo de cada resposta começa quando a caixa com a pergunta aparece: <b>quanto mais rápido acertar, mais pontos</b>. No final, você digita seu nome e a pontuação entra no <b>ranking</b>.</p>
            <h3>Pela cidade</h3>
            <p>Siga a <b>seta amarela</b> no chão e o mapa. Portões vermelhos só abrem depois do prédio anterior. A cada etapa o dia avança e o clima muda.</p>
          </section>
          <section>
            <h3>Controles</h3>
            <dl className="keys-table only-touch">
              <dt><span className="kbd">JOYSTICK</span></dt><dd>Lado esquerdo da tela: arraste o dedo para andar e girar. Empurrado até a borda, corre</dd>
              <dt><span className="kbd">ARRASTAR</span></dt><dd>Lado direito da tela: girar a personagem e olhar para o céu ou para o chão</dd>
              <dt><span className="kbd">PINÇA</span></dt><dd>Dois dedos: aproximar ou afastar a câmera. Toque duplo: recentrar</dd>
              <dt><span className="kbd">PULAR</span></dt><dd>Botão redondo à direita. Perto de uma porta ou pessoa, ele vira ENTRAR ou CONVERSAR</dd>
              <dt><span className="kbd">A</span><span className="kbd">B</span><span className="kbd">C</span><span className="kbd">D</span></dt><dd>Toque na alternativa para responder</dd>
              <dt><span className="kbd">MAPA</span></dt><dd>Toque no minimapa para ampliar</dd>
              <dt><span className="kbd">☰</span></dt><dd>Menu: continuar, som ou sair do jogo</dd>
            </dl>
            <dl className="keys-table only-kbd">
              <dt><span className="kbd">↑</span><span className="kbd">↓</span></dt><dd>Andar para frente e para trás</dd>
              <dt><span className="kbd">←</span><span className="kbd">→</span> <span className="kbd">MOUSE</span></dt><dd>Girar a personagem (mova o mouse para os lados, sem clicar). Para cima e para baixo: olhar o céu ou o chão</dd>
              <dt><span className="kbd">SHIFT</span></dt><dd>Correr</dd>
              <dt><span className="kbd">ESPAÇO</span></dt><dd>Pular; perto de uma porta ou pessoa: entrar, conversar e avançar</dd>
              <dt><span className="kbd">A</span><span className="kbd">B</span><span className="kbd">C</span><span className="kbd">D</span></dt><dd>Responder (ou clique)</dd>
              <dt><span className="kbd">M</span></dt><dd>Mapa da cidade</dd>
              <dt><span className="kbd">C</span> <span className="kbd">RODA</span></dt><dd>Recentrar e aproximar a câmera</dd>
              <dt><span className="kbd">ESC</span></dt><dd>Menu: continuar, som ou sair do jogo</dd>
            </dl>
          </section>
        </div>
      </div>
    </div>
    {/* ESCOLHA DE PERSONAGEM (a personagem aparece em 3D ao lado) */}
    <section id="charselect" hidden aria-labelledby="cs-title">
      <div className="cs-panel panel">
        <div className="cs-kicker" id="cs-kicker">Antes de começar</div>
        <h2 id="cs-title">Escolha sua personagem</h2>
        <div className="cs-grid" id="cs-grid" role="radiogroup" aria-label="Personagens"></div>
        <div className="cs-info" aria-live="polite">
          <div className="cs-name"><b id="cs-name"></b><span id="cs-role"></span></div>
          <p className="cs-desc" id="cs-desc"></p>
        </div>
        <div className="cs-actions">
          <button className="btn-primary" id="cs-go">COMEÇAR A JORNADA</button>
          <button className="btn-ghost" id="cs-back">VOLTAR</button>
        </div>
        <div className="cs-hint only-kbd"><span className="kbd">←</span><span className="kbd">→</span> escolher · <span className="kbd">ENTER</span> começar · <span className="kbd">ESC</span> voltar</div>
      </div>
    </section>
    {/* SELEÇÃO DE FASES */}
    <div id="phases" className="modal" hidden role="dialog" aria-modal="true" aria-labelledby="phases-title">
      <div className="modal-card phases-card">
        <div className="modal-head"><div><div className="label">Escolha por onde começar</div><h2 id="phases-title">Selecionar fase</h2></div><button className="btn-dlg" data-close>VOLTAR <span className="kbd">ESC</span></button></div>
        <p className="phases-note">As fases anteriores à escolhida ficam liberadas, mas só as respostas dadas nesta partida somam pontos.</p>
        <div className="phase-grid" id="phase-grid"></div>
      </div>
    </div>
    {/* RANKING */}
    <div id="ranking" className="modal" hidden role="dialog" aria-modal="true" aria-labelledby="ranking-title">
      <div className="modal-card ranking-card">
        <div className="modal-head"><div><div className="label">Todas as partidas registradas</div><h2 id="ranking-title">Ranking</h2></div><button className="btn-dlg" data-close>VOLTAR <span className="kbd">ESC</span></button></div>
        <p className="ranking-meta" id="ranking-meta"></p>
        <div className="ranking-body" id="ranking-body"></div>
        <div className="ranking-tools">
          <button className="menu-btn small" id="rank-export"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg><span>EXPORTAR PLANILHA (CSV)</span></button>
          <button className="menu-btn small danger" id="rank-clear"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg><span>LIMPAR RANKING</span></button>
        </div>
      </div>
    </div>
    {/* CRÉDITOS */}
    <div id="credits" className="modal" hidden role="dialog" aria-modal="true" aria-labelledby="credits-title">
      <div className="modal-card credits-card">
        <div className="modal-head"><div><div className="label">Equipe e licenças</div><h2 id="credits-title">Créditos</h2></div><button className="btn-dlg" data-close>VOLTAR <span className="kbd">ESC</span></button></div>
        <div className="credits-body" id="credits-body"></div>
      </div>
    </div>
    {/* MENU DE PAUSA (ESC) */}
    <div id="pause" className="modal" hidden role="dialog" aria-modal="true" aria-labelledby="pause-title">
      <div className="modal-card pause-card">
        <div className="label">Jogo pausado</div>
        <h2 id="pause-title">Menu</h2>
        <div className="pause-stats" id="pause-stats"></div>
        <nav className="menu-list" id="pause-menu" aria-label="Menu de pausa">
          <button className="menu-btn primary" data-act="continuar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg><span>CONTINUAR</span><span className="kbd">ESC</span></button>
          <button className="menu-btn" data-act="howto"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.6 2.6 0 0 1 5 .9c0 1.8-2.6 2.2-2.6 4"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg><span>COMO JOGAR</span></button>
          <button className="menu-btn" data-act="som"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8a5 5 0 0 1 0 8"/></svg><span id="pause-sound">SOM: LIGADO</span></button>
          <button className="menu-btn" data-act="musica"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg><span id="pause-music">MÚSICA: LIGADA</span></button>
          <button className="menu-btn danger" data-act="sair"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 4h5v16h-5"/><path d="M10 8l-4 4 4 4M6 12h10"/></svg><span>SAIR DO JOGO</span></button>
        </nav>
        <div className="pause-confirm" id="pause-confirm" hidden>
          <p id="pause-confirm-text"><b>Encerrar a partida?</b> <span id="pause-confirm-rank">Sua pontuação até aqui vai para o ranking.</span></p>
          <div className="menu-list confirm-row">
            <button className="menu-btn danger" data-act="confirmar-sair"><span>SIM, ENCERRAR</span></button>
            <button className="menu-btn" data-act="cancelar-sair"><span>CANCELAR</span></button>
          </div>
        </div>
      </div>
    </div>
    {/* HUD */}
    <div id="hud" hidden>
      <div className="panel" id="score-panel">
        <div id="clock" aria-live="polite"></div>
        <div className="score-row"><span className="label">Pontuação</span><span id="score">0</span></div>
        <div className="time-row"><span className="label">Tempo de partida</span><span className="playtime" title="Tempo de partida"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg><span id="playtime">00:00</span></span></div>
        <div>
          <div className="label" style={{ marginBottom: "6px" }}>Progresso da jornada</div>
          <div className="journey" id="journey"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <div className="progress-meta"><span id="done-count"></span><span id="challenge-count"></span></div>
        <div id="objective"></div>
      </div>
      <div className="panel" id="map-panel">
        <canvas id="minimap" width="420" height="420"></canvas>
        <div className="legend"><span><i style={{ background: "#6B7385" }}></i>Bloqueado</span><span><i style={{ background: "#FFB020" }}></i>Disponível</span><span><i style={{ background: "#18B26B" }}></i>Concluído</span></div>
        <div className="map-hint"><span className="only-kbd"><span className="kbd">M</span> mapa ampliado</span><span className="only-touch">Toque para ampliar</span></div>
      </div>
      <div className="panel only-kbd" id="help">
        <span><span className="kbd">↑</span><span className="kbd">↓</span> andar</span>
        <span><span className="kbd">←</span><span className="kbd">→</span> girar</span>
        <span><span className="kbd">SHIFT</span> correr</span>
        <span><span className="kbd">ESPAÇO</span> pular / interagir</span>
        <span><span className="kbd">ESC</span> menu</span>
        <span><span className="kbd">MOUSE</span> girar e olhar</span>
      </div>
      <div id="prompt" hidden></div>
      <div id="toast" hidden></div>
      <button className="panel" id="mute" aria-label="Som ligado/desligado" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg></button>
    </div>
    {/* MAPA AMPLIADO */}
    <div id="bigmap" hidden>
      <div className="panel">
        <div className="bigmap-head"><h2>Mapa da cidade <span className="kbd only-kbd">M</span></h2><button className="btn-dlg" data-close-map>FECHAR <span className="kbd">ESC</span></button></div>
        <canvas id="bigmap-canvas" width="900" height="900"></canvas>
        <div className="legend"><span><i style={{ background: "#6B7385" }}></i>Bloqueado</span><span><i style={{ background: "#FFB020" }}></i>Disponível</span><span><i style={{ background: "#18B26B" }}></i>Concluído</span><span><i style={{ background: "#8E44FF" }}></i>Desafio final</span><span><i style={{ background: "#E2574C" }}></i>Portão fechado</span></div>
      </div>
    </div>
    {/* DIÁLOGO, EFEITOS E VITÓRIA */}
    {/* barra de vida do chefe */}
    <div id="boss-bar" hidden>
      <div className="bb-top">
        <span className="bb-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>
        <div className="bb-names"><b id="bb-name">Corrupson</b><small id="bb-role"></small></div>
        <span className="bb-count" id="bb-count">3/3</span>
      </div>
      <div className="bb-track" id="bb-track" role="progressbar" aria-label="Vida do Corrupson" aria-valuemin="0" aria-valuemax="3" aria-valuenow="3">
        <div className="bb-trail"></div><div className="bb-fill"></div><div className="bb-segs" id="bb-segs"></div>
      </div>
    </div>
    <div id="hit-flash" aria-hidden="true"></div>
    <div id="dialog" hidden role="dialog" aria-live="polite"></div>
    <div id="victory" hidden></div>
    <div id="fade"></div>
    <canvas id="fx"></canvas>
    {/* celular na vertical: pede para girar */}
    <div id="rotate" aria-live="polite">
      <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <g className="rot-phone"><rect x="22" y="14" width="20" height="36" rx="4"/><path d="M29 44h6"/></g>
        <path d="M36 4a28 28 0 0 1 23 22"/><path d="M53 21l6 6 5-7"/>
      </svg>
      <p><b>Gire o aparelho</b>O jogo funciona na horizontal.</p>
    </div>

      {/* Bibliotecas e módulos do jogo, carregados em ordem (veja GameLoader.jsx) */}
      <GameLoader />
    </>
  );
}
