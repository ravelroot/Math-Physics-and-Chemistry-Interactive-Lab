export default String.raw`
# Teoria da informação e compressão | avancado
> Quanto vale uma notícia, em bits.

## Entropia
Notícia óbvia não informa. Quanto mais surpresa, mais bits. A entropia é a surpresa média, e o limite de qualquer compressão.
$ H=-\sum p_i\log_2p_i
% x 0;1 | y 0;1.12 | eixos Chance de cara;Entropia (bits) | mover p;0.8;0.001;0.999;0.001;Chance de cara | curva -(x*log2(max(1e-9,x))+(1-x)*log2(max(1e-9,1-x))) # azul; grosso | ponto p;-(p*log2(p)+(1-p)*log2(1-p)) # ouro; grosso; nome {-(p*log2(p)+(1-p)*log2(1-p))|3} | fala {abs(p-0.5)<0.03 ? "Moeda honesta: 1 bit por jogada, o máximo." : "Moeda viciada: dá para prever, então informa menos."} Mil jogadas cabem em {1000*-(p*log2(p)+(1-p)*log2(1-p))|0} bits.
? Qual a entropia de um dado honesto?
- Seis casos iguais. :: \log_26
* 2,585 bits
! log2(6) = 2.585

## Compressão de Huffman
Letras comuns ganham códigos curtos, raras ganham longos. ZIP, PNG e MP3 usam essa ideia. O texto fica menor sem perder nada.
$ \bar L=\sum p_i\ell_i\ge H
% x -0.5;8.5 | y -0.8;5.4 | eixos nao | mover a;50;40;85;1;Frequência da letra A;% | var b;(100-a)/2 | var c;(100-a)/4 | seg 4;4.8;1.5;3.3 # claro | seg 4;4.8;5.5;3.3 # claro | seg 5.5;3.3;4;1.8 # claro | seg 5.5;3.3;6.8;1.8 # claro | seg 6.8;1.8;5.9;0.3 # claro | seg 6.8;1.8;7.7;0.3 # claro | circ 1.5;3.3;0.5 # azul; cheio; nome A | circ 4;1.8;0.46 # laranja; cheio; nome B | circ 5.9;0.3;0.42 # rosa; cheio; nome C | circ 7.7;0.3;0.42 # verde; cheio; nome D | texto 1.5;2.5;0 # ouro; grosso | texto 4;1.05;10 # ouro; grosso | texto 5.9;-0.45;110 # ouro; grosso | texto 7.7;-0.45;111 # ouro; grosso | fala A {a|0}%, B {b|1}%, C e D {c|1}%. Média de {(a+2*b+6*c)/100|2} bits por letra, contra 2 bits com código fixo.
? Letras com 50%, 25%, 12,5% e 12,5%. Qual a média de bits com Huffman?
- Códigos de 1, 2, 3 e 3 bits. :: 0,5+0,5+0,375+0,375
* 1,75
! 0.5*1+0.25*2+0.125*3*2 = 1.75

## Correção de erros
Bits a mais permitem achar e consertar erros. QR code sujo ainda lê, e fotos de Marte chegam inteiras.
$ d_{\min}\ge2t+1
% x -0.4;8.4 | y -0.8;4.6 | eixos nao | mover e;4;0;7;1;Bit estragado (0 = nenhum) | cada k;1;7 > ret k+0.2;2.6;0.9;0.9 # cheio; cor k==e ? "rosa" : k==1||k==2||k==4 ? "ouro" : "azul"; nome {((k==1||k==2||k==3||k==7 ? 1 : 0)+(k==e ? 1 : 0))%2|0} | cada k;1;7 > texto k+0.2;3.6;{k|0} # claro | texto 4.2;1;posição do erro: {floor(e/4)|0}{floor(e/2)%2|0}{e%2|0} em binário = {e|0} # branco; grosso | fala {e==0 ? "Nenhum erro: as três conferências dão zero." : "As três conferências juntas apontam a posição do bit trocado. É só inverter."} Código de Hamming (7,4): 4 bits de dados, 3 de conferência em dourado.
? Um código de distância mínima 7 conserta quantos erros?
- $2t+1\le7$. :: t=3
* 3
! (7-1)/2 = 3
`;
