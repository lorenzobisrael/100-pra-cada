---
version: 1
slug: "app-page-js"
primary_target: "app/page.js"
related_targets: []
---

## Direction contract

### THESIS
A tela da sala e do leilão é uma ficha de técnico sobre a mesa: branco, limpo, profissional, onde o visitante sabe onde tudo está antes de notar o mundo. Recusa o padrão da categoria de jogos esportivos — gradiente verde de campo, camisa de time como decoração, efeito 3D em cartas de jogador, cara de interface gerada por IA. O mundo entra apenas por tipo, paleta, densidade e um movimento de assinatura; nunca organiza a página.

### OWN-WORLD
Fundo branco puro (#ffffff). Texto principal em cinza escuro quase preto (#09090b), legendas em cinza médio (#71717a). Cor de ação principal: azul petróleo (#14231a) ou verde escuro profundo. Vermelho suave (#d93636) só para ações destrutivas (fechar sala, recusar troca). Botões: fundo cinza escuro ou azul petróleo, texto branco, raio 8px, quase sem sombra. Cards: fundo branco, borda 1px #e4e4e7, raio 12px, preenchimento generoso (padding 20-22px). Estado selecionado: borda 2px azul petróleo, fundo levemente cinza (#f4f4f5). Código da sala em fonte monospace com espaçamento amplo entre letras. Títulos e números grandes em sem-serifão com fontWeight 900. Corpo em Inter, 16px, linha 1.65. Sem gradiente, sem sombra pesada, sem brilho de IA. Reconhecível com o conteúdo removido: fundo branco, borda cinza sutil, raio 12px, texto cinza escuro, ação principal azul petróleo.

### STORY
O visitante entende que está numa sala de leilão de jogadores de futebol. Vê o código da sala em grande no centro, a lista de técnicos com time e formação, o jogador em leilão com foto, lance atual e cronômetro. Acredita que pode criar sala, entrar por código, fazer lance +1/+5/+10, passar, montar formação no campinho e trocar jogadores no mercado. Faz: cria ou entra na sala, escolhe categoria e time, assiste ao leilão, dá lance, define posição no campinho, vai para a final e vê o placar.

### FIRST VIEWPORT
Cabeçalho com logo Cabra GOAT (camisa 100) à esquerda e conta/entrar com Google à direita. Abaixo, código da sala em monospace grande centralizado. À esquerda: card "Montar seu time" (nome do técnico, nome do time, categoria, time favorito, WhatsApp opcional, criar/atualizar conta). À direita: card "Criar sala" (nome, pública/privada, senha, quantidade de técnicos, botão Criar sala) e card "Entrar numa sala" (código de 5 letras, senha, botão Entrar pelo código). Debaixo: Hub de salas com lista de salas públicas. Ação primária: "Criar sala" ou "Entrar pelo código", ambos em azul petróleo/cinza escuro.

### FORM
Forma: Cartão do Técnico (ficha administrativa sobre mesa, branco/limpo/profissional). Posição na lista ordenada: Direção 2 escolhida pelo usuário, que pinou o mundo inteiro. SEED REFERENCE: seed: none (pinned) — "Cartão do Técnico": ficha técnica de papel sobre mesa, branco limpo profissional, cinza escuro e azul petróleo, raio 12px, código da sala em monospace, conta opcional, termo e privacidade só no rodapé.

### FINISH
"unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
