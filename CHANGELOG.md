# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto usa [versionamento semântico](https://semver.org/lang/pt-BR/).

## [1.2.1] - 2026-12-30

### Corrigido
- **Abertura sem fim no celular:** logo depois de uma publicação, o navegador podia juntar arquivos da versão antiga com os da nova e ficar parado na tela de abertura. O site agora guarda os arquivos de cada versão em uma pasta própria, e as versões não se misturam mais.
- **Abertura sem saída:** quando um arquivo não chega, ou o navegador é antigo demais, o Eixo diz o motivo e oferece o botão de tentar de novo. Se a abertura demorar, o botão aparece na própria tela de abertura.
- **Página aberta em segundo plano:** a abertura parava enquanto a aba não estava à vista e desistia depois de dois minutos. Agora ela termina sozinha, e não espera mais de três segundos pelas fontes.
- **Simulação que sumia ao voltar para o navegador:** o celular tira a placa de vídeo das páginas que ficam em segundo plano. O laboratório agora redesenha a cena quando ela volta, sem recarregar a página.
- **Cena em branco em tela baixa:** com o celular deitado, trocar de simulação com os ajustes abertos deixava a cena vazia.
- **Simulação e exercícios que não carregam:** em vez de nada acontecer, o Eixo mostra o motivo e o botão de tentar de novo. Voltar no navegador também recupera a tela.
- **Figuras em celulares de 2022:** prismas, pirâmides e a curva do dragão não abriam no iOS 15 e em versões do Chrome anteriores à 110.

### Alterado
- **Publicação do site:** o fluxo do GitHub Pages monta o site com `scripts/montar-site.mjs`. O aplicativo de Windows continua com os mesmos arquivos.
- **Testes:** mais doze, para arquivo que falta, versões misturadas, abertura demorada ou em segundo plano, navegador antigo, perda da placa de vídeo, tela baixa e o site montado.

## [1.2.0] - 2026-12-30

### Adicionado
- **Versão para celular:** no navegador do celular, Laboratório, Estudar e Exercícios ficam em uma barra embaixo, ao alcance do polegar. Botões, campos e linhas do tempo têm tamanho para o dedo, e a tela respeita o recorte da câmera e a barra de gestos.
- **Laboratório no celular:** a lista de simulações e os ajustes abrem em um painel acima dos controles, com a cena à vista enquanto você mexe nos ajustes. A linha do tempo ocupa a largura toda.
- **Cena do tamanho certo:** no celular, em pé ou deitado, a câmera mede cada simulação para ela caber inteira acima dos controles, e se reajusta quando o aparelho gira.
- **Busca em tela cheia** no celular.
- **Testes de celular:** todos os módulos abertos em uma tela de 360 pixels, sem nada cortado e sem botão pequeno demais, e o enquadramento das cenas em pé e deitado.

### Alterado
- **Exercícios no celular:** os filtros começam recolhidos, com o resumo do que está escolhido, e o exercício já aparece na primeira tela.
- **Trocar de exercício** volta para o começo dele quando a página estava rolada.
- **Aula no celular:** o índice mostra só os tópicos do módulo. Os outros módulos ficam no botão de voltar, na busca e no fim da aula.
- **Tela cheia:** o botão só aparece onde o navegador permite.

### Corrigido
- **Esconder a interface** com os dois painéis do laboratório fechados fazia a cena sumir, junto com o botão de voltar.
- **Resultados da busca** eram cortados em telas com menos de 390 pixels.
- **Navegadores antigos**, sem suporte ao menu suspenso das paletas, abrem sem esse botão, em vez de deixar o menu aberto sobre a página.

## [1.1.2] - 2026-12-30

### Alterado
- **Menu de paletas:** mostra só as cores, sem os nomes. Quem usa leitor de tela ouve a descrição de cada uma.

### Corrigido
- **Integração contínua:** o teste de endereços externos aceita o identificador dos metadados de origem que vêm nos arquivos do logo. Ele não é acessado pela rede.

## [1.1.1] - 2026-12-30

### Alterado
- **Logo novo:** os dois eixos com setas, o ponto e as projeções, redesenhados em uma malha de 13 por 13, a mesma construção dos logos do Crivo, do Ocelo e do Rumo.
- **Tamanhos pequenos nítidos:** o ícone do Windows, o do navegador e o do cabeçalho seguem a grade de pixels da tela, sem borrar.
- **Capturas de tela, manual e documento do banco** atualizados com o logo novo.

### Removido
- Fontes DM Mono e Public Sans, que a interface não usa desde a 1.1.0.

## [1.1.0] - 2026-12-29

### Adicionado
- **Tema claro e escuro:** começa no tema do sistema, e o botão no alto troca na hora, inclusive as cores das figuras e das cenas em 3D.
- **Quatro paletas de cores:** Eixo, Bento, Sonda e Nexo, as mesmas do Crivo, do Grafo e do Rumo.
- **Progresso à vista:** a tela Estudar mostra quantos tópicos já foram e o botão para continuar de onde parou. Cada módulo mostra a sua barra, e o índice da aula marca os tópicos estudados.
- **Teste de contraste** nas oito combinações de tema e paleta.

### Alterado
- **Interface redesenhada** no estilo do Crivo, do Grafo e do Rumo, com fundo bege, destaque bordô, cartões e cantos arredondados.
- **Estudar:** as matérias e os módulos viraram cartões, com os tópicos de cada módulo à mostra.
- **Laboratório:** a lista de simulações fica à esquerda, a explicação e os ajustes à direita, os controles embaixo da cena e uma barra de status no rodapé. Em janelas pequenas, os painéis abrem por cima da cena.
- **Exercícios:** os filtros ficam ao lado do exercício, com a quantidade de cada matéria.
- **Fontes:** Newsreader nos títulos, Inter nos textos e IBM Plex Mono nos números.
- **Janela do Windows:** a barra de título acompanha o tema.
- Mexer na linha do tempo ou em um ajuste tira o botão de play de cima da figura.

## [1.0.1] - 2026-12-29

### Corrigido
- **Textos sobrepostos nas figuras:** nomes, valores e números dos eixos agora procuram um espaço livre. Isso acontecia em 53 figuras no computador.
- **Animações que não se mexiam:** o play agora muda o desenho em todas, como nas equações de Maxwell, na soma dos ângulos do triângulo, na compressão de Huffman e no divergente e rotacional.
- **Ajustes sem efeito:** os elétrons do modelo de Hückel, o reciclo industrial e a refrigeração agora mostram no desenho o que o ajuste muda.
- **Tópico fora do lugar:** ao clicar em um tópico, a aula para no título dele, mesmo com figuras ainda por abrir.
- **Voltar e recarregar:** o endereço acompanha o tópico, então voltar leva ao ponto em que você estava.
- **Índice em janelas pequenas:** os tópicos e módulos sumiam abaixo de 1080 pixels. Agora aparecem no começo da aula.
- **Play depois de um ajuste:** a animação continua do valor escolhido, sem pular.
- **Aula que não carrega:** mostra o motivo e dois botões, no lugar de deixar a aula anterior na tela.
- **Páginas que pulavam:** a frase embaixo da figura não muda mais a altura da aula durante a animação.
- **Números dos eixos:** ficam embaixo do gráfico, e não mais escondidos atrás das barras e das curvas.
- **Barras e pontos fora do gráfico:** a escala acompanha o ajuste em progressões, probabilidade, filas e movimento.
- Relógio primo começa em um valor válido, e o mosaico preenche a tela durante todo o play.

### Segurança
- A integração contínua usa sempre a versão estável mais nova do Go, com as correções de segurança da biblioteca padrão.

## [1.0.0] - 2026-12-29

### Adicionado
- **Cinco matérias:** Matemática e Álgebras, Geometrias, Física, Química e Computação, 3D e Máquinas, com 197 módulos e 751 tópicos, do básico ao avançado.
- **Animação com play em cada tópico**, com pausa, linha do tempo, velocidade e ajustes que mudam a figura na hora.
- **755 exercícios resolvidos** passo a passo, com página própria, filtros por matéria, nível e módulo, sorteio e acompanhamento de acertos.
- **26 calculadoras** que recusam valores impossíveis e explicam o limite.
- **Laboratório com 48 simulações em 3D** na placa de vídeo, dez delas calculadas em tempo real.
- **Escolha da matéria em uma tela só**, com as cinco matérias, os três níveis e os módulos.
- **Busca** por qualquer tópico, módulo ou simulação, sem depender de acentos.
- **Progresso guardado** no próprio computador: tópicos estudados e exercícios certos e errados.
- **Aplicativo para Windows** em um único executável, sem instalador e sem internet, e a mesma versão no navegador pelo GitHub Pages.
- **Manual técnico e arquitetura do banco de dados** em PDF, com o esquema SQL testado com todo o conteúdo.
