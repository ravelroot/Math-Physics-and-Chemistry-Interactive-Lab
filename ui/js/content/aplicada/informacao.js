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
% x -0.5;12.5 | y -0.8;5.4 | eixos nao | mover a;50;40;85;1;Frequência da letra A;% | tempo t;0;4;9 | var b;(100-a)/2 | var c;(100-a)/4 | var q;floor(t)%4 | var f;min(1,1.35*(t%1)) | var m;q==0 ? 1 : q==1 ? 2 : 3 | var d;min(m-1,floor(f*m)) | var g;f*m-d | seg 4;4.8;1.95;3.57 # claro | seg 4;4.8;5.5;3.3 # claro | seg 5.5;3.3;4.32;2.12 # claro | seg 5.5;3.3;6.8;1.8 # claro | seg 6.8;1.8;6.09;0.62 # claro | seg 6.8;1.8;7.51;0.62 # claro | circ 1.5;3.3;0.5 # azul; cheio; luz q==0 ? 0.9 : 0.3 | circ 4;1.8;0.46 # laranja; cheio; luz q==1 ? 0.9 : 0.3 | circ 5.9;0.3;0.42 # rosa; cheio; luz q==2 ? 0.9 : 0.3 | circ 7.7;0.3;0.42 # verde; cheio; luz q==3 ? 0.9 : 0.3 | ponto q==0 ? 4-2.5*g : d==0 ? 4+1.5*g : d==1 ? (q==1 ? 5.5-1.5*g : 5.5+1.3*g) : q==2 ? 6.8-0.9*g : 6.8+0.9*g;4.8-1.5*(d+g) # branco; grosso | texto 1.5;3.2;A # branco | texto 4;1.7;B # branco | texto 5.9;0.2;C # branco | texto 7.7;0.2;D # branco | texto 1.5;2.4;0 # ouro; grosso | texto 4;0.95;10 # ouro; grosso | texto 5.9;-0.55;110 # ouro; grosso | texto 7.7;-0.55;111 # ouro; grosso | ret 9.2;1+a/50;0.6;a/25 # azul; cheio; luz 0.8 | ret 10.1;1+b/50;0.6;b/25 # laranja; cheio; luz 0.8 | ret 11;1+c/50;0.6;c/25 # rosa; cheio; luz 0.8 | ret 11.9;1+c/50;0.6;c/25 # verde; cheio; luz 0.8 | texto 9.2;0.55;A # claro | texto 10.1;0.55;B # claro | texto 11;0.55;C # claro | texto 11.9;0.55;D # claro | texto 10.5;4.9;frequência # claro | fala A {a|0}%, B {b|1}%, C e D {c|1}%. A letra mais comum fica no caminho mais curto. Média de {(a+2*b+6*c)/100|2} bits por letra, contra 2 bits com código fixo.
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
