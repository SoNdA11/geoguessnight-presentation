# GeoGuessNight · apresentação

Deck em **reveal.js 5.1.0**, 100% offline (bibliotecas, fontes e imagens em `vendor/` e `img/`).
Conta como os profissionais de GeoGuessr descobrem onde estão (metas e pistas) e embute o jogo
[night-slides](https://github.com/SoNdA11/night-slides): o público joga pelo celular durante a palestra.

**Online:** https://sonda11.github.io/geoguessnight-presentation/

**Duração planejada: ~47 min.** São ~21 min de palestra com 5 aquecimentos ao vivo e ~26 min do Grande Jogo (18 rodadas).

## Apresentar

1. Abra o jogo uns minutos antes: o Render gratuito "dorme" e leva ~1 min para acordar.
2. Abra `index.html` no Chrome/Chromium (funciona direto por `file://`) e aperte `F` para tela cheia.
3. O deck cria a sala sozinho. O slide 2 já mostra o QR code, e um chip no canto mostra a sala em todos os slides.

| Tecla | Ação |
|---|---|
| → / espaço | próximo clique ou slide |
| ← | voltar |
| **Enter** ou **G** | **avança o jogo** (só nos slides AO VIVO) |
| `S` | visão do apresentador: notas, cronômetro e próximo slide |
| `F` | tela cheia |
| `T` | tema escuro (padrão) / claro, para projetor que lava as cores |
| `U` | trocar a URL do jogo (ex.: `http://localhost:5173`) |
| `M` | liga/desliga o som do jogo |
| Shift+N | criar uma sala nova |

### Como o Enter funciona no jogo

Em cada slide AO VIVO: **Enter** abre a rodada → **Enter** começa → a rodada revela sozinha quando todos
respondem ou o tempo acaba (Enter força) → **Enter** mostra o ranking. Aí é só → para voltar aos slides.
No slide seguinte ao vivo, o próximo Enter abre a próxima rodada.

As rodadas especiais também andam no Enter. **Multidão:** libera a 2ª votação e depois encerra.
**Confie ou mude:** pula para "tem certeza?", revela a dica e encerra. A rodada 🌊 é pegadinha e passa sozinha.

A ordem das rodadas está em `night-slides/server/src/rounds.ts`: as 5 primeiras são os aquecimentos
(uma por ato), depois vêm as 18 do Grande Jogo. Recarregar o deck volta para a mesma sala.

### URL do jogo

Padrão: `https://night-slides.onrender.com`. Para outra, abra `index.html?jogo=https://...` (fica salva) ou use `U`.
A TV do jogo roda num iframe em `#/tv?host=1` (modo apresentação do night-slides).
Sem internet, os slides funcionam normalmente; só a parte ao vivo some.

## Estrutura

```
index.html      slides + notas do apresentador (data-timing em cada slide)
css/geo.css     tema (cores por ato: --sec1 … --sec6)
js/deck.js      inicialização do Reveal, tema, rodapé
js/jogo.js      ponte com o jogo (iframe, Enter → postMessage, chip da sala)
js/svgs.js      alfabetos convertidos em curvas + mapa da mão inglesa (gerado; não depende de fonte CJK)
img/            fotos (capturas do Street View e Wikimedia Commons)
vendor/         reveal.js 5.1.0, fontes Inter e JetBrains Mono (licenças incluídas)
legado-react/   a apresentação antiga em React (só referência)
```

## Créditos

- Fotos do Wikimedia Commons: Ridiculopathy (CC0), Dickelbers (CC BY-SA 4.0), 円周率３パーセント (CC BY-SA 4.0).
- Mapas: Natural Earth (domínio público), via `world-atlas`, projetados com `d3-geo`.
- As demais fotos são capturas do Google Street View.
