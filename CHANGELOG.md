# Changelog

Todas as mudanças relevantes do NuBanko ficam registradas aqui.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o
[Versionamento Semântico](https://semver.org/lang/pt-BR/) (`MAJOR.MINOR.PATCH`):

- **MAJOR**: mudança incompatível (ex.: contrato da API que quebra clientes, migração que exige ação manual).
- **MINOR**: funcionalidade nova, compatível com a versão anterior.
- **PATCH**: correção de defeito, sem funcionalidade nova.

A versão fica em `package.json` e `web/package.json` (o Perfil mostra a do build) e cada lançamento
ganha a tag `vX.Y.Z` no `master`. Como lançar uma versão: `DESENVOLVIMENTO.md`, seção 14.

## [Não lançado]

## [1.0.7] - 2026-12-02

### Alterado
- Página de Privacidade informa o cookie de sessão (único, necessário para manter a pessoa conectada,
  7 dias renovados com o uso), o IP e o navegador guardados em cada sessão e a preferência de ocultar
  valores salva no aparelho, como pede o guia de cookies da ANPD. A política vai para a versão
  `2026-12`, aceita nos novos cadastros; quem já tem conta continua com a versão que aceitou.

## [1.0.6] - 2026-12-02

### Corrigido
- O chip de data ("Hoje") abre o calendário ao clicar em qualquer ponto. No computador, o Chrome só
  abria pelo ícone na ponta direita do campo.

### Alterado
- Datas que não são hoje nem ontem mostram o ano ("5 de nov. de 2026") no chip de data, na lista de
  lançamentos e no histórico da caixinha.

## [1.0.5] - 2026-12-02

### Alterado
- Logo do NuBanko ("N.") no ícone do PWA, no favicon (ICO e SVG) e no ícone da tela de início do
  iPhone (`apple-touch-icon`). O Android recorta os ícones `maskable` próprios, com margem de
  segurança, e os ícones `any` ficam com os cantos arredondados.

### Documentação
- Vídeo do pitch (`NuBanko_Pitch_60s.mp4`) e o link para ele no README e em `docs/video.md`.

## [1.0.4] - 2026-11-27

### Documentação
- README com o app publicado e o projeto na Netlify no lugar das instruções locais, contas de
  demonstração (Lari, Pedro e Ana, com três meses de dados), funcionalidades e automações no ar,
  números atuais de testes e cobertura e capturas novas, tiradas do app publicado.
- README com a equipe e os papéis, os slides do pitch (`docs/slides/`), o Prompt Log, o plano de
  testes, o registro de bugs, o checklist de segurança e LGPD, a avaliação crítica e os registros
  individuais.
- `web/README.md` aponta para o app publicado.

## [1.0.3] - 2026-11-27

### Alterado
- O menu inferior tem só **Início** e **Caixinhas**, com o "+" de novo lançamento no centro. O Perfil
  saiu do menu e continua no avatar com as iniciais, no topo de todas as telas logadas.

### Corrigido
- A aba atual do menu inferior não se destacava: a cor da marca nunca era aplicada (a classe do
  `routerLinkActive` perdia para a cor padrão na ordem do CSS). Agora a aba atual fica na cor da
  marca, em negrito e com uma barra no topo, para não depender só da cor (WCAG 1.4.1).

### Testes
- E2E da navegação inferior (`web/e2e/06-navegacao.e2e.ts`, 360×740 e 390×844): itens e ordem do
  menu, "+" centralizado e nos 40% inferiores (U-00.4), alvos de toque de 44px ou mais, troca de aba
  com `aria-current` e destaque visual, "+" abrindo o lançamento na aba Caixinhas (R-02.1), Perfil pelo
  avatar, menu à vista após rolar e navegação por teclado.
- Testes de componente do menu: itens e ordem, ausência do Perfil e `aria-current` na aba da rota.

## [1.0.2] - 2026-11-27

### Corrigido
- Cadastro, login e todo `/api/auth/*` respondiam 502 em produção: o pooler do Netlify DB (Neon)
  recusa o parâmetro `search_path` na conexão. O `search_path` do papel `nubanko_auth` passa a
  ser definido no banco (`scripts/preparar-banco-netlify.sh`), e o código não o envia mais.
  Bancos já existentes precisam de `alter role nubanko_auth set search_path = auth` (feito em produção
  antes deste deploy; local: DESENVOLVIMENTO.md, seção 13.7).

## [1.0.1] - 2026-11-27

### Corrigido
- Login e cadastro mandam para o início quem já está com a sessão ativa (inclusive com o cookie
  válido ao reabrir o site). Quem está sem sessão e abre o site cai no login.
- Os links entre login e cadastro aparecem sem rolar a tela: "Criar conta" logo abaixo do
  formulário de login e "Já tem uma conta? Entrar" no topo do cadastro.

### Alterado
- O deploy de produção acontece só com o push de uma tag `vX.Y.Z` no `master`, pelo GitHub
  Actions (`.github/workflows/deploy.yml`), que confere versão e changelog e roda os testes antes.
  Os builds que a Netlify dispararia a cada push são cancelados (`ignore` no `netlify.toml`).

## [1.0.0] - 2026-11-27

Primeira versão: PWA de controle financeiro para quem está no primeiro salário ou estágio.

### Adicionado

**Conta e acesso (spec 01)**
- Cadastro numa tela só (nome, e-mail, senha e aceite da política), sem confirmação de e-mail: a
  pessoa já entra na conta.
- Senha com 8+ caracteres, 1 número e 1 símbolo, com indicador ao digitar.
- Login com mensagem neutra ("E-mail ou senha incorretos.") e limite de tentativas.
- Rotas internas exigem sessão; sem ela, vai para o login e volta para a rota pedida depois.
- Sessão em cookie `HttpOnly`, `Secure` e `SameSite=Lax`; o token nunca aparece no corpo das respostas.

**Lançamentos (spec 02)**
- Botão "+" que abre o registro de gasto ou entrada de qualquer aba.
- Teclado numérico próprio, preenchido em centavos da direita para a esquerda.
- Categoria obrigatória por tipo, descrição opcional (até 60 caracteres) e data sem futuro.
- Lista do mês agrupada por dia, com edição e exclusão.

**Painel do mês (spec 03)**
- Saudação, seletor de mês (sem avançar além do atual) e saldo com entradas e gastos.
- Botão para esconder os valores, salvo só no aparelho.
- Rosca de gastos por categoria com percentuais que somam 100,0%.
- Caixinhas mais próximas do prazo e últimos 4 lançamentos.

**Caixinhas (spec 04)**
- Caixinhas com ícone, nome, meta e prazo, com sugestão de quanto guardar por mês.
- Guardar e retirar, com retirada limitada ao saldo e validada no banco.
- Edição, e exclusão só com saldo zero.

**Perfil e privacidade (spec 05)**
- Perfil com iniciais, nome, e-mail e data de cadastro; edição do nome.
- Alterar senha (pede a atual e desconecta os outros aparelhos).
- Excluir a conta, digitando "EXCLUIR" e a senha: apaga a pessoa e todos os dados dela.
- Texto de privacidade e versão do build no rodapé.
- Telas "Esqueci a senha" e "Nova senha", prontas para quando houver SMTP. **Desligadas em
  produção nesta versão**: sem SMTP, o link não aparece e as rotas da API respondem 404.

**Segurança e dados**
- Postgres com RLS em todas as tabelas: cada pessoa só lê e altera os próprios dados, mesmo se o
  código esquecer um filtro. As functions conectam com papéis sem `BYPASSRLS`.
- Textos livres (nome do perfil, nomes de caixinhas e descrições) cifrados com AES-256-GCM, chave
  por pessoa; o banco recusa esses campos em texto puro.
- Escritas vindas de outro site recebem `403` (proteção contra CSRF).

**API e plataforma**
- API em Netlify Functions (`/api/*`) com Better Auth em `/api/auth/*`.
- Contrato OpenAPI 3.1 em `docs/api/openapi.yaml`, com todos os erros documentados.
- PWA com service worker; telas pensadas para 360×740.
- Deploy na Netlify a partir do `master`, com script para preparar o Netlify DB
  (`scripts/preparar-banco-netlify.sh`).
- Ambiente local com Docker Compose (Postgres, migrações, Mailpit e `netlify dev`).

**Qualidade**
- Testes de banco (pgTAP), da API (Vitest, com duas contas provando o isolamento), do front
  (Vitest, ~99% de linhas) e E2E (Playwright com checagem de acessibilidade axe) em 360×740 e 390×844.

[Não lançado]: https://github.com/hullick/Desafio-Kodie-Final/compare/v1.0.1...develop
[1.0.1]: https://github.com/hullick/Desafio-Kodie-Final/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/hullick/Desafio-Kodie-Final/releases/tag/v1.0.0
