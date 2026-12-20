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
[Event "Round 9: Ribeiro, Matheus Mendes Domingues - Scarsi, Anna Laura"]
[Site "https://lichess.org/broadcast/copa-mercosur-2026-itt/round-9/cBEm6Sf9/DMqN1wxy"]
[Date "2026.12.13"]
[Round "9.1"]
[White "Ribeiro, Matheus Mendes Domingues"]
[Black "Scarsi, Anna Laura"]
[Result "1/2-1/2"]
[WhiteElo "2413"]
[WhiteTitle "FM"]
[WhiteFideId "324226923"]
[BlackElo "2198"]
[BlackTitle "WIM"]
[BlackFideId "159328"]
[TimeControl "90+30"]
[Variant "Standard"]
[ECO "A13"]
[Opening "English Opening: Neo-Catalan"]
[UTCDate "2026.12.13"]
[UTCTime "21:01:43"]
[Orientation "white"]
[BroadcastName "COPA MERCOSUR 2026 - ITT"]
[BroadcastURL "https://lichess.org/broadcast/copa-mercosur-2026-itt/round-9/cBEm6Sf9"]
[GameURL "https://lichess.org/broadcast/copa-mercosur-2026-itt/round-9/cBEm6Sf9/DMqN1wxy"]

1. c4 { [%eval 0.11] [%clk 1:27:08] } 1... e6 { [%eval 0.25] [%clk 1:30:54] } 2. Nf3 { [%eval 0.2] [%clk 1:27:31] } 2... d5 { [%eval 0.25] [%clk 1:31:19] } 3. g3 { [%eval 0.0] [%clk 1:27:56] } 3... Nf6 { [%eval 0.17] [%clk 1:31:44] } 4. Bg2 { [%eval 0.12] [%clk 1:28:17] } 4... d4 { [%eval 0.21] [%clk 1:32:01] } 5. O-O { [%eval 0.12] [%clk 1:28:20] } (5. Kf1 { [%clk 1:28:16] }) 5... c5 { [%eval 0.16] [%clk 1:30:29] } 6. e3 { [%eval 0.1] [%clk 1:28:11] } 6... Nc6 { [%eval 0.06] [%clk 1:30:47] } 7. exd4 { [%eval 0.14] [%clk 1:28:09] } 7... cxd4 { [%eval 0.15] [%clk 1:31:12] } 8. d3 { [%eval 0.08] [%clk 1:28:34] } 8... h6 { [%eval 0.19] [%clk 1:31:32] } 9. Bf4 { [%eval 0.15] [%clk 1:26:35] } 9... Bd6 { [%eval 0.11] [%clk 1:30:54] } 10. Bxd6 { [%eval 0.14] [%clk 1:22:52] } 10... Qxd6 { [%eval 0.19] [%clk 1:31:18] } 11. Na3 { [%eval 0.12] [%clk 1:21:40] } 11... O-O { [%eval 0.11] [%clk 1:22:16] } 12. Re1 { [%eval 0.07] [%clk 1:17:58] } 12... a6 { [%eval 0.08] [%clk 1:12:30] } 13. Rc1 { [%eval 0.1] [%clk 1:15:58] } 13... Nd7 { [%eval 0.14] [%clk 1:08:33] } 14. Qd2 { [%eval -0.07] [%clk 1:11:34] } 14... Qb4 { [%eval 0.17] [%clk 0:57:17] } 15. Qe2 { [%eval -0.09] [%clk 0:58:08] } 15... e5 { [%eval -0.01] [%clk 0:54:16] } 16. Rb1 { [%eval -0.12] [%clk 0:52:06] } 16... Qd6 { [%eval 0.0] [%clk 0:42:15] } 17. Nc2 { [%eval 0.0] [%clk 0:48:31] } 17... a5 { [%eval 0.0] [%clk 0:41:26] } 18. Na3 { [%eval 0.0] [%clk 0:48:37] } 18... Qg6 { [%eval 0.0] [%clk 0:33:21] } 19. Nb5 { [%eval -0.41] [%clk 0:47:44] } 19... Nc5 { [%eval -0.53] [%clk 0:32:20] } 20. Rbd1 { [%eval -0.4] [%clk 0:45:36] } 20... Bf5 { [%eval 0.0] [%clk 0:30:51] } 21. Bf1? { [%eval -1.31] } { Mistake. Nh4 was best. } { [%clk 0:41:44] } (21. Nh4 Bxd3 22. Nxg6 Bxe2 23. Rxe2 fxg6 24. Bxc6 bxc6 25. Rxe5 Rf5 26. Rxf5 gxf5) 21... Bg4 { [%eval -1.29] [%clk 0:24:17] } 22. h3 { [%eval -1.21] [%clk 0:39:15] } 22... Bh5?! { [%eval -0.53] } { Inaccuracy. Bxf3 was best. } { [%clk 0:23:58] } (22... Bxf3 23. Qxf3 Rad8 24. Qg4 Qh7 25. Bg2 f5 26. Qe2 Qg6 27. Nc7 e4 28. dxe4) 23. Bg2 { [%eval -0.35] [%clk 0:36:19] } 23... f5?! { [%eval 0.43] } { Inaccuracy. Bxf3 was best. } { [%clk 0:21:54] } (23... Bxf3 24. Qxf3 Rad8 25. Qg4 Qh7 26. Nc7 h5 27. Qh4 f6 28. f4 Qh6 29. g4) 24. Nxe5 { [%eval 0.49] [%clk 0:33:07] } 24... Bg4?? { [%eval 8.33] } { Blunder. Bxe2 was best. } { [%clk 0:11:01] } (24... Bxe2 25. Nxg6 Bxd1 26. Bd5+ Kh7 27. Nxf8+ Rxf8 28. Rxd1 Rd8 29. Kf1 Nb4 30. Nc7) 25. Qf3?? { [%eval 0.37] } { Blunder. Nxg6 was best. } { [%clk 0:33:06] } (25. Nxg6 Bxe2 26. Bd5+ Kh7 27. Nxf8+ Rxf8 28. Rxe2 Nb4 29. Nxd4 Nxd5 30. cxd5 f4) 25... Bxf3 { [%eval 0.34] [%clk 0:11:00] } 26. Nxg6 { [%eval 0.38] [%clk 0:33:23] } 26... Bxd1 { [%eval 0.42] [%clk 0:11:20] } (26... Be2 { [%clk 0:11:00] }) 27. Bd5+ { [%eval 0.48] [%clk 0:31:38] } 27... Kh7 { [%eval 0.33] [%clk 0:11:44] } 28. Nxf8+ { [%eval 0.34] [%clk 0:31:57] } 28... Rxf8 { [%eval 0.34] [%clk 0:12:10] } 29. Rxd1 { [%eval 0.46] [%clk 0:32:20] } 29... Rd8 { [%eval 0.31] [%clk 0:09:06] } 30. Nc7 { [%eval 0.42] [%clk 0:29:13] } 30... Rd6 { [%eval 0.79] [%clk 0:07:16] } 31. a3 { [%eval 0.68] [%clk 0:28:38] } 31... a4 { [%eval 0.66] [%clk 0:06:48] } 32. Kg2 { [%eval 0.2] [%clk 0:26:55] } 32... Ne5 { [%eval 0.18] [%clk 0:07:00] } 33. Nb5 { [%eval 0.17] [%clk 0:26:25] } 33... Rb6 { [%eval 0.22] [%clk 0:06:44] } 34. Rd2 { [%eval 0.26] [%clk 0:22:59] } 34... Nexd3?! { [%eval 1.35] } { Inaccuracy. Nb3 was best. } { [%clk 0:06:53] } (34... Nb3 35. Rd1 Nc5 36. Kf1 g5 37. Ke2 Nb3 38. Rf1 Kg6 39. f4 Nd7 40. Kd1) 35. Nxd4 { [%eval 1.22] [%clk 0:22:16] } 35... Rxb2?? { [%eval 3.46] } { Blunder. Nxb2 was best. } { [%clk 0:05:44] } (35... Nxb2 36. Nxf5 Nbd3 37. Re2 Kg6 38. Ne7+ Kf6 39. Bg8 Rb1 40. Nd5+ Kg6 41. f4) 36. Rxb2 { [%eval 3.31] [%clk 0:22:44] } 36... Nxb2 { [%eval 3.05] [%clk 0:06:11] } 37. Nxf5 { [%eval 2.87] [%clk 0:23:07] } 37... Kg6 { [%eval 2.85] [%clk 0:05:47] } 38. Nd6 { [%eval 2.54] [%clk 0:23:11] } 38... Kf6 { [%eval 2.38] [%clk 0:06:01] } 39. f4 { [%eval 2.06] [%clk 0:21:51] } 39... Ke7?! { [%eval 2.72] } { Inaccuracy. Nb3 was best. } { [%clk 0:06:08] } (39... Nb3 40. Ne4+ Ke7 41. Kf2 Nd4 42. Ke3 Nc2+ 43. Kd2 Nxa3 44. Kc3 Nd1+ 45. Kb4) 40. Nf5+ { [%eval 2.88] [%clk 0:21:14] } 40... Kf6 { [%eval 2.89] [%clk 0:06:33] } 41. Nd4?! { [%eval 1.82] } { Inaccuracy. Ne3 was best. } { [%clk 0:21:25] } (41. Ne3 b6 42. Kf3 h5 43. Bc6 Ke6 44. Bb5 Nb3 45. Ke4 h4 46. f5+ Kf7) 41... Nd7 { [%eval 1.68] [%clk 0:05:01] } 42. Nc2?! { [%eval 0.92] } { Inaccuracy. Kf3 was best. } { [%clk 0:16:10] } (42. Kf3 g5 43. Nb5 gxf4 44. Kxf4 Nb6 45. Bxb7 N2xc4 46. Ke4 Na5 47. Bd5 h5) 42... Nb6 { [%eval 1.34] [%clk 0:02:16] } 43. Bxb7 { [%eval 1.17] [%clk 0:16:07] } 43... N6xc4 { [%eval 1.66] [%clk 0:02:42] } 44. Kf3 { [%eval 1.58] [%clk 0:15:45] } 44... Nd6 { [%eval 1.52] [%clk 0:02:18] } 45. Bc6 { [%eval 1.4] [%clk 0:16:06] } 45... Nc8? { [%eval 2.71] } { Mistake. h5 was best. } { [%clk 0:02:08] } (45... h5 46. Ke3 Nf5+ 47. Kd2 Nc4+ 48. Kc3 Ncd6 49. g4 hxg4 50. hxg4 Ne7 51. Bxa4) 46. Ne3?? { [%eval 0.72] } { Blunder. Ke3 was best. } { [%clk 0:14:44] } (46. Ke3 Nd6 47. g4 Nd1+ 48. Kd4 Nf2 49. Ne3 Nxh3 50. Nd5+ Ke6 51. f5+ Kf7) 46... Na7 { [%eval 0.69] [%clk 0:01:28] } 47. Bd5 { [%eval 0.68] [%clk 0:13:29] } 47... Nb5 { [%eval 0.78] [%clk 0:01:44] } 48. Nc4?! { [%eval 0.0] } { Inaccuracy. Nc2 was best. } { [%clk 0:12:45] } (48. Nc2 Nc3 49. Bb7 Nc4 50. Ba6 Nd6 51. Bd3 Nb1 52. Ke3 g6 53. Ke2 Nf7) 48... Nxc4 { [%eval 0.0] [%clk 0:01:46] } 49. Bxc4 { [%eval 0.0] [%clk 0:13:14] } 49... Nxa3 { [%eval 0.0] [%clk 0:02:02] } 50. Bd3 { [%eval 0.0] [%clk 0:13:43] } 50... Ke6 { [%eval 0.0] [%clk 0:02:17] } 51. Ke4 { [%eval 0.0] [%clk 0:13:10] } 51... Kd6 { [%eval 0.0] [%clk 0:02:31] } 52. Kf5 { [%eval 0.0] [%clk 0:10:42] } 52... Kd5 { [%eval 0.0] [%clk 0:02:08] } 53. Kg6 { [%eval 0.0] [%clk 0:11:08] } 53... Kd4 { [%eval 0.0] [%clk 0:02:26] } 54. Bf5 { [%eval 0.0] [%clk 0:10:43] } 54... Nc4 { [%eval 0.0] [%clk 0:02:48] } 55. Bb1 { [%eval 0.0] [%clk 0:10:21] } 55... Nd2 { [%eval 0.0] [%clk 0:01:17] } 56. Ba2 { [%eval 0.0] [%clk 0:10:34] } 56... Ne4 { [%eval 0.0] [%clk 0:01:10] } 57. Kxg7 { [%eval 0.0] [%clk 0:07:27] } 57... Nxg3 { [%eval 0.0] [%clk 0:01:13] } 58. Kxh6 { [%eval 0.0] [%clk 0:07:30] } 58... Ke3 { [%eval 0.0] [%clk 0:01:04] } 59. Kg5 { [%eval 0.0] [%clk 0:06:40] } 59... Ne4+ { [%eval 0.0] [%clk 0:01:29] } 60. Kf5 { [%eval 0.02] [%clk 0:06:32] } 60... Nc3 { [%eval 0.0] [%clk 0:01:35] } 61. h4 { [%eval 0.0] [%clk 0:07:01] } 61... Nxa2 { [%eval 0.0] [%clk 0:01:54] } 62. h5 { [%eval 0.0] [%clk 0:07:30] } 62... Nc3 { [%eval 0.0] [%clk 0:02:15] } 63. h6 { [%eval 0.0] [%clk 0:07:27] } 63... a3 { [%eval 0.0] [%clk 0:02:41] } 64. h7 { [%eval 0.0] [%clk 0:07:54] } 64... a2 { [%eval 0.0] [%clk 0:03:10] } 65. h8=Q { [%eval 0.0] [%clk 0:08:20] } 65... a1=Q { [%eval 0.0] [%clk 0:03:36] } 66. Qh3+ { [%eval 0.0] [%clk 0:07:52] } 66... Kd4 { [%eval 0.0] [%clk 0:03:53] } 67. Qh8+ { [%eval 0.0] [%clk 0:08:09] } 67... Ke3 { [%eval 0.0] [%clk 0:04:17] } 68. Qe5+ { [%eval 0.0] [%clk 0:08:34] } 68... Kf3 { [%eval 0.0] [%clk 0:04:42] } 69. Kg6 { [%eval 0.0] [%clk 0:06:34] } 69... Qa6+ { [%eval 0.0] [%clk 0:05:03] } 70. Kh5 { [%eval 0.0] [%clk 0:06:52] } 70... Qb5 { [%eval 0.0] [%clk 0:03:45] } 71. Qg5 { [%eval 0.0] [%clk 0:05:57] } 71... Qe8+ { [%eval 0.0] [%clk 0:03:48] } 72. Kh6 { [%eval 0.0] [%clk 0:06:03] } 72... Qf8+ { [%eval 0.0] [%clk 0:04:11] } 73. Kg6 { [%eval 0.0] [%clk 0:06:21] } 73... Qxf4 { [%eval 0.0] [%clk 0:04:33] } 74. Qxf4+ { [%eval 0.0] [%clk 0:06:48] } 74... Kxf4 { [%eval 0.0] [%clk 0:04:52] } 1/2-1/2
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
      showPlayers: true,
      showClocks: true,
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