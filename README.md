# Site Fisioclin

Site one-page em Next.js (exportação estática) com painel de edição pelo celular (Decap CMS) em `/admin`.

## Colocar no ar com o painel de edição (uma vez só, ~10 minutos)

O painel só funciona quando o site é publicado a partir do GitHub (o arrastar-e-soltar do Netlify Drop não tem painel).

1. **GitHub:** crie um repositório (ex.: `fisioclin-site`) e envie todos os arquivos desta pasta
   (no site do GitHub: *Add file > Upload files*, arraste o conteúdo da pasta descompactada).
2. **Netlify:** *Add new project > Import an existing project > GitHub* e escolha o repositório.
   As configurações de build já vêm do `netlify.toml`. Clique em *Deploy*.
3. **Nome do site:** em *Project configuration > Change project name*, use `fisioclin`
   (fica `fisioclin.netlify.app`). Se escolher outro nome, troque o endereço em
   `public/admin/config.yml` (site_url e display_url) e em `lib/clinic.ts` (siteUrl).
4. **Login do painel:** em *Project configuration > Identity*, clique em *Enable Identity*.
   Em *Registration*, marque **Invite only**. Em *Services > Git Gateway*, clique em **Enable Git Gateway**.
5. **Convidar a doutora:** na aba *Identity*, *Invite users*, coloque o e-mail dela.
   Ela recebe um e-mail, cria a senha e já cai no painel.

**Link do painel:** `https://fisioclin.netlify.app/admin/`
Dica: no celular, abra o link e use "Adicionar à tela inicial" para virar um ícone de app.

## O que dá para editar no painel

- **Horários e feriados:** horário de cada dia e datas especiais (fechado ou horário especial).
  Nos 7 dias antes de um feriado aparece uma faixa no topo do site.
- **Informações gerais:** aviso no topo, título, texto principal, nome da doutora, telefone, WhatsApp, Instagram, endereço.
- **Tratamentos:** categorias, tratamentos, benefícios e "indicado para".
- **Antes e depois:** enviar fotos novas direto do celular.
- **Dúvidas frequentes.**

Depois de clicar em *Publicar*, o site atualiza sozinho em cerca de 1 minuto.

## Rodar no computador

    npm install
    npm run dev
