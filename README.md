# Site AgroCarmo · Agropecuária e Pet

Site institucional da AgroCarmo (Ceilândia Norte, Brasília-DF), com 17 páginas estáticas: home, 5 páginas de serviço (banho e tosa, pet shop, aquarismo, aves e papagaios, agropecuária), sobre, contato, blog com 6 artigos, privacidade e 404.

Visual: cantos arredondados, vidro e detalhes dourados; fontes Playfair Display (títulos) e Plus Jakarta Sans (texto). Para testar outra fonte, troque os imports e as variáveis --font-display / --font-sans em src/styles/global.css.

Feito em **Astro 7**: cada página é gerada como HTML pronto, com o conteúdo e o schema já dentro do arquivo. Isso é o melhor cenário para o Google e para as IAs (ChatGPT, Claude, Perplexity), que leem o HTML sem executar JavaScript.

## Comandos

```bash
npm install        # primeira vez
npm run dev        # rodar localmente (http://localhost:4321)
npm run build      # gerar o site final na pasta dist/
npm run preview    # ver o build final antes de publicar
npm run check      # checar erros de tipo
```

## Onde mudar cada coisa

| O que | Arquivo |
|---|---|
| Telefone, endereço, horário, Instagram, domínio, serviços, FAQ geral | `src/data/site.ts` |
| Domínio (também) | `astro.config.mjs` e `public/robots.txt`, `public/llms.txt`, `public/llms-full.txt` |
| Cores e fontes | `src/styles/global.css` (bloco `:root`) |
| Artigos do blog | `src/content/blog/*.md` (um arquivo por artigo) |
| Mitos e verdades | `src/components/Myths.astro` |
| Fotos da galeria | `src/components/Gallery.astro` |

### Publicar um artigo novo no blog
1. Copie um `.md` de `src/content/blog/` e renomeie (o nome do arquivo vira a URL).
2. Preencha o cabeçalho: `title`, `seoTitle` (até 60 caracteres), `description` (até 150), data, categoria, capa e FAQ.
3. Escreva o texto em Markdown, com `##` para as seções (elas viram o índice lateral).
4. `npm run build` e suba a pasta `dist/`. Sitemap, RSS e schema se atualizam sozinhos.

### Adicionar fotos novas
Coloque os originais numa pasta, acrescente os nomes em `scripts/processar_imagens.py` (dicionário `FOTOS`, com nome descritivo de SEO) e rode:
```bash
python -I scripts/processar_imagens.py "C:/caminho/das/fotos"
```

## Publicar na Hostinger
1. `npm run build`
2. Envie **o conteúdo** da pasta `dist/` para `public_html/` (inclui o `.htaccess`, que força HTTPS, remove o www, liga cache e o X-Robots-Tag).
3. Depois de publicar: Google Search Console → enviar `https://agrocarmo.com.br/sitemap-index.xml`.

## Pendências (confirmar com a AgroCarmo)
- [ ] **Domínio definitivo** (no ar em `www.agrocarmo.com.br`, na Vercel; o sem www redireciona)
- [x] Horário confirmado: segunda a sábado 8h às 20h, domingo fechado
- [ ] **Formas de pagamento** (FAQ e schema dizem Pix, dinheiro, débito e crédito)
- [ ] **E-mail** de contato (opcional; vazio não aparece)
- [ ] Lista de **marcas e produtos da agropecuária** (rações de criação disponíveis, se vende para cavalos/bois etc.)
- [ ] Confirmar a **lista de produtos para aves e papagaios** (página `/aves-e-papagaios/` ainda sem foto própria)
- [ ] **Google Meu Negócio**: o Google mostra o bairro como "Sol Nascente/Pôr do Sol"; o site usa "Ceilândia Norte". Alinhar o endereço do perfil com o do site (NAP igual em todo lugar)
- [ ] **Depoimentos reais** de clientes. Não inventamos avaliações: isso é proibido pelo Google e pode derrubar o perfil
- [ ] Logo em alta resolução (PNG/SVG). A atual foi extraída de uma imagem pequena

## SEO: o que já está pronto
- Title e description únicos por página, com palavra-chave + Ceilândia
- Schema JSON-LD: PetStore/LocalBusiness (endereço, coordenadas, horário, área atendida, catálogo de serviços), Service, FAQPage, BreadcrumbList, Blog e BlogPosting
- Sitemap automático, robots.txt liberando robôs de IA, llms.txt e llms-full.txt, RSS do blog
- Open Graph com imagem própria (prévia bonita no WhatsApp)
- Imagens WebP responsivas com nomes e alt descritivos; mapa só carrega quando o visitante chega perto
- Lighthouse celular: Performance 97 a 99, Acessibilidade 100, Boas práticas 100, SEO 100

## SEO: o que fazer fora do site (pesa mais que o site)
O Google dá cerca de **52% do peso local ao Perfil da Empresa no Google (Google Meu Negócio) e às avaliações**. O site é uns 15%.
1. Revisar o Perfil da Empresa: categoria principal "Pet shop", secundárias "Loja de produtos agropecuários", "Tosador de animais"; horário; fotos novas toda semana; link para o site.
2. Pedir avaliações a todo cliente satisfeito (o botão "Avaliar no Google" do site ajuda) e responder todas.
3. Manter nome, endereço e telefone **exatamente iguais** no Google, Instagram, Facebook e site.
4. Publicar 2 artigos por mês no blog.
- [ ] Fotos da prateleira de pesca (a página /pesca/ está sem foto) e confirmar se vende vara, molinete e carretilha
