# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

O criador do jogo e quem ele chamar — principalmente amigos e família à distância (primo, pai, etc.). Cada um entra na sala como técnico e disputa os jogadores no leilão. Também há modo solo, para jogar sozinho contra o robô quando não há ninguém online. Ambos os modos existem, com o multiplayer como o coração do jogo.

## Product Purpose

Jogo de leilão multiplayer de montar times de futebol. Cada técnico recebe 100 pila (dinheiro de mentira, sem valor real), o mesmo jogador aparece para todos ao mesmo tempo, quem der o maior lance leva, e nenhum jogador se repete entre os times. O objetivo é montar o melhor time gastando melhor que os outros, não apenas gastando mais.

## Positioning

Diferencial: o leilão começa em 1 pila e o mesmo jogador está disponível para todos simultaneamente — quem der o maior lance leva, sem repetição de jogador entre times. Não é "quem gasta mais vence", é "quem gasta melhor vence". Nome e ideias próprias, sem copiar o 100 pra Cada.

## Operating Context

Navegador web (celular ou computador), hospedado na Vercel em `leilaodos100.vercel.app`. Salas de até 8 técnicos, código de 5 letras para entrar, salas públicas ou privadas (com senha). Conexão entre navegadores via Supabase Realtime para o estado da partida; Supabase também para auth Google e banco de dados (salas e contas). Modo solo contra o computador funciona sem conta.

## Capabilities and Constraints

- Grátis, sem dinheiro real nas partidas (pila é dinheiro de mentira), sem aposta nem prêmio real
- Jogo de fã, inspirado no 100 pra Cada (100pracada.thefenomeno.com), sem afiliação com clubes, ligas ou jogadores
- Conta opcional para jogar; obrigatória apenas para criar sala (conta local ou Google via Supabase)
- Categorias de jogadores: Brasileirão, América, Europa, Inglaterra
- Formações de 5 ou 11 jogadores
- Site branco, limpo e profissional
- Nada de overall acima de 110; Mauro Shampoo e Pelé no teto (overall 110)
- Versão atual: Beta β 3.2

## Brand Commitments

Nome: Leilão dos 100. Voz: direta, em português do Brasil, tom de jogo de fã feito por diversão. Imagem/mascote: Cabra GOAT. Créditos da ideia original aos criadores do 100 pra Cada e do The Fenômeno; não é afiliado a eles nem a clubes, ligas ou jogadores.

## Evidence on Hand

- Repositório clonado em `C:\Users\cisra\OneDrive\Documentos\Leilao dos 100` (Next.js 15, React 18, Supabase Realtime, Supabase)
- README com instruções de publicação na Vercel e execução local (`npm install` + `npm run dev`)
- Páginas existentes: landing, jogo (leilão, mercado, formação, placar), termos de uso, privacidade
- Assets públicos: logo `/cabra-goat.webp`, nota de 100 pila, hino `/hino-leilao.mp3`, favicon de jogadores
- Sem PRODUCT.md prévio; sem DESIGN.md; sem `.impeccable/` ainda

## Product Principles

1. Multiplayer primeiro: o jogo vive da disputa em tempo real entre técnicos em uma sala.
2. Grátis e sem dinheiro real: a pila é fictícia, nunca há aposta ou prêmio em dinheiro.
3. Conta opcional: joga-se sem cadastro; conta só é exigida para criar sala.
4. Identidade própria: nome, ideias e marca próprias, sem copiar o 100 pra Cada nem afirmar afiliação a clubes ou jogadores.
5. Site branco, limpo e profissional: clareza acima de enfeite.
6. Teto de overall 110: Mauro Shampoo e Pelé no topo, sem exceção.

## Accessibility & Inclusion

Jogo livre para todas as idades; menores devem jogar com conhecimento dos responsáveis. Sem exigência de conta para entrar em sala ou jogar solo.
