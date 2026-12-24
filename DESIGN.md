---
name: Leilao dos 100
description: Leilao de jogadores de futebol com moeda do jogo (pila), sem dinheiro real, conta opcional para criar sala
colors:
  primary: "#00d4ff"
  primary-hover: "#00a3cc"
  secondary: "#9b59b6"
  secondary-hover: "#8e44ad"
  accent: "#00ff88"
  neutral-bg: "#0a0a0f"
  neutral-text: "#e0e0e8"
  neutral-bg-soft: "#16161a"
  neutral-border: "#2a2a3a"
  neutral-bg-light: "#f5f5f5"
  neutral-text-light: "#1a1a1a"
  destructive: "#ff004d"
  code: "#00d4ff"
typography:
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: 16
    fontWeight: 400
    lineHeight: 1.5
  display:
    fontFamily: "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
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
    neumorphic: "inset 4px 4px 12px rgba(0,212,255,.05), -4px -4px 8px rgba(255,255,255,.05)"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    border: "1px solid {colors.primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    fontWeight: 600
    fontSize: 15
    "&:hover": {
      backgroundColor: "{colors.primary-hover}"
    }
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
    outlineColor: "{colors.code}"
  selected:
    backgroundColor: "{colors.neutral-bg-selected}"
    border: "2px solid {colors.primary}"
code:
  fontFamily: "{typography.mono.fontFamily}"
  letterSpacing: "6"
  fontWeight: "900"
  color: "{colors.code}"

## Overview

**Creative North Star: "Leilão dos 100 - Interface Rica e Dinâmica"**

Uma plataforma de leilão de futebol moderna, com animações complexas, dark mode com background que muda de cor, gradients futuristas, neumorphic/glassmorphism details e partículas de fundo. O visitante vive uma experiência imersiva de leilão de jogadores, não apenas olha para uma ficha de técnica.

O mundo entra apenas por tipo, paleta, densidade e um movimento de assinatura; nunca organiza a página.

## Colors

### Primary
- **[Ciano Elétrico]** (#00d4ff): botões primários, hover states, elementos de destaque; usado nos CTAs principais ("Dar lance", "Criar sala", "Aceitar troca").
- **[Ciano Escuro]** (#00a3cc): hover do botão primário, cor do código da sala e dos valores de pila na tela de leilão.

### Secondary
- **[Roxo Gradientado]** (#9b59b6): secundários, hover states alternativos, cards em modo escuro.
- **[Roxo Mais Profundo]** (#8e44ad): hover do botão secundário, elementos de apoio.

### Accent
- **[Verde Neon]** (#00ff88): calls-to-action, lances bem-sucedidos, efeitos de destaque; usado em anúncios de lance bem-sucedido, sombras de destaque.
- **[Util]** (#00ff88): brilhos sutis, sombras de destaque.

### Neutral Dark
- **[Papel Profundo]** (#0a0a0f): fundo de página, cards, inputs e fundo do botão secundário/ghost em modo dark.
- **[Tinta]** (#e0e0e8): texto principal, títulos, rótulos, nomes de time e técnico em modo light.
- **[Aresta]** (#2a2a3a): borda de cards, inputs, botões secundários e ghost; divisor sutil entre seções.

### Neutral Light
- **[Papel Claro]** (#f5f5f5): fundo de página (light mode), cards, inputs e fundo do botão secundário/ghost.
- **[Tinta]** (#1a1a1a): texto principal, títulos, rótulos, nomes de time e técnico.
- **[Grafite]** (#71717a): texto secundário, descrições, placeholders, estados desabilitados sutis.

### Destructive
- **[Alerta]** (#ff004d): botões de ação destrutiva ("Remover jogador", "Sair do leilão").

**The One Accent Rule.** A paleta é rica com 5 cores definidas, sem excessos. Cada uma tem um papel específico.

## Typography

**Display / Body / Label Fonts:** Inter com fallback para pilha de sistema (ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif), sem serifa, neutra e legível. Poppins para headlines, sem serifa, moderna e legível. Monospace para códigos (ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace).

### Hierarchy
- **Display** (900, 34px, tracking -0.5, line-height 1.1): manchete da landing ("100 pila na mão.").
- **Headline** (900, 30px, line-height 1): nomes de jogadores em destaque.
- **Title** (700, 18px): títulos de seção e h2.
- **Label** (600, 14px): rótulos de formulário e h3 de card.
- **Body** (400, 16px, line-height 1.5): parágrafos e descrições.
- **Mono** (900, 14px, tracking 6): código da sala (42px no lobby), valores de pila, segundos do leilão.

## Layout

Container único de largura máxima 1200 px, centralizado (margin auto), padding 20 px nas laterais. Cabeçalho fixo no topo (sticky) com borda inferior de 1 px {colors.neutral-border}. Cards em grid responsivo (`repeat(auto-fit, minmax(Ypx, 1fr))`) com gap 16–20 px. Espaçamento entre blocos de 20 px (margin "20px 0" nos cards). Breakpoints nomeados no código responsivos aos grids auto-fit e dos percentuais de largura.

## Elevation & Depth

**Camadas de profundidade:**
- **Camada 0:** Superfície plana — sem sombras projetadas, elevação 3D, glow. A superfície é plana com tons muito suaves (uma linha de 1 px de borda #e4e4e7 e uma sombra quase imperceptível de 0 1px 2px rgba(0,0,0,.05) nos cards), como um papel sobre uma mesa.
- **Camada 1:** Neumorphic — cards com `inset 4px 4px 12px rgba(0,212,255,.05), -4px -4px 8px rgba(255,255,255,.05)`, sugere papel sobre mesa sem levantar o elemento do fundo.
- **Camada 2:** Glassmorphism — cards com `background: rgba(0,212,255,0.05)`, `border: 1px rgba(0,255,136,0.3)`, blur sutil nos momentos de interação.
- **Estados de hover** usam cor e elevação: botão primário escurece de #00d4ff para #00a3cc; selecionados ganham borda 2px #00d4ff e fundo #f5f5f5 (light) ou #16161a (dark).

**Shadow Vocabulary:**
- `0 1px 2px rgba(0,0,0,.05)` — card (sombra ambiente mínima) — Camada 0
- `0 1px 2px rgba(0,0,0,.06)` — botão btn e btnGhost (sombra ambiente mínima) — Camada 0
- `inset 4px 4px 12px rgba(0,212,255,.05), -4px -4px 8px rgba(255,255,255,.05)` — card neumorphic (Camada 1)
- `0 4px 20px rgba(0,212,255,.15)` — card hover (Camada 2, framer-motion)

## Shapes

Radius 8 px nos cards (md). Radius 6 px em inputs e botões menores (sm). Avatares e fotos de perfil em círculo (full 50%). Borda de 1 px #2a2a3a como única linha de separação; estados selecionados usam borda 2 px #00d4ff. Nenhum clipping irregular nem formas orgânicas.

## Do's and Don'ts

### Do:
- Use fundo dark mode (#0a0a0f) com background animado que muda de cor como padrão
- Use #00d4ff para a ação primária e #00a3cc no seu hover
- Use #00ff88 para lances bem-sucedidos e highlights
- Use #9b59b6 para secundárias e estados alternativos
- Use radius 8 px nos cards, 6 px em inputs e botões
- Mantenha texto secundário em #71717a para não competir com o primário
- Mantenha sombras abaixo de `0 4px 20px` (apenas ambiente/profundidade controlada)
- Use Poppins para headlines, Inter para corpo

### Don't:
- Não use mais de 5 cores de ação simultaneamente
- Não adicione cores de ação além de #00d4ff, #00ff88, #9b59b6
- Não use radius diferente de 6 px / 8 px / 12 px sem motivo
- Não coloque texto colorido além de #1a1a1a, #e0e0e8 e #00d4ff exceto estados de destaque pontuais
- Não use gradientes sem propósito definido — todos os backgrounds têm função (animam, indicam estado, etc.)

## Components

**Card** — superfície com 5 variantes: default, neumorphic, glassmorphism, selected, destrutiva. Usado em todo lugar como recipiente de seção.

**Buttons** — cinco variantes. Primária (#00d4ff, texto branco, radius 8 px, hover #00a3cc), Secundária (fundo branco, texto #0a0a0f, borda #2a2a3a), Accent (#00ff88, texto #0a0a0f), Ghost (fundo transparente, borda #2a2a3a, texto #71717a), Destrutiva (#ff004d, texto branco). Todas com font-weight adequado, cursor pointer e radius 8 px.

**Inputs** — fundo com glassmorphism (background rgba(0,212,255,0.05), border 1px rgba(0,255,136,0.3)), radius 8 px, padding 10px 12px, fonte 16 px. Outline de foco em #00d4ff.

**Selected** — estado de seleção: fundo #f5f5f5, borda 2 px #00d4ff. Usado para time escolhido e posições de mercado.

**Code** — monospace, maiúsculo, letter-spacing 6, font-weight 900, cor #00d4ff. Usado para o código da sala (42px no lobby) e valores numéricos de destaque.

**Pitch** — campinho do time: fundo #0b6b35 (mantido do DESIGN.md anterior mas adaptado — ou pode ser #0a0a0f com overlay gradient), radius 14 px, branco sobre ele para os slots de jogador. Sem gradiente nem iluminação; é um retângulo colorido sobre a mesa.

## Creative North Star: "O Cartão do Técnico Dinâmico"

Não uma ficha estática, mas uma interface que respira, anima e responde. O visitante é envolvido por gradients que fluem, partículas que reagem ao mouse, cards que flutuam levemente e botões que revelam gradients ao passar o mouse. É um leilão que sente vivo — mas mantém a lógica pura do jogo.

## Do's and Don'ts (Resumo Extendido)

### Do:
- Use fundo dark mode (#0a0a0f) com background animado que muda de cor como padrão
- Use #00d4ff para a ação primária e #00a3cc no seu hover
- Use #00ff88 para lances bem-sucedidos e highlights
- Use #9b59b6 para secundárias e estados alternativos
- Use radius 8 px nos cards, 6 px em inputs e botões
- Mantenha texto secundário em #71717a para não competir com o primário
- Mantenha sombras abaixo de `0 4px 20px` (apenas ambiente/profundidade controlada)
- Use Poppins para headlines, Inter para corpo
- Animações framer-motion com variants declarativos

### Don't:
- Não use mais de 5 cores de ação simultaneamente
- Não adicione cores de ação além de #00d4ff, #00ff88, #9b59b6
- Não use radius diferente de 6 px / 8 px / 12 px sem motivo
- Não coloque texto colorido além de #1a1a1a, #e0e0e8 e #00d4ff exceto estados de destaque pontuais
- Não use gradientes sem propósito definido — todos os backgrounds têm função (animam, indicam estado, etc.)
- Não esqueça the `prefers-reduced-motion` media query — partículas desaceleradas ou parada para usuários que solicitaram

## Design Tokens (para implementação)

```css
:root {
  --primary: #00d4ff;
  --primary-hover: #00a3cc;
  --secondary: #9b59b6;
  --secondary-hover: #8e44ad;
  --accent: #00ff88;
  --neutral-bg: #0a0a0f;
  --neutral-text: #e0e0e8;
  --neutral-bg-light: #f5f5f5;
  --neutral-text-light: #1a1a1a;
  --destructive: #ff004d;
  --code: #00d4ff;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

## Dark Mode Strategy

- **Prefers-color-scheme:** `dark` — auto switch based on system
- **Manual toggle:** Botão no header que salva preferência no `localStorage` com chave `leilao100-theme`
- **Background animation:** Sempre rodando independente do modo, mas cores adaptam (ciano/noite, rosa/laranja de dia)
- **Respect user:** `prefers-reduced-motion` — partículas desaceleradas ou parada

## Animations Vocabulary

- **Button primary hover:** `scale(1.05)` + `border-reveal gradient` (framer-motion)
- **Card lift:** `y: -8` on hover, `box-shadow: 0 20px 40px rgba(0, 212, 255, 0.2)` (framer-motion)
- **Auction timer:** Countdown animado com cor que muda conforme tempo: verde (#00ff88) → amarelo (transition) → vermelho (#ff004d adapted) (framer-motion)
- **Player cards:** Flutuação `y: -5` suave, hover tilt effect (framer-motion)
- **Modal transitions:** `from-to` com `spring` configurado (react-spring)
- **Sidebar open/close:** `from` config com `velocity: 0.8, damping: 20` (react-spring)

## Canvas Partículas (background)

- **Quantidade:** 80 partículas max, reduz no mobile (max 30)
- **Cores:** Ciano (#00d4ff) e verde neon (#00ff88) saindo do centro
- **Interação:** Mouse position afeta direção das partículas
- **Performance:** `requestAnimationFrame` com `will-change: transform`
- **Reduced motion:** `prefers-reduced-motion` — partículas desaceleradas ou parada
- **Loop:** `requestAnimationFrame` com ~60fps, parado em mobile para economizar bateria