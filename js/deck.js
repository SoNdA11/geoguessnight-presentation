/* Inicialização do Reveal: tema, rodapé e entrada dos fragmentos. */
(function () {
  const printing = /print-pdf/i.test(window.location.search);
  const root = document.documentElement;

  // Tema: escuro por padrão (é uma noite!); ?tema=claro ou tecla T alternam (fica salvo).
  function storedTheme() { try { return localStorage.getItem("geo-tema"); } catch (e) { return null; } }
  function setTheme(t) {
    if (t === "claro") root.setAttribute("data-tema", "claro"); else root.removeAttribute("data-tema");
    try { localStorage.setItem("geo-tema", t); } catch (e) { /* armazenamento indisponível */ }
  }
  const qs = new URLSearchParams(window.location.search).get("tema");
  setTheme(qs || (printing ? "claro" : storedTheme()) || "escuro");

  Reveal.initialize({
    width: 1920,
    height: 1080,
    margin: 0,
    minScale: 0.2,
    maxScale: 2.0,
    center: false,
    hash: true,
    controls: false,
    progress: true,
    slideNumber: false,
    transition: "fade",
    transitionSpeed: "fast",
    backgroundTransition: "none",
    pdfSeparateFragments: true,
    defaultTiming: 60, // cada slide tem data-timing (s); a visão do apresentador (S) compara com o relógio
    plugins: [RevealNotes],
  });

  Reveal.addKeyBinding({ keyCode: 84, key: "T", description: "Alternar tema escuro/claro" }, () => {
    setTheme(root.getAttribute("data-tema") === "claro" ? "escuro" : "claro");
  });

  const footNum = document.getElementById("footer-num");
  const total = document.querySelectorAll(".reveal .slides > section").length;
  function update(ev) {
    const i = Reveal.getIndices(ev.currentSlide).h;
    footNum.textContent = `GEOGUESSNIGHT · ${i + 1} / ${total}`;
    if (window.GeoJogo) window.GeoJogo.onSlide(ev.currentSlide, i);
  }
  Reveal.on("ready", update);
  Reveal.on("slidechanged", update);
})();
