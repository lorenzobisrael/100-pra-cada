---
name: Leilão dos 100
description: Leilão de jogadores de futebol com moeda do jogo (pila), sem dinheiro real, conta opcional só para criar sala
colors:
  primary: "#14231a"
  primary-hover: "#0b6b35"
  neutral-bg: "#ffffff"
  neutral-text: "#09090b"
  neutral-muted: "#71717a"
  neutral-border: "#e4e4e7"
  neutral-bg-soft: "#fafafa"
  neutral-bg-selected: "#f4f4f5"
  destructive: "#d93636"
  code: "#0b6b35"
  input-outline: "#a1a1aa"
typography:
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: 16
    fontWeight: 400
    lineHeight: 1.5
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: 34
    fontWeight: 900
    letterSpacing: "-0.5"
    lineHeight: 1.1
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: 14
    fontWeight: 600
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: 14
    fontWeight: 900
    letterSpacing: "6"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "14px"
  full: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  xxl: "20px"
components:
  card:
    backgroundColor: "{colors.neutral-bg}"
    border: "1px solid {colors.neutral-border}"
    rounded: "{rounded.lg}"
    padding: "20px"
    margin: "14px 0"
    boxShadow: "0 1px 2px rgba(0,0,0,.05)"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#fafafa"
    border: "1px solid {colors.primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    fontWeight: 600
    fontSize: 15
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    border: "1px solid {colors.neutral-border}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
    fontWeight: 600
    fontSize: 14
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "#fff"
    border: "1px solid {colors.destructive}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
    fontWeight: 600
    fontSize: 14
  button-ghost:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    border: "1px solid {colors.neutral-border}"
    rounded: "{rounded.md}"
    padding: "11px 18px"
    fontWeight: 600
    fontSize: 15
    margin: "6px 4px 0 0"
    boxShadow: "0 1px 2px rgba(0,0,0,.06)"
  input:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    border: "1px solid {colors.neutral-border}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    fontSize: 16
    outlineColor: "{colors.input-outline}"
  selected:
    backgroundColor: "{colors.neutral-bg-selected}"
    border: "2px solid {colors.primary}"
  code:
    fontFamily: "{typography.mono.fontFamily}"
    letterSpacing: "6"
    fontWeight: 900
    color: "{colors.code}"

## Overview

**Creative North Star: "O Cartão do Técnico"**

Uma ficha técnica sobre mesa: branco, limpo, profissional, direto. Cinza escuro (#09090b) sobre fundo branco (#ffffff), com um único acento de ação — azul petróleo (#14231a) — que vira verde escuro (#0b6b35) no hover do botão primário. Não há gradientes, sombras 3D, brilhos ou qualquer traço de "cara de IA". A superfície é plana com tons muito suaves (uma linha de 1 px de borda #e4e4e7 e uma sombra quase imperceptível de 0 1px 2px rgba(0,0,0,.05) nos cards), como um papel sobre uma mesa. O código da sala aparece em monospace, maiúsculo, com espaçamento largo, cor #0b6b35, para ser lido de longe e ditado ao telefone.

**Key Characteristics:**
- Fundo branco puro (#ffffff), texto #09090b, apenas um acento de ação (#14231a) e um destrutivo (#d93636)
- Bordas de 1 px #e4e4e7, radius 12 px nos cards, 8 px em inputs e botões
- Sem gradientes, sem sombras 3D, sem cara de IA; superfície plana tipo ficha sobre mesa
- Código da sala em monospace #0b6b35, letter-spacing 6, font-weight 900
- Texto secundário em #71717a para não competir com o primário

## Colors

Uma paleta de um único acento sobre tons neutros: quase nenhum cor, exceto o azul petróleo da ação primária e o verde escuro de seu hover.

### Primary
- **[Azeite Petroleum]** (#14231a): botão primário de ação, borda e fundo; usado nos CTAs principais ("Jogar agora", "Criar conta", "Dar lance", "Aceitar troca").
- **[Azeite Escuro]** (#0b6b35): hover do botão primário, cor do código da sala e dos valores de pila na tela de leilão.

### Neutral
- **[Papel]** (#ffffff): fundo de página, cards, inputs e fundo do botão secundário/ghost.
- **[Tinta]** (#09090b): texto principal, títulos, rótulos, nomes de time e técnico.
- **[Grafite]** (#71717a): texto secundário, descrições, placeholders, estados desabilitados sutis.
- **[Aresta]** (#e4e4e7): borda de cards, inputs, botões secundários e ghost; divisor sutil entre seções.
- **[Papel Claro]** (#fafafa): fundo de imagens de jogador no catálogo e fundo do Pitch (campinho).
- **[Papel Marcado]** (#f4f4f5): estado selecionado de time/campo e fundo alternado de avatar sem foto.

### Destructive
- **[Alerta]** (#d93636): botões de ação destrutiva ("Fechar a sala", "Recusar", "Passar").

**The One Accent Rule.** Nunca adicione uma terceira cor de ação. Se algo precisa destacar, use #14231a; se algo precisa alertar, use #d93636; todo o resto é tons de cinza, branco e papel.

## Typography

**Display / Body / Label Fonts:** Inter com fallback para pilha de sistema (ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif), sem serifa, neutra e legível. Monospace para códigos (ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace).

### Hierarchy
- **Display** (900, 34px, tracking -0.5, line-height 1.1): manchete da landing ("100 pila na mão.").
- **Headline** (900, 30px, line-height 1): nome do jogador em leilão.
- **Title** (700, 18px): títulos de seção e h2.
- **Label** (600, 14px): rótulos de formulário e h3 de card.
- **Body** (400, 16px, line-height 1.5): parágrafos e descrições.
- **Mono** (900, 14px, tracking 6): código da sala (42px no lobby), valores de pila, segundos do leilão.

## Layout

Container único de largura máxima 1100 px, centralizado (margin auto), padding 16 px nas laterais. Cabeçalho fixo no topo (sticky) com borda inferior de 1 px #e4e4e7. Cards em grid responsivo (`repeat(auto-fit, minmax(Xpx, 1fr))`) com gap 12–14 px. Espaçamento entre blocos de 14 px (margin "14px 0" nos cards). Rodapé centralizado com padding vertical 14 px acima e 26 px abaixo. Sem breakpoints nomeados no código; a responsividade vem dos grids auto-fit e dos percentuais de largura (min/max).

## Elevation & Depth

Superfície plana. Sem sombras projetadas, sem elevação 3D, sem glow. A única sombra é uma linha ambiente baixíssima (`0 1px 2px rgba(0,0,0,.05)` nos cards, `0 1px 2px rgba(0,0,0,.06)` nos botões btn/btnGhost) que sugere papel sobre mesa sem levantar o elemento do fundo. Estados de hover usam cor, não elevação: botão primário escurece de #14231a para #0b6b35; selecionados ganham borda 2px #14231a e fundo #f4f4f5.

**Shadow Vocabulary:**
- `0 1px 2px rgba(0,0,0,.05)` — card (sombra ambiente mínima)
- `0 1px 2px rgba(0,0,0,.06)` — botão btn e btnGhost (sombra ambiente mínima)

## Shapes

Radius 12 px nos cards principais (lg). Radius 8 px em inputs, botões e imagens menores (md). Radius 14 px no campinho do Pitch e no cartão hover de time (xl). Avatares e fotos de perfil em círculo (full 50%). Borda de 1 px #e4e4e7 como única linha de separação; estados selecionados usam borda 2 px #14231a. Nenhum clipping irregular nem formas orgânicas.

## Components

**Card** — superfície branca com borda 1 px #e4e4e7, radius 12 px, padding 20 px, sombra ambiente mínima. Usado em todo lugar como recipiente de seção.

**Buttons** — quatro variantes. Primária (#14231a, texto branco, radius 8 px, hover #0b6b35), Secundária (fundo branco, texto #09090b, borda #e4e4e7), Destructiva (#d93636, texto branco), Ghost (fundo branco, borda #e4e4e7, texto #09090b). Todas com font-weight 600, cursor pointer e radius 8 px.

**Inputs** — fundo branco, texto #09090b, borda 1 px #e4e4e7, radius 8 px, padding 10px 12px, fonte 16 px. Outline de foco em #a1a1aa.

**Selected** — estado de seleção: fundo #f4f4f5, borda 2 px #14231a. Usado para time escolhido e posições de mercado.

**Code** — monospace, maiúsculo, letter-spacing 6, font-weight 900, cor #0b6b35. Usado para o código da sala (42 px no lobby) e valores numéricos de destaque.

**Pitch** — campinho do time: fundo #0b6b35, radius 14 px, branco sobre ele para os slots de jogador. Sem gradiente nem iluminação; é um retângulo colorido sobre a mesa.

## Do's and Don'ts

### Do:
- Use fundo branco (#ffffff) e texto #09090b como padrão de página.
- Use #14231a para a ação primária e #0b6b35 no seu hover.
- Use radius 12 px nos cards, 8 px em inputs e botões.
- Use monospace #0b6b35 com letter-spacing 6 para o código da sala.
- Mantenha texto secundário em #71717a para não competir com o primário.
- Mantenha sombras abaixo de `0 1px 2px` (apenas ambiente mínima).

### Don't:
- Não use gradientes, sombras 3D, brilhos ou elementos com cara de IA.
- Não adicione cores de ação além de #14231a e #d93636.
- Não use radius diferente de 8 px / 12 px / 14 px sem motivo.
- Não coloque texto colorido além de #09090b, #71717a e #0b6b35 exceto estados de erro/destaque pontuais.
