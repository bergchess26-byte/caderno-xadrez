/*
- Dois visualizadores independentes + barra lateral de avaliação + Stockfish.
- Edite os PGNs abaixo usando a notação exportada pelo Lichess.
- Comentários: { texto do comentário }
- Variações: ( sequência alternativa de lances )
*/


import LichessPgnViewer from "./pgn-viewer.bundle.mjs";


const STOCKFISH_WORKER_URL = "./js/stockfish-19-lite-single.js";


const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

const studies = [
  {
    elementId: "board-01",
    pgn: `
[FEN "8/8/6k1/8/5P1P/8/8/6K1 b - - 0 1"]

1... Kh5 2. f5 Kh6 3. Kg2 Kg7 4. h5 Kf6 5. h6 Kf7 6. Kg3 Kg8 7. f6 Kh7 8. f7
`
  },
  {
    elementId: "board-02",
    pgn: `
[Event "Caderno de Estudos"]
[Site "Estudo pessoal"]
[White "Linha principal"]
[Black "Ruy Lopez"]
[Result "*"]

1. e4 {As brancas ocupam o centro.}
e5 {As pretas disputam as casas centrais.}
2. Nf3 {Desenvolvimento com ataque ao peão e5.}
Nc6 {Defesa do peão e desenvolvimento.}
3. Bb5 {As brancas pressionam o cavalo que defende e5.}
a6 {As pretas questionam o bispo.}
(3... Nf6 {A Defesa Berlin é uma alternativa importante.}
4. O-O Nxe4)
4. Ba4 {O bispo mantém a pressão sobre o cavalo.}
Nf6 *
`
  }
];

// NOTAÇÃO PT-BR
function ativarNotacaoPT(element) {
    const mapa = {
        K: "R",
        Q: "D",
        R: "T",
        N: "C"
    };

    function traduzir() {
        const moves = element.querySelector(".lpv__moves");

        if (!moves) return;

        const walker = document.createTreeWalker(
            moves,
            NodeFilter.SHOW_TEXT
        );

        const nodes = [];

        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }

        nodes.forEach(node => {
            if (!node.textContent.trim()) return;

            node.textContent = node.textContent.replace(
                /(^|[\s(])([KQRN])(?=[a-h1-8x+#=])/g,
                (match, prefix, letter) =>
                    prefix + mapa[letter]
            );
        });
    }

    const observer = new MutationObserver(traduzir);

    observer.observe(element, {
        childList: true,
        characterData: true,
        subtree: true
    });

    traduzir();

    return observer;
}

// STOCKFISH
function extractFenFromPgn(pgn) {
  const match = pgn.match(/\[FEN\s+"([^"]+)"\]/i);
  return match ? match[1].trim() : START_FEN;
}

function scoreToWhitePercent(cp, mate) {
  if (typeof mate === "number" && !Number.isNaN(mate)) {
    return mate > 0 ? 100 : 0;
  }
  const safeCp = Number.isFinite(cp) ? cp : 0;
  // Curva sigmoide padrão para barra de avaliação de xadrez
  const pct = 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * safeCp)) - 1);
  return Math.max(3, Math.min(97, pct));
}

function mountEvalSidebar(boardElement, study) {
  const parent = boardElement.parentNode;
  if (!parent) {
    console.warn(`Elemento #${study.elementId} sem parentNode; barra lateral ignorada.`);
    return;
  }

  // Se já foi envolvido anteriormente, evita duplicar
  if (parent.classList && parent.classList.contains("sf-board-row")) {
    return;
  }

  const initialFen = extractFenFromPgn(study.pgn);
  

  const row = document.createElement("div");
  row.className = "sf-board-row";
  row.style.cssText =
    "display:flex;align-items:start;gap:10px;max-width:920px;margin:0 auto;";

  const barWrap = document.createElement("div");
  barWrap.className = "sf-eval-bar";
  barWrap.style.cssText =
    "position:relative;width:26px;min-height:320px;border:1px solid #94a3b8;border-radius:6px;overflow:hidden;background:rgb(40, 39, 36);flex-shrink:0;";

  const whiteFill = document.createElement("div");
  whiteFill.className = "sf-eval-bar__white";
  whiteFill.style.cssText =
    "position:absolute;left:0;right:0;bottom:0;height:50%;background:#f8fafc;transition:height 0.25s ease;";

  const barLabel = document.createElement("span");
  barLabel.className = "sf-eval-bar__label";
  barLabel.textContent = "0.0";
  barLabel.style.cssText =
    "position:absolute;left:0;right:0;bottom:6px;text-align:center;font-size:10px;font-weight:700;color:#0f172a;pointer-events:none;";

  barWrap.append(whiteFill, barLabel);

  parent.insertBefore(row, boardElement);
  row.append(barWrap, boardElement);
  boardElement.style.flex = "1 1 auto";
  boardElement.style.minWidth = "0";

  // Painel compacto de controle do Stockfish logo abaixo da linha do tabuleiro
  const panel = document.createElement("div");
  panel.className = "sf-panel";
  panel.style.cssText =
    "max-width:920px;margin:10px auto 24px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;font-family:system-ui,sans-serif;font-size:13px;";

  panel.innerHTML = `
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <strong>Stockfish</strong>
      <button type="button" data-action="analyze">Analisar posição</button>
      <button type="button" data-action="stop">Parar</button>
      <label style="margin-left:auto;">
        Profundidade:
        <select data-role="depth">
          <option value="10">10</option>
          <option value="14" selected>14</option>
          <option value="18">18</option>
        </select>
      </label>
    </div>
    <div data-role="status" style="margin-top:6px;color:#475569;">Aguardando análise...</div>
    <div data-role="pv" style="margin-top:4px;font-family:ui-monospace,monospace;font-size:12px;color:#0f172a;word-break:break-word;"></div>
  `;

  row.before(panel);

  const statusEl = panel.querySelector('[data-role="status"]');
  const pvEl = panel.querySelector('[data-role="pv"]');
  const depthSelect = panel.querySelector('[data-role="depth"]');
  const analyzeBtn = panel.querySelector('[data-action="analyze"]');
  const stopBtn = panel.querySelector('[data-action="stop"]');

  let worker = null;
  let workerReady = false;
  let readyTimer = null;
  let pendingCommands = [];

  function setEvalBar(cp, mate) {
    const pct = scoreToWhitePercent(cp, mate);
    whiteFill.style.height = `${pct.toFixed(1)}%`;

    if (typeof mate === "number" && !Number.isNaN(mate)) {
      barLabel.textContent = `M${Math.abs(mate)}`;
    } else if (typeof cp === "number" && !Number.isNaN(cp)) {
      const pawns = cp / 100;
      barLabel.textContent = `${pawns > 0 ? "+" : ""}${pawns.toFixed(1)}`;
    }

    // Contraste do texto conforme a altura da área branca
    barLabel.style.color = pct > 22 ? "#0f172a" : "#f8fafc";
    barLabel.style.bottom = pct > 22 ? "6px" : "auto";
    barLabel.style.top = pct > 22 ? "auto" : "6px";
  }

  function sendUci(cmd) {
    if (!worker) return;
    if (workerReady) {
      worker.postMessage(cmd);
    } else {
      pendingCommands.push(cmd);
    }
  }

  function flushCommands() {
    if (!worker || !workerReady) return;
    while (pendingCommands.length > 0) {
      worker.postMessage(pendingCommands.shift());
    }
  }

  function ensureWorker() {
    if (worker) return worker;

    workerReady = false;
    pendingCommands = [];

    try {
      worker = new Worker(STOCKFISH_WORKER_URL);
    } catch (err) {
      statusEl.textContent = `Falha ao criar Worker: ${err?.message || err}`;
      return null;
    }

    clearTimeout(readyTimer);
    readyTimer = setTimeout(() => {
      if (!workerReady) {
        statusEl.textContent =
          "Timeout: o Stockfish não respondeu 'readyok' em 6s (verifique o .wasm e MIME type).";
      }
    }, 6000);

    worker.onerror = (event) => {
      clearTimeout(readyTimer);
      statusEl.textContent = `Erro no Worker: ${event?.message || "falha ao carregar"}`;
    };

    worker.onmessageerror = () => {
      clearTimeout(readyTimer);
      statusEl.textContent = "Erro de mensagem (onmessageerror) no Worker.";
    };

    worker.onmessage = (event) => {
      const line =
        typeof event.data === "string"
          ? event.data
          : event.data && typeof event.data.line === "string"
            ? event.data.line
            : "";
      if (!line) return;

      if (line === "readyok") {
        clearTimeout(readyTimer);
        workerReady = true;
        flushCommands();
        return;
      }

      if (line.startsWith("info ") && line.includes(" pv ")) {
        const fen = (boardElement.dataset.fen || initialFen).trim();
        const turn = fen.split(/\s+/)[1] === "b" ? -1 : 1;

        const depthMatch = line.match(/\bdepth (\d+)/);
        const cpMatch = line.match(/\bscore cp (-?\d+)/);
        const mateMatch = line.match(/\bscore mate (-?\d+)/);
        const pvMatch = line.match(/\bpv (.+)$/);

        if (mateMatch) {
          const mateFromWhite = Number(mateMatch[1]) * turn;
          setEvalBar(null, mateFromWhite);
        } else if (cpMatch) {
          const cpFromWhite = Number(cpMatch[1]) * turn;
          setEvalBar(cpFromWhite, null);
        }

        if (depthMatch) {
          statusEl.textContent = `Calculando... profundidade ${depthMatch[1]}`;
        }
        if (pvMatch) {
          pvEl.textContent = `Linha: ${pvMatch[1]}`;
        }
      }

      if (line.startsWith("bestmove ")) {
        const best = line.split(/\s+/)[1] || "";
        statusEl.textContent = `Concluído — Melhor lance (UCI): ${best}`;
      }
    };

    worker.postMessage("uci");
    worker.postMessage("isready");
    return worker;
  }

  analyzeBtn.addEventListener("click", () => {
    const sf = ensureWorker();
    if (!sf) return;

    const fen = (boardElement.dataset.fen || initialFen).trim();
    const depth = Number(depthSelect.value) || 14;

    pvEl.textContent = "";
    statusEl.textContent = "Preparando análise...";
    sendUci("stop");
    sendUci("ucinewgame");
    sendUci(`position fen ${fen}`);
    sendUci(`go depth ${depth}`);
    sendUci("isready");
  });

  stopBtn.addEventListener("click", () => {
    if (!worker) return;
    worker.postMessage("stop");
    statusEl.textContent = "Análise interrompida.";
  });
}


// TABULEIRO
const viewers = new Map();

for (const study of studies) {
  const element = document.getElementById(study.elementId);

  if (!element) {
    console.warn(`Elemento não encontrado: #${study.elementId}`);
    continue;
  }

  try {
    mountEvalSidebar(element, study);

    const orientation = element.dataset.orientation || "white";

    const barra = element.parentElement.querySelector(".sf-eval-bar");

    if (barra) {
        barra.classList.toggle("black-orientation", orientation === "black");
    }


    const viewer = LichessPgnViewer(element, {
      pgn: study.pgn,
      orientation: orientation,
      showPlayers: false,
      showClocks: false,
      showMoves: "right",
      showControls: true,
      scrollToMove: false,
      keyboardToMove: false,
      lichess: false
    });

     

    viewers.set(study.elementId, viewer);

    const mapaPecasPtBr = {
        K: "R",
        Q: "D",
        R: "T",
        N: "C"
    };

    document.querySelectorAll(".lpv__moves .move").forEach(el => {

        if (!el.dataset.notacaoOriginal) {
            el.dataset.notacaoOriginal = el.textContent;
        }

        const original = el.dataset.notacaoOriginal;

        el.textContent = original.replace(
            /^([KQRN])(?=[a-h1-8x+#=])/,
            letra => mapaPecasPtBr[letra]
        );

    });



    
  } catch (error) {
    console.error(`Erro ao criar o tabuleiro ${study.elementId}:`, error);
    element.innerHTML = `
      <div class="alert alert-danger mb-0">
        Não foi possível carregar este PGN. Verifique a notação e o acesso às bibliotecas.
      </div>
    `;
  }
}

window.chessStudyViewers = viewers;


function sincronizarAlturaBarra(tabuleiro, barraLateral) {
    const observer = new ResizeObserver(entries => {
        for (const entry of entries) {
            const altura = entry.contentRect.height;

            barraLateral.style.height = `${altura}px`;
        }
    });

    observer.observe(tabuleiro);

    return observer;
}

document.querySelectorAll(".lpv__board").forEach((tabuleiro, index) => {
    const barra = document.querySelectorAll(".sf-eval-bar")[index];

    if (barra) {
        sincronizarAlturaBarra(tabuleiro, barra);
    }
});