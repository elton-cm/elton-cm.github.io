# DESIGN.md — Portfólio de Elton C. Muthombene

Especificação extraída do design do Canva, para construir o website.

- **Fonte de dados:** `design/Portfolio.pdf` (exportação "PDF Standard" do Canva). Extraído com código (PyMuPDF 1.28.2 e fontTools): fontes, cores, textos, imagens, posições e recortes.
- **Referência visual:** `design/Elton - Portfolio.png` (1366 × 3072 px). O PDF renderizado a 1366 px coincide com esta PNG (diferença média de 2 a 3 níveis em 255).
- **Variáveis CSS:** `css/tokens.css`. Todo o código do site usa estas variáveis.
- **Unidades:** as medidas estão em px do design (largura 1366 px). Em CSS: 1rem = 16px.
- **Coordenadas:** `x` e `y` contam a partir do canto superior esquerdo **de cada secção**. "Linha de base" é a linha onde assentam as letras.

> ✅ **Aprovado e construído.** Fontes alternativas escolhidas (§3.2), ligações recebidas (§9), CV em `assets/docs/`. Verificação em §11.

---

## 0. Pendentes (preciso da tua resposta)

1. **Destino dos 3 botões com seta** em Trabalhos ("Fotográfico & Videomaker", "Técnico de Comunicação", "Promotor de Vendas"): para já têm marcadores entre parênteses rectos (§9).
2. **Foto de perfil:** uso a de maior resolução disponível, a do PDF (753 × 753 px; a parte visível tem 500 × 753 px para 403,7 × 608 px no design, 1,24×), em WebP **sem perdas**: os píxeis são exactamente os da origem. A `assets/img/foto-elton.png` que juntaste tem menos resolução (403 × 609), por isso não a uso. Fica nítida em ecrãs normais, mas ligeiramente desfocada em ecrãs de alta densidade (portáteis "retina", telemóveis). Se um dia tiveres a foto original em tamanho maior (de preferência ≥ 1300 px de lado, com fundo transparente), troco-a.
3. ~~Possíveis gralhas~~: corrigidas a teu pedido (§8).

---

## 1. Tela do Canva

| Medida | Valor |
|---|---|
| Largura do design | **1366 px** (PDF: 1024,5 pt; 1 pt = 1,3333 px) |
| Altura total | 3072 px = **4 secções de 1366 × 768 px** empilhadas (no PDF são 4 páginas do Canva coladas) |
| Secção 1 — Cabeçalho + Hero | y 0 a 768 |
| Secção 2 — Sobre mim | y 768 a 1536 |
| Secção 3 — Trabalhos | y 1536 a 2304 |
| Secção 4 — Contacto + Rodapé | y 2304 a 3072 |
| Distância entre secções | 0 (as secções encostam umas às outras) |

---

## 2. Cores

Cores de textos e formas, em HEX, ordenadas por frequência de uso. Variáveis em `css/tokens.css`.

| Cor | HEX | Usos | Variáveis | Onde se usa |
|---|---|---|---|---|
| Preto | `#000000` | 34 | `--cor-texto-principal`, `--cor-fundo-cabecalho`, `--cor-botao-escuro`, `--cor-icone` | Quase todos os textos, barra do cabeçalho, 3 botões pretos dos Trabalhos, ícones "mercado" e "pessoas" |
| Branco | `#FFFFFF` | 15 | `--cor-texto-claro`, `--cor-fundo-sobre`, `--cor-seta` | Menu, texto dos botões pretos, fundo de Sobre mim, círculos das setas, faixa branca no fim dos Trabalhos |
| Laranja botão | `#FDB254` | 3 | `--cor-botao`, `--cor-efeito-laranja` | Botões "Cv - Pdf" e "ligue-me"; camada laranja do efeito em "MARKETING" |
| Laranja hero | `#FFBD59` | 1 (fundo) | `--cor-fundo-hero` | Fundo do hero |
| Cinzento | `#D9D9D9` | 1 (fundo) | `--cor-fundo-contacto` | Fundo do Contacto e do rodapé |
| Ciano | `#00FFFF` | 1 | `--cor-efeito-ciano` | Camada ciano do efeito em "MARKETING" (quase invisível; ver §7) |

Cores que só existem **dentro de ícones** (ficam nos ficheiros dos ícones, não são variáveis): azul LinkedIn do cabeçalho `#0A66C2`, azul LinkedIn do contacto `#2197BD` e o gradiente do Instagram do contacto (roxo `#6620F4` → rosa `#E933B2` → laranja `#EC7336` → amarelo `#F6CE46`, desenhado com 2374 pequenas formas).

O texto secundário também é preto: o design não usa cinzentos de texto nem linhas.

---

## 3. Tipos de letra

### 3.1 Famílias encontradas no PDF

| Nome no PDF | Família | Google Fonts | Pesos | Onde |
|---|---|---|---|---|
| `Alice-Regular` | Alice | ✅ existe | 400 | Subtítulos do hero |
| `Caudex-Bold` | Caudex | ✅ existe | 700 | Menu |
| `BricolageGrotesque-Bold` | Bricolage Grotesque | ✅ existe | 700, tamanho óptico 14 | "Sobre mim", "Tem uma oportunidade?" |
| `Alike-Regular` | Alike | ✅ existe | 400 | Parágrafo e e-mail do Contacto |
| `CAGenerated` | **Alike em negrito sintetizado** | ✅ (Alike) | 400 + negrito gerado pelo Canva | Textos dos Trabalhos (botões, Competências, Ferramentas) |
| `Inter18pt-Bold` | Inter | ✅ existe | 700, tamanho óptico 18 | Rodapé |
| `BrasikaDisplay` | Brasika Display | ❌ **não existe** | 400 | MARKETING, RELAÇÕES PÚBLICAS, TRABALHOS |
| `ALITIDE` | ALITIDE (Alit Suarnegara, 2015) | ❌ **não existe** | 400 | "Cv - Pdf", "ligue-me", "Comunicar para …" |
| `CanvaSans-Regular` | Canva Sans (exclusiva do Canva) | ❌ **não existe** | 400 | "Olá, sou Elton C. Muthombene." e parágrafo de Sobre mim |

Notas:
- **`CAGenerated`**: por dentro do ficheiro diz "Alike … Bold". A Alike só tem peso normal, por isso o Canva gerou um negrito artificial: comparando os contornos das letras, é a Alike com o contorno alargado exactamente 0,025em de cada lado, com as mesmas larguras de letra. O negrito sintetizado do navegador é mais fino (≈ 0,016 a 0,019em de cada lado), por isso no site uso a Alike normal com um traço de 0,05em centrado no contorno (`-webkit-text-stroke: var(--contorno-negrito-alike)`), que dá a mesma forma que o Canva.
- **Bricolage Grotesque**: o Canva usa a instância de tamanho óptico 14. O navegador escolheria automaticamente um tamanho óptico mais estreito (letras 6 a 10 % mais estreitas), por isso fixo `"opsz" 14`.
- **Espaçamento entre letras**: 0 em todos os textos (as pequenas diferenças medidas são o kerning normal da fonte). A única excepção é a calibração da Germania One (§3.2).
- **Fontes pagas ou exclusivas do Canva**: não posso usar os ficheiros embutidos no PDF no site, porque a licença do Canva não o permite.

### 3.2 Alternativas para as 3 fontes em falta (aprovadas: as recomendadas)

**Escolhidas:** Playfair Display 800 (em vez de Brasika Display), Germania One (em vez de ALITIDE) e Albert Sans 400 (em vez de Canva Sans).

**Calibração da Germania One:** é mais larga do que a ALITIDE nalguns textos (e "para Pessoas" saía da pílula). Para cada texto ocupar a mesma largura que no design, há um pequeno espaçamento negativo entre letras (`tokens.css`): "Comunicar" −0,015em, "para o Mercado" −0,033em, "para Pessoas" −0,042em, "Cv - Pdf" −0,021em ("ligue-me" já tem a mesma largura). Nos botões de Sobre mim, `--ajuste-linha-base-botao` sobe o texto 1,1 px para assentar na mesma linha de base da ALITIDE.

A comparação está em [`design/extraccao/fontes-alternativas.png`](design/extraccao/fontes-alternativas.png): o texto original e cada alternativa no mesmo tamanho. A "semelhança" mede a sobreposição das formas das letras (1 = iguais). A "largura" mede quanto o texto fica mais largo ou mais estreito, o que pode mudar as quebras de linha.

| Fonte em falta | Recomendada | Outras opções |
|---|---|---|
| Brasika Display | **Playfair Display ExtraBold (800)**: semelhança 0,68, largura −12 % | Fraunces Black (0,62, −14 %), DM Serif Display (0,64, −23 %), Abril Fatface (0,59, −15 %) |
| ALITIDE | **Germania One**: semelhança 0,57, largura +3 % | Sancreek e Rye imitam melhor as maiúsculas ornamentadas ("C", "P"), mas são muito mais largas (+27 % e +43 %); Smokum (−9 %) |
| Canva Sans | **Albert Sans (400)**: semelhança 0,43, largura −4 % | Figtree (0,42, −8 %), Inter (0,40, −6 %), Public Sans (0,34, −5 %) |

Alternativa às fontes do Google: se tiveres uma licença web da Brasika Display ou da ALITIDE (são fontes comerciais), envia-me os ficheiros `.woff2` e uso-as directamente. A Canva Sans só existe dentro do Canva.

### 3.3 Escala de texto

| Nível | Texto | Fonte | Tamanho | Entrelinha | Cor | Alinhamento |
|---|---|---|---|---|---|---|
| Display grande | TRABALHOS | Brasika Display | 69,33 px (4,3333rem) | — | preto | centrado, mas as letras ficam 10,6 px à esquerda do centro por causa do espaço no fim (no site o espaço foi tirado e as letras centram-se no mesmo ponto; §8) |
| Título de secção | Sobre mim | Bricolage Grotesque 700 | 69,33 px (4,3333rem) | — | preto | centrado, 17 px à esquerda do centro |
| Título de secção | Tem uma oportunidade? | Bricolage Grotesque 700 | 58,67 px (3,6667rem) | — | preto | centrado, 3 px à esquerda do centro |
| Display hero | MARKETING | Brasika Display | 50,67 px (3,1667rem) | — | preto + efeito (§7) | esquerda |
| Display hero | RELAÇÕES PÚBLICAS | Brasika Display | 41,33 px (2,5833rem) | — | preto | esquerda |
| Destaque | Olá, sou Elton C. Muthombene. | Canva Sans | 42,67 px (2,6667rem) | — | preto | centrado |
| Subtítulo | Competências / Ferramentas | Alike negrito | 42,67 px (2,6667rem) | — | preto | esquerda |
| Botão | Cv - Pdf / ligue-me | ALITIDE | 41,33 px (2,5833rem) | — | preto | centrado no botão ("ligue-me" está 8 px à direita do centro) |
| Parágrafo | texto de Sobre mim | Canva Sans | 29,33 px (1,8333rem) | 41 px (1,398) | preto | centrado |
| Contacto | e-mail | Alike | 29,33 px (1,8333rem) | — | preto | esquerda (ao lado do ícone) |
| Parágrafo | texto de Contacto | Alike | 26,67 px (1,6667rem) | 37 px (1,388) | preto | centrado (centro em x = 687,7) |
| Menu | Sobre / Trabalho / Contacto | Caudex 700 | 25,33 px (1,5833rem) | — | branco | — |
| Botão | textos dos botões pretos | Alike negrito | 25,33 px (1,5833rem) | — | branco | esquerda |
| Subtítulo hero | Estratégia… / Transformo… | Alice | 22,67 px (1,4167rem) | 31 px (1,368) | preto | esquerda |
| Texto em caixa | Comunicação interpessoal… / Canva, Adobe… | Alike negrito | 20 px (1,25rem) | 28 px (1,4) | preto | esquerda |
| Pílula | Comunicar para … | ALITIDE | 20 px (1,25rem) | — | preto | — |
| Rodapé | © 2026… / Maputo… | Inter 700 (opsz 18) | 13,33 px (0,8333rem) | — | preto | — |

---

## 4. Medidas gerais, margens e raios

| Medida | Valor | Variável |
|---|---|---|
| Largura do design | 1366 px | `--largura-design` |
| Altura de cada secção | 768 px | `--altura-seccao` |
| Altura da barra do cabeçalho | 76 px | `--altura-cabecalho` |
| Margem esquerda dos textos do hero | 36,6 px | — |
| Margem esquerda das Competências | 50,5 px | — |
| Faixa branca no fim dos Trabalhos | 22,4 px | `--faixa-branca-trabalhos` |
| Raio da barra do cabeçalho (cantos de baixo) | 7 px | `--raio-cabecalho` |
| Raio do logótipo | 22,4 px | `--raio-logo` |
| Raio do LinkedIn do cabeçalho | 7 px | `--raio-linkedin` |
| Raio da pílula "Comunicar para Pessoas" | 27 px (pílula completa) | `--raio-pilula-hero` |
| Raio do botão "Cv - Pdf" | 32,8 px (pílula completa) | `--raio-botao-cv` |
| Raio do botão "ligue-me" | 36 px | `--raio-botao-ligue` |
| Raio dos botões pretos dos Trabalhos | 47,1 px (pílula completa) | `--raio-botao-trabalho` |
| Raio da caixa das Competências | 28 px | `--raio-caixa-competencias` |
| Raio da caixa das Ferramentas | 0 (cantos rectos) | — |
| Raio do ícone Gmail | 18,7 px | `--raio-gmail` |

O design tem alguns desalinhamentos. **Mantenho-os tal como estão**, porque o design é a referência:
- o espaço entre "Sobre" e "Trabalho" no menu é de 53 px e entre "Trabalho" e "Contacto" é de 30 px;
- "Sobre mim" está 17 px à esquerda do centro;
- o botão "ligue-me" é maior e está 19 px mais acima do que o "Cv - Pdf";
- o 2.º botão preto dos Trabalhos é ligeiramente mais pequeno (395,9 × 90,7 px) do que os outros dois (411 × 94,2 px);
- cada botão preto tem um recuo diferente do texto (17,7 px, 26,8 px e 68,3 px).

---

## 5. Secções pela ordem do design

### 5.1 Cabeçalho + Hero (secção 1; y 0–768)

Ordem das camadas: fundo, barra, imagens, ícones e por fim os textos (os textos ficam por cima de tudo).

| Elemento | Posição e tamanho (px) | Detalhes |
|---|---|---|
| Fundo | 0, 0 · 1366 × 768 | `#FFBD59` |
| Barra do cabeçalho | 0, 0 · 1366 × 76 | `#000000`; cantos de baixo com raio 7 px. Na borda direita a barra tem um **entalhe em V** (vértice em x = 1362,7, y = 34,1) que deixa ver um triângulo minúsculo do fundo laranja, de 3,3 px, entre y = 32,3 e y = 35,9 |
| Logótipo ECM | 33, 14,2 · 73 × 45 | `logo-ecm.png`, cantos recortados com raio 22,4 px. Ligação para o topo |
| Menu "Sobre" | x 778,9 · linha de base 50,6 | Caudex 700, 25,33 px, branco |
| Menu "Trabalho" | x 896,1 · linha de base 50,9 | idem |
| Menu "Contacto" | x 1028,7 · linha de base 50,9 | idem |
| Ícone Instagram | 1186,2, 23,2 · 36 × 36 | `icone-instagram.png` |
| Ícone WhatsApp | 1242,7, 22,7 · 36 × 36 | `icone-whatsapp.png` |
| Ícone LinkedIn | 1299,6, 23,7 · 42 × 35,9 | `icone-linkedin.svg` (inclui o ® pequeno) |
| Título esquerdo | x 36,6 · linha de base 345,5 · largura 360,8 | **MARKETING**, Brasika Display 50,67 px, com efeito (§7) |
| Subtítulo esquerdo | x 36,6 · linhas de base 390,8 e 421,8 | Alice 22,67 px. Texto, com a quebra de linha original:<br>`Estratégia, posicionamento e comunicação`<br>`que aproxima marcas que crescem.` |
| Título direito | x 841,1 · linha de base 337,4 · largura 503,7 | **RELAÇÕES PÚBLICAS**, Brasika Display 41,33 px |
| Subtítulo direito | x 847,0 · linhas de base 390,8 e 421,8 | Alice 22,67 px:<br>`Transformo comunicação em`<br>`relacionamentos e relacionamentos em confiança.` |
| Foto | área visível 481,2 a 884,2 × 159,8 a 767,8 (403 × 608) | `foto-perfil.png` (imagem de 608 × 608 em 327,5, 159,8, cortada dos lados). A base da foto encosta ao fim da secção |
| Pílula esquerda | 17,7, 703,4 · 238 × 54 | `interruptor.png` a 238 × 62 em y 699,6, cortada 3,8 px em cima e 4,2 px em baixo (cantos rectos) |
| Texto da pílula esquerda | x 26,5 · linha de base 736,5 | ALITIDE 20 px: `Comunicar` (sobre o botão claro) e `para o Mercado` (à direita) |
| Ícone "mercado" | 268,5, 718,5 · 46,8 × 32 | `icone-mercado.svg` |
| Ícone "pessoas" | 1072,2, 717,3 · 41,9 × 31,1 | `icone-pessoas.svg` |
| Pílula direita | 1127,8, 705,8 · 215,8 × 54,2 | `interruptor.png` a 230 × 60 em 1127,8, 703, recortada em pílula de raio 27 px (a ponta direita da imagem fica cortada) |
| Texto da pílula direita | x 1148,2 · linha de base 738,9 | ALITIDE 20 px: `Comunicar` e `para  Pessoas` (espaço duplo; no site um só, §8) |

### 5.2 Sobre mim (secção 2; y 768–1536)

| Elemento | Posição e tamanho (px) | Detalhes |
|---|---|---|
| Fundo | 1366 × 768 | `#FFFFFF` |
| Título | x 483,6 · linha de base 96,3 · largura 364,9 | **Sobre mim**, Bricolage Grotesque 700, 69,33 px |
| Destaque | centrado · linha de base 222,0 · largura 634 | `Olá, sou Elton C. Muthombene.`, Canva Sans 42,67 px |
| Parágrafo | centrado · linhas de base 326, 367 e 408 | Canva Sans 29,33 px. Linha mais larga: 1179 px (de x 93,3 a 1272,6). Texto, com as quebras originais:<br>`Actuo nas áreas de Marketing, Relações Públicas e Produção Criativa, ajudando`<br>`marcas a comunicar, conectar-se com pessoas e transformar ideias em experiências`<br>`através da estratégia, do design, da fotografia e do vídeo.` |
| Botão "Cv - Pdf" | 260,3, 527,8 · 221,4 × 65,6 | fundo `#FDB254`, pílula; texto ALITIDE 41,33 px centrado, linha de base 573,1 |
| Botão "ligue-me" | 891,9, 508,4 · 213,8 × 74,8 | fundo `#FDB254`, raio 36 px; texto ALITIDE 41,33 px em x 940,2, linha de base 558,3 |

### 5.3 Trabalhos (secção 3; y 1536–2304)

Ordem das camadas: fundo branco, textura, botões pretos e setas, **faixa vermelha**, caixas dos textos e por fim os textos.

| Elemento | Posição e tamanho (px) | Detalhes |
|---|---|---|
| Textura de fundo | cobre 0 a 1366 × 0 a 745,6 | `fundo-trabalhos.jpg` a 1431 × 1431 px, deslocada para −45,7, −684,8 (mostra a parte de baixo da imagem) |
| Faixa branca | y 745,6 a 768 (22,4 px) | branco: é o fundo da secção que aparece por baixo da textura |
| Título | x 420,4 · linha de base 102,3 | `TRABALHOS ` (com espaço no fim; no site sem o espaço, §8), Brasika Display 69,33 px |
| Botão 1 | 24,3, 366,5 · 411 × 94,2 | pílula preta; seta 68,7 × 68,7 em 353,9, 379,3; texto x 42,0, linha de base 422,1: `Fotografico & Videomaker` (no site `Fotográfico`, §8) |
| Botão 2 | 513,2, 366,5 · 395,9 × 90,7 | pílula preta; seta 66,1 × 66,1 em 830,7, 378,8; texto x 540,0, linha de base 419,4: `Técnico de Comunicação` |
| Botão 3 | 949,2, 366,5 · 411 × 94,2 | pílula preta; seta 68,7 × 68,7 em 1278,8, 379,3; texto x 1017,5, linha de base 422,1: `Promotor de Vendas` |
| Faixa vermelha | visível de x 1184 a 1366, y 4,3 a 763,3 | `faixa-vermelha.png` a 444 × 786 em 970,3, −22,5. Fica por cima do botão 3 (dá-lhe um tom avermelhado à direita) e desce até à faixa branca |
| Subtítulo esquerdo | x 50,5 · linha de base 570,3 | `Competências`, Alike negrito 42,67 px |
| Caixa esquerda | 24,3, 594,1 · 711,1 × 78,8, raio 28 | `moldura-texto.png` a 711 × 238 em 24,3, 512,5 (mostra só a faixa do meio) |
| Texto esquerdo | x 50,5 · linhas de base 625,2 e 653,2 | Alike negrito 20 px:<br>`Comunicação interpessoal, criatividade, pensamento estratégico, trabalho`<br>`em equipa, liderança, organização de eventos e produção de conteúdos.` |
| Subtítulo direito | x 839,9 · linha de base 570,3 | `Ferramentas`, Alike negrito 42,67 px |
| Caixa direita | 817,5, 585,6 · 506 × 97, cantos rectos | `moldura-texto.png` a 506 × 169 em 817,5, 553 |
| Texto direito | x 839,9 · linhas de base 612,1, 640,1 e 668,1 | Alike negrito 20 px:<br>`Canva, Adobe Photoshop, Illustrator, Premiere Pro,`<br>`CapCut, Microsoft Office, Google Workspace e`<br>`plataformas de gestão de redes sociais.` |

### 5.4 Contacto + Rodapé (secção 4; y 2304–3072)

| Elemento | Posição e tamanho (px) | Detalhes |
|---|---|---|
| Fundo | 1366 × 768 | `#D9D9D9` |
| Título | x 338,8 · linha de base 99,5 · largura 682,3 | **Tem uma oportunidade?**, Bricolage Grotesque 700, 58,67 px |
| Parágrafo | centrado em x = 687,7 · linhas de base 262,2, 299,2 e 336,2 | Alike 26,67 px:<br>`Estou disponível para novos desafios e oportunidades profissionais. Se procura alguém criativo,`<br>`comunicativo e comprometido.`<br>` vamos conversar!`<br>(no site: `comprometido,` e `vamos conversar!`, §8) |
| Ícone Gmail | 453,1, 446 · 50 × 37 | `icone-gmail.png`, raio 18,7 |
| E-mail | x 531,9 · linha de base 475,1 | `eltoncristovao4@gmail.com`, Alike 29,33 px → `mailto:` |
| WhatsApp | 453,1, 558,9 · 68 × 68 | `icone-whatsapp-contacto.png` |
| Instagram | 645,3, 557,2 · 69 × 69 | `icone-instagram-contacto.png` |
| LinkedIn | 843,7, 557,3 · 69 × 69 | `icone-linkedin-contacto.svg` |
| Logótipo | 163,9, 646,5 · 73 × 45 | `logo-ecm.png`, raio 22,4; centrado por cima do copyright |
| Copyright | x 113,5 · linha de base 720,4 | `© 2026 Elton Muthombene`, Inter 700, 13,33 px |
| Localização | x 1135,7 · linha de base 727,7 | `Maputo, Mozambique` (no site `Moçambique`, §8), Inter 700, 13,33 px |

---

## 6. Imagens (em `assets/img/`)

| Ficheiro | Origem no PDF | Tamanho do ficheiro | Tamanho no design | Densidade | Onde entra |
|---|---|---|---|---|---|
| `logo-ecm.png` | imagem com transparência | 204 × 124 | 73 × 45 | 2,8× | cabeçalho e rodapé |
| `icone-instagram.png` | imagem | 90 × 90 | 36 × 36 | 2,5× | cabeçalho |
| `icone-whatsapp.png` | imagem | 99 × 99 | 36 × 36 | 2,75× | cabeçalho |
| `icone-linkedin.svg` | vectorial (convertido) | — | 42 × 35,9 | vector | cabeçalho |
| `foto-perfil.png` | imagem com transparência | 753 × 753 | 608 × 608 | **1,24× ⚠️** | hero |
| `interruptor.png` | imagem com transparência | 1675 × 432 | 238 × 62 e 230 × 60 | 7× | hero (2 pílulas) |
| `icone-mercado.svg` | vectorial (convertido) | — | 46,8 × 32 | vector | hero |
| `icone-pessoas.svg` | vectorial (convertido) | — | 41,9 × 31,1 | vector | hero |
| `fundo-trabalhos.jpg` | JPEG original | 2000 × 2000 (2,7 MB) | 1431 × 1431 | 1,4× | Trabalhos |
| `faixa-vermelha.png` | imagem com transparência | 648 × 1152 | 444 × 786 | 1,46× | Trabalhos |
| `seta-circulo.svg` | vectorial (convertido) | — | 68,7 e 66,1 | vector | 3 botões pretos |
| `moldura-texto.png` | imagem com transparência | 1104 × 368 | 711 × 238 e 506 × 169 | 1,55× e 2,2× | caixas de Competências e Ferramentas |
| `icone-gmail.png` | imagem | 138 × 103 | 50 × 37 | 2,8× | Contacto |
| `icone-whatsapp-contacto.png` | imagem | 148 × 148 | 68 × 68 | 2,2× | Contacto |
| `icone-instagram-contacto.png` | vectorial com 2374 formas, convertido em imagem | 277 × 277 | 69 × 69 | 4× | Contacto |
| `icone-linkedin-contacto.svg` | vectorial (convertido) | — | 69 × 69 | vector | Contacto |

- Nenhuma imagem saiu cortada. A **única com qualidade baixa é a foto** (ver §0, ponto 2).
- **No site** (`assets/img/`) as imagens estão em **WebP** com os mesmos nomes (`logo-ecm.webp`, `foto-perfil.webp`…), com `loading="lazy"` nas que ficam abaixo do primeiro ecrã, `width`/`height` e textos alternativos (`alt`; vazio nas decorativas). Os SVG ficam como estão. Recortes feitos para não carregar píxeis invisíveis: `foto-perfil.webp` (500 × 753, só a parte visível; WebP sem perdas, 234 KB), `faixa-vermelha.webp` (266 × 1113), `interruptor.webp` (714 × 184) e `logo-ecm.webp` (204 × 124). `fundo-trabalhos.webp` passou de 2,7 MB para 534 KB.
- Os originais extraídos do PDF estão em `design/extraccao/imagens/`.

---

## 7. Efeitos especiais encontrados no PDF

1. **"MARKETING" com efeito do Canva ("glitch")**: por baixo do texto preto há duas cópias, uma ciano `#00FFFF` deslocada (−0,2 px; −0,2 px) e outra laranja `#FDB254` deslocada (+0,3 px; +0,1 px). Quase não se vê, só um fio ciano em algumas bordas. Em CSS: `text-shadow: var(--efeito-marketing)`.
2. **Negrito gerado pelo Canva** nos textos dos Trabalhos (Alike sem versão negrito; reproduzido com um traço de 0,05em, ver §3.1).
3. **Entalhe em V** na ponta direita da barra do cabeçalho (§5.1).
4. **Faixa branca de 22,4 px** entre a textura dos Trabalhos e o Contacto (§5.3).
5. **Faixa vermelha** por cima do 3.º botão preto mas por baixo das caixas de texto e dos textos (§5.3).

---

## 8. Textos: gralhas corrigidas (a teu pedido)

O site usa os textos corrigidos; o design do Canva continua com os originais.

| No design | No site | Gralha |
|---|---|---|
| `Fotografico & Videomaker` | `Fotográfico & Videomaker` | faltava o acento |
| `Maputo, Mozambique` | `Maputo, Moçambique` | grafia inglesa |
| `… comprometido.` / ` vamos conversar!` | `… comprometido,` / `vamos conversar!` | a frase "Se procura alguém…" ficava incompleta com o ponto final; "vamos" começava com um espaço. A quebra de linha mantém-se |
| `para  Pessoas` (pílula do hero) | `para Pessoas` | espaço duplo |
| `TRABALHOS ` | `TRABALHOS` | espaço no fim. Era invisível, mas desviava o título ~8 px para a esquerda; agora as letras ficam centradas no mesmo ponto que no design |

Não alterado (não é gralha): o menu diz `Trabalho` e o título `TRABALHOS`. "Trabalho" funciona como nome de menu (como "Work" em inglês). Se preferires "Trabalhos", é só dizeres.

---

## 9. Ligações e comportamento

O PDF **não tem ligações**. O que não estiver no design fica como marcador entre parênteses rectos.

| Elemento | Destino |
|---|---|
| Logótipo (cabeçalho) | topo da página (`#topo`) |
| Menu Sobre / Trabalho / Contacto | âncoras `#sobre`, `#trabalhos`, `#contacto` |
| Ícone e texto do e-mail | `mailto:eltoncristovao4@gmail.com` |
| Instagram (cabeçalho e contacto) | `https://www.instagram.com/elton_muthombene` (abre num separador novo) |
| WhatsApp (cabeçalho e contacto) | `https://wa.me/258833716348` (abre num separador novo) |
| LinkedIn (cabeçalho e contacto) | `https://www.linkedin.com/in/elton-cristóvão-315334269` (abre num separador novo) |
| Botão "Cv - Pdf" | `assets/docs/cv-elton-muthombene.pdf` (abre num separador novo) |
| Botão "ligue-me" | `tel:+258874217116` |
| 3 botões com seta (Trabalhos) | **por decidir**: marcadores `[link do trabalho Fotográfico & Videomaker]`, `[link do trabalho Técnico de Comunicação]` e `[link do trabalho Promotor de Vendas]` |
| Pílulas "Comunicar para …" (hero) | decorativas, sem ligação (parecem interruptores, mas no design não fazem nada) |

Animações: nenhuma, só transições curtas nos botões (`--transicao-botao`, 150 ms).

---

## 10. Solução técnica

- **Pilha:** **HTML e CSS simples**, uma só página. O **Vite** serve só para desenvolvimento e compilação: `npm install` uma vez, depois `npm run dev` (abre em `http://localhost:5173`). `npm run build` cria a pasta `dist/` (com o CV copiado para `dist/assets/docs/`). Como o repositório se chama `elton-cm.github.io`, o GitHub Pages também pode publicar directamente a raiz, sem compilação. Uso `assets/` em vez de `/src/assets` precisamente porque o GitHub Pages serve a raiz.
- **Estrutura:** `index.html`, `css/tokens.css` (variáveis), `css/estilo.css`, `assets/img/`, `assets/docs/` (CV), `package.json` e `vite.config.js`.
- **Fontes:** Google Fonts, só com os pesos necessários (Bricolage Grotesque com `opsz` 14 e Inter com `opsz` 18).
- **Ecrã de 1366 px:** igual ao design. Cada secção é um "palco" de 85,375 × 48 `rem` e os elementos ficam em percentagens do palco, calculadas a partir das coordenadas do PDF. Os textos são colocados pela linha de base.
- **Entre 1024 e 1366 px:** o `rem` do palco encolhe com a largura (`--rem: min(1rem, 100cqw / 85.375)`), por isso a composição inteira encolhe proporcionalmente.
- **Ecrãs mais largos do que 1366 px:** os fundos, a textura e a faixa vermelha ocupam a largura toda e o conteúdo fica centrado com 1366 px.
- **Abaixo de 1024 px (tablet e telemóvel):** composição numa coluna (390 px):
  - as colunas passam a uma só (MARKETING por cima de RELAÇÕES PÚBLICAS e depois as pílulas; os botões de Sobre mim lado a lado; os botões dos Trabalhos uns por baixo dos outros; Competências por cima de Ferramentas);
  - os textos e as imagens encolhem com proporção;
  - as quebras de linha forçadas deixam de se aplicar, para o texto caber;
  - o cabeçalho fica com o logótipo e os ícones numa linha e o menu por baixo.
  - a foto fica no fim do hero, como base da secção.

---

## 11. Verificação (Playwright, Chromium)

Capturas finais, lado a lado com a PNG original: [`design/verificacao/`](design/verificacao/) (`computador-1-inicio.png` … `computador-4-contacto.png`, `telemovel-390.png`).

- **1366 px:** a página tem exactamente 1366 × 3072 px, como o design. Medindo a posição real no navegador, todos os textos assentam na linha de base do PDF (diferença ≤ 0,02 px); os alinhados à esquerda começam no mesmo x e os centrados ficam centrados no mesmo ponto. Imagens e ícones coincidem ao píxel com o PDF. A PNG do Canva está ela própria ~1 px mais abaixo do que o PDF nalguns textos (arredondamento da exportação); essa diferença de 1 px é a que resta na comparação com a PNG.
- **Diferenças que ficam**, todas por causa das fontes alternativas aprovadas: as formas das letras de MARKETING, RELAÇÕES PÚBLICAS e TRABALHOS (Playfair é 12 % mais estreita do que a Brasika), dos botões e pílulas (Germania One é mais carregada do que a ALITIDE) e de "Olá, sou Elton…" e do parágrafo de Sobre mim (Albert Sans em vez de Canva Sans).
- **Também testado** a 390, 768, 1024 e 1920 px: sem deslocamento horizontal nem elementos sobrepostos.
- **Contraste (WCAG AA):** todos os textos passam, entre 9,3:1 (preto sobre a textura laranja) e 21:1.
- **Teclado:** 17 paragens pela ordem lógica (saltar para o conteúdo, logótipo, menu, redes, botões, trabalhos, e-mail e redes do contacto), todas com contorno de foco visível de 3 px.
- **Imagens:** todas em WebP ou SVG, com `alt` (vazio nas decorativas), `width`/`height` e `loading="lazy"` abaixo do primeiro ecrã.
