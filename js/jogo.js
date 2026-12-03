/*
 * Ponte entre o deck e o jogo (night-slides).
 *
 * O deck carrega a TV do jogo em modo apresentação (#/tv?host=1) num iframe que fica
 * escondido e só aparece nos slides com data-jogo. A sala é criada assim que o deck abre
 * (o QR já está pronto no slide 2) e a mesma sala volta se você recarregar a página.
 *
 *   Enter / G      avança o jogo (só nos slides ao vivo)
 *   Shift+N        cria uma sala nova (pede confirmação)
 *   U              troca a URL do jogo (ex.: http://localhost:5173 para testar)
 *   M              liga/desliga o som do jogo
 *
 * URL do jogo: ?jogo=https://... na URL do deck, ou a salva com U, ou a padrão abaixo.
 */
(function () {
  const PADRAO = "https://night-slides.onrender.com";
  const printing = /print-pdf/i.test(window.location.search);
  const camada = document.getElementById("jogo");
  const barra = document.getElementById("jogo-barra");
  const sala = document.getElementById("sala");
  let iframe = null, status = null, slideVivo = false, indice = 0;

  function lerUrl() {
    const q = new URLSearchParams(window.location.search).get("jogo");
    if (q) { try { localStorage.setItem("geo-jogo", q); } catch (e) { /* sem armazenamento */ } return q; }
    try { return localStorage.getItem("geo-jogo") || PADRAO; } catch (e) { return PADRAO; }
  }
  let base = lerUrl().replace(/\/+$/, "");

  function carregar() {
    if (printing) return;
    if (iframe) iframe.remove();
    status = null;
    iframe = document.createElement("iframe");
    iframe.title = "GeoGuessNight · TV do jogo";
    iframe.allow = "fullscreen; autoplay"; // autoplay: os sons do jogo tocam dentro do iframe
    iframe.src = base + "/#/tv?host=1";
    camada.prepend(iframe);
    atualizar();
  }

  function enviar(cmd) {
    if (iframe && iframe.contentWindow) iframe.contentWindow.postMessage({ type: "geoguessnight", cmd }, "*");
  }

  const FASES = { waiting: "sala de espera", roundIntro: "introdução", countdown: "contagem", playing: "valendo",
    reveal: "revelação", scoring: "pontos", ranking: "ranking", prank: "pegadinha", gameOver: "fim de jogo" };

  function atualizar() {
    // a camada do jogo só cobre o slide quando ele é "ao vivo" e o jogo respondeu
    camada.classList.toggle("on", slideVivo && !!status);
    const host = base.replace(/^https?:\/\//, "");
    if (status) {
      const r = status.round >= 0 ? `rodada ${status.round + 1}/${status.totalRounds} · ` : "";
      barra.textContent = `sala ${status.code} · ${status.players} 📱 · ${r}${FASES[status.phase] || status.phase} · Enter avança · → slides`;
      sala.innerHTML = `📱 ${host} · sala <b>${status.code}</b> · ${status.players} jogando`;
    } else {
      barra.textContent = "conectando ao jogo…";
      sala.innerHTML = `📱 conectando a ${host}…`;
    }
    // chip de "entre na sala" em todos os slides, menos capa, slide do QR e o próprio jogo
    sala.classList.toggle("on", !printing && indice > 1 && !slideVivo);
  }

  window.addEventListener("message", (e) => {
    if (!iframe || e.source !== iframe.contentWindow) return;
    const d = e.data;
    if (d && d.type === "geoguessnight-status") { status = d; atualizar(); }
  });

  function teclaAvancar() {
    if (slideVivo) enviar("advance");
  }
  Reveal.addKeyBinding({ keyCode: 13, key: "Enter", description: "Avançar o jogo (slides ao vivo)" }, teclaAvancar);
  Reveal.addKeyBinding({ keyCode: 71, key: "G", description: "Avançar o jogo (slides ao vivo)" }, teclaAvancar);
  Reveal.addKeyBinding({ keyCode: 77, key: "M", description: "Som do jogo liga/desliga" }, () => enviar("mute"));
  Reveal.addKeyBinding({ keyCode: 85, key: "U", description: "Trocar a URL do jogo" }, () => {
    const nova = window.prompt("URL do jogo (night-slides):", base);
    if (!nova) return;
    base = nova.trim().replace(/\/+$/, "");
    try { localStorage.setItem("geo-jogo", base); } catch (e) { /* sem armazenamento */ }
    carregar();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "N" && e.shiftKey && window.confirm("Criar uma sala NOVA? Os jogadores atuais terão que entrar de novo.")) {
      enviar("newRoom");
      status = null; atualizar();
    }
  });

  window.GeoJogo = {
    onSlide(slide, i) {
      indice = i;
      slideVivo = slide.hasAttribute("data-jogo");
      atualizar();
    },
  };

  carregar();
  if (Reveal.isReady()) window.GeoJogo.onSlide(Reveal.getCurrentSlide(), Reveal.getIndices().h);
})();
