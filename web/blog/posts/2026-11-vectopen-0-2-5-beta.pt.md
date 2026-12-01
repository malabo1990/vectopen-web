---
title: "Vectopen 0.2.5-beta: SVGs de 500.000 formas em segundos, padrões, efeitos de forma ao vivo, impressão e uma interface mais limpa"
date: 2026-11-30
summary: "61 mudanças desde a 0.2.4: um SVG de 500.000 formas abre em 5,6 s em vez de 71 s, com um décimo da memória; padrões não destrutivos; 17 efeitos de forma ao vivo; impressão com pré-visualização real; faca, tesoura e borracha vetorial; esquemas de atalhos do Affinity, Illustrator e Inkscape; uma nova janela de Configurações; e o app não gasta mais processador em repouso."
tags: [release, performance, patterns, effects, print, interface]
draft: false
---

A [0.2.4-beta](./post.html?p=2026-11-vectopen-0-2-4-beta) saiu em 23 de
novembro. Uma semana e **61 mudanças** depois, chega a **0.2.5-beta**. Ela se
concentra em três coisas: **documentos muito grandes**, **trabalho de
produção** (padrões, efeitos ao vivo, impressão) e uma interface com a mesma
aparência e o mesmo comportamento nos três modos.

**[Baixar a 0.2.5-beta &rarr;](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**
&nbsp;Windows (instalador .exe ou .zip) · macOS universal (.dmg / .zip) · Linux (.deb, .rpm, .tar.gz) · Android (.apk, prévia)

Se você já tem a 0.2.4, o aviso de nova versão aparece na janela do logotipo
e a instala com um clique. As capturas usam a interface em inglês.

## 0.2.4 e 0.2.5 lado a lado

| | 0.2.4-beta | 0.2.5-beta |
|---|---|---|
| Abrir um SVG de 500.000 formas | 71 s · 20,7 GB de RAM | **5,6 s · 2,1 GB** |
| Processador sem tocar em nada | ≈40 % de um núcleo (≈70 % com 500.000 formas) | **≈0 %** (só redesenha quando algo muda) |
| Memória por forma simples em documentos enormes | ≈13 KB | **≈130 bytes** |
| Memória por retângulo | 19,5 KB | **12,8 KB** |
| Criar 12.000 formas seguidas | 9,1 s | **1 s** |
| Travamento logo após criar 3.000 formas | 19 s | **0,1 s** |
| Arrastar uma seleção de 20.000 formas | 126 ms por quadro | **74 ms** |
| Soltá-la | 1,3 s | **0,8 s** |
| Deslocar uma página de 20.000 formas, afastada | 27 ms por quadro | **0,5 ms** |
| Padrões | — | **30 prontos**, e os seus a partir de uma seleção ou imagem |
| Efeitos de forma ao vivo | — | **17** (arco, onda, torcer, repetição radial, deslocar…) |
| Impressão | — | **Impressora ou PDF**, mosaico, marcas de corte, sangria |
| Corte de traçados | — | **Faca, tesoura, borracha vetorial** |
| Esquemas de atalhos | Vectopen | **Vectopen, Affinity Designer, Illustrator, Inkscape** |
| Janela de configurações | 5 abas pequenas | **8 categorias com busca** |
| Avisos do depurador | 48 | **0** |
| Testes unitários automáticos | 860+ | **1.047** (e centenas de verificações de ponta a ponta) |

E diante de outros editores, abrindo o mesmo SVG de 500.000 formas no mesmo
PC:

| | Pronto para trabalhar | Memória |
|---|---|---|
| **Vectopen 0.2.5** | **5,6 s** | **2,1 GB** |
| VectorCraft | ≈7,8 s | 2,9 GB |
| Vectopen 0.2.4 | 71 s | 20,7 GB |
| Inkscape | não terminou em 40 min | — |

## 1. Documentos enormes, finalmente rápidos

SVGs grandes agora são lidos por código nativo em todos os núcleos do
processador. Formas simples em sequência (retângulos, elipses, estrelas,
polígonos e traçados de uma cor sem efeitos) não são mais um objeto cada:
ficam em **blocos de 512 desenhados como uma única malha**. Ao clicar em uma,
ela volta a ser uma forma normal no mesmo lugar do empilhamento e é editada
como sempre. O arquivo `.vtp` não muda: versões anteriores continuam
abrindo-o.

- 500.000 formas: cerca de **360 fps** com tudo à vista e **800 fps** a 100 %;
  clicar em uma forma leva ≈35 ms.
- Afastada, uma página com milhares de formas fica em cache como textura
  (27 ms → 0,5 ms por quadro ao deslocar). Em documentos de 8 páginas ou mais,
  as páginas distantes dormem.
- O Vectopen **não redesenha mais em repouso**: a ventoinha do notebook fica
  em silêncio.

![50.000 formas em uma página, na interface Pro](../media/shots/025_50000_figuras.webp)

## 2. Padrões não destrutivos

Novo painel **Padrões**, ao lado de Efeitos (no Smart e no Modern, o botão
**Padrões** da barra superior; no Pro, uma aba e um botão da barra). Um
padrão é um **recurso do documento**: vários objetos podem compartilhá-lo, e
editá-lo (cor, fundo, tamanho, espessura, variação) muda todos. Escala,
rotação, deslocamento e opacidade são de cada objeto. Remover o padrão
devolve o preenchimento anterior.

- Biblioteca pronta: **Geométricos** (listras, pontos, grade, xadrez,
  ziguezague, hexágonos, ondas, hachura cruzada…), **Decorativos** (estrelas,
  corações, flores, folhas, escamas, confete), **Texturas** (ruído, grão,
  papel, tecido) e **Materiais** (tijolo, madeira, pedra, azulejos).
- **Da seleção** transforma seus objetos em um padrão vetorial; **Da imagem**
  cria um a partir de um bitmap.
- Funciona em retângulos, elipses, estrelas, polígonos, traçados com furos,
  grupos e resultados booleanos. Exporta como `<pattern>` real em SVG e como
  mosaico em PDF.
- 2.000 formas com padrão são desenhadas em cerca de 2 ms por quadro.

![Seis formas, seis padrões e o painel Padrões](../media/shots/025_patrones.webp)

## 3. Efeitos de forma ao vivo

O painel **Efeitos** tem um novo grupo **Forma**, como os efeitos de caminho
do Inkscape ou o painel Aparência do Illustrator: **Deslocar traçado,
Arredondar cantos, Espelho, Repetição radial e em grade, Transformar,
Aspereza, Ziguezague, Franzir e inflar, Torcer, Arco, Onda** e mais. Não são
destrutivos: edite-os, desligue-os, salve-os ou **Expanda**-os em traçados
reais.

Funcionam em formas, **traços de pincel** (o traço mantém estilo e pressão),
**texto** (as letras se curvam e mantêm furos e cores) e **grupos** (um único
arco para o grupo todo). Seleção, clique e exportação seguem a forma
resultante.

![Arco em um título, repetição radial de uma pétala, onda e torcer](../media/shots/025_efectos_forma.webp)

## 4. Impressão

**Imprimir (Ctrl+P)** envia suas páginas para qualquer impressora do sistema
(CUPS no Linux e no macOS, impressão do Windows) ou as salva como PDF: cópias,
intervalo de páginas, papel, ajustar / 100 % / **mosaico** para cartazes,
frente e verso, **marcas de corte** e sangria. A pré-visualização à direita
mostra **a folha real** como será impressa.

![O diálogo Imprimir com a pré-visualização real da folha](../media/shots/025_imprimir.webp)

## 5. Edição de traçados e desenho

- **Faca** (arraste uma linha), **Tesoura** (clique em um contorno) e
  **Borracha vetorial** (arraste; `[` e `]` mudam o tamanho).
- **Ações de nós**: excluir mantendo a forma, **Unir**, **Unir com linha**,
  **Dividir**, Simplificar e Fechar / abrir, em um painel que explica cada
  ação.
- Menos nós ao converter em curvas, ao vetorizar (−50 % a −77 %) e com o
  pincel, sem deformar a forma.
- **Pincel para preenchimento vetorial**: marque *Ao terminar, converter em
  preenchimento (SVG)* e cada traço vira uma forma preenchida editável ao
  soltar a caneta, em um único passo de desfazer. Um botão converte os traços
  já desenhados.

![O painel Pincel com a nova opção de preenchimento vetorial](../media/shots/025_pincel_relleno.webp)

## 6. Uma interface mais limpa e coerente

As **Configurações** foram refeitas como no Blender e no Godot: categorias
com ícones à esquerda (Interface e janela, Tema e cores, Desenho padrão,
Réguas e guias, Ajuste, Edição e arquivos, Painéis, Integrações de IA), um
**campo de busca** e uma janela compacta que você pode **arrastar** para
qualquer lugar.

![A nova janela de Configurações](../media/shots/025_configuracion.webp)

![Buscar “guide” deixa só as categorias que o contêm](../media/shots/025_configuracion_buscar.webp)

**Esquemas de atalhos**: o painel Teclado agora oferece os layouts do
**Vectopen, Affinity Designer, Adobe Illustrator e Inkscape**, para que suas
mãos já saibam onde está cada coisa.

![Teclado e mouse com o esquema do Adobe Illustrator](../media/shots/025_atajos.webp)

Todos os **painéis de ferramentas** agora compartilham o estilo plano e
discreto do painel Camadas: mesmos títulos de seção, mesmos interruptores,
caixas de seleção e listas suspensas, sem botões azuis berrantes.

![Painéis de ferramentas: Formas, Texto, Bézier, Iluminação, Mesclagem e Tabela](../media/shots/025_paneles.webp)

Mais detalhes:

- O seletor de cor do Smart tem amostras de **Preenchimento / Traço** (e ⇄
  para trocá-las), como o Pro.
- **Pro**: logotipo e nome à esquerda (como no Modern), um botão **Exportar**
  com texto, um botão Padrões, botões um pouco maiores, e clicar na aba ativa
  **recolhe o grupo**, como no Affinity.
- **Inserir tabela** fica no painel Texto; as tabelas novas são mais sóbrias e
  o painel Tabela não cobre mais a tabela.
- O diálogo *Salvar as alterações?* está mais limpo: **Salvar** em verde,
  **Não salvar** em vermelho, Cancelar neutro.

![Amostras de Preenchimento e Traço no seletor de cor do Smart](../media/shots/025_relleno_trazo.webp)

![A interface Pro](../media/shots/025_pro.webp)

## Também nesta versão

- **Iluminação 2D**: uma luz pode ficar na própria página; novas luzes de
  **linha / área** e **gobos** (janela, persiana, folhas, pontos ou uma imagem
  sua); chanfro e relevo 3D iluminados pela cena; luzes e sombras exportadas
  em SVG e PDF.
- **Diagramação**: ajustes de Auto Layout por item com alças na tela, mala
  direta com fotos, índice de páginas que se atualiza sozinho, páginas-mestre
  pares / ímpares e páginas espelhadas.
- **Recolorir arte**, **fatias de exportação** e um **cursor** moderno e
  acessível.
- Correções: arrastos que às vezes pulavam o histórico de desfazer, espelhar e
  depois arrastar, Shift + clique em nós, Esc para desmarcar, leitura de
  arquivos mais segura e mais.

## Procuramos desenvolvedores iOS e macOS, e doações

O Vectopen é feito por **uma única pessoa**, sem empresa por trás, sem
contas, sem telemetria e sem edição paga. Duas plataformas precisam de pessoas
com o equipamento certo:

- **Desenvolvedor macOS**: a versão universal (Intel e Apple Silicon) é
  compilada no Linux e **ainda não foi confirmada em um Mac real**. Procuro
  alguém com um Mac que a teste a fundo, ajude com a **assinatura e a
  notarização** para que o macOS pare de avisar, e leve o vetorizador com IA
  aos **Macs Intel** (experiência com ONNX Runtime é um diferencial).
- **Desenvolvedor iOS / iPadOS**: alguém com um Mac e **Xcode** que possa
  **exportar o Vectopen para iPad e iPhone**, assiná-lo e testá-lo em
  aparelhos reais. O Godot já suporta iOS; faltam mãos para compilar, testar e
  adaptar a interface ao toque e ao Apple Pencil.

Se puder ajudar, escreva para mim no [Telegram](https://t.me/vectopen) ou no
[Reddit](https://www.reddit.com/r/Vectopen_editor/), ou abra uma issue no
[GitHub](https://github.com/malabo1990/-Vectopen/issues).

As **doações** me permitem dedicar mais horas ao Vectopen e chegar antes a
tudo isso (iPad, versões assinadas, CMYK, a versão web…).

**[Apoiar no GitHub Sponsors &rarr;](https://github.com/sponsors/malabo1990)**
&nbsp;(mensal ou uma vez)

Se não puder doar, dar uma estrela ao
[repositório](https://github.com/malabo1990/-Vectopen), experimentar a beta e
contar o que falha também ajuda muito.

## Problemas conhecidos

- **Windows**: a aba **Vetorizar** precisa do *Visual C++ Redistributable* da
  Microsoft e do DirectML; se não abrir, instale o redistribuível do Visual
  C++.
- Ainda não há cor **CMYK** para impressão profissional (PDF, EPS e impressão
  usam RGB).
- As versões ainda não são assinadas: no Windows, *Mais informações →
  Executar assim mesmo*; no macOS, clique com o botão direito no app →
  *Abrir* na primeira vez.

As notas completas estão no
**[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
Encontrou um erro? Conte no [Telegram](https://t.me/vectopen),
[Reddit](https://www.reddit.com/r/Vectopen_editor/) ou
[GitHub](https://github.com/malabo1990/-Vectopen/issues).
