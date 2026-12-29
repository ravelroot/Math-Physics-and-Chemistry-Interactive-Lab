export default String.raw`
# Quatérnios, álgebra geométrica, tensorial e outras | avancado
> Outras formas de multiplicar, criadas para girar no espaço, descrever campos e unificar ideias.

## Álgebra vetorial: produto vetorial e misto
O produto vetorial cria um vetor perpendicular aos dois, com tamanho igual à área do paralelogramo. O produto misto dá o volume da caixa inclinada.
$ \vec u\times\vec v=\begin{vmatrix}\hat i&\hat j&\hat k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}
$ V=|\vec w\cdot(\vec u\times\vec v)|
%% alcance 8 | cam 0.9;0.4 | mover t;70;0;180;1;Ângulo entre u e v;° | poli 0;0;0;2;0;0;2+1.6*cosd(t);1.6*sind(t);0;1.6*cosd(t);1.6*sind(t);0 # azul; luz 0.45 | seta 0;0;0;2;0;0 # azul; grosso; nome u | seta 0;0;0;1.6*cosd(t);1.6*sind(t);0 # laranja; grosso; nome v | seta 0;0;0;0;0;3.2*sind(t)*0.8 # ouro; grosso; nome u × v | eixos 2.4 | fala Área do paralelogramo: {3.2*sind(t)|2}. {t<3 || t>177 ? "Vetores alinhados não formam área: produto zero." : "O produto sai reto para cima do plano dos dois."}
? Calcule $(1,0,0)\times(0,1,0)$.
- Aplique o determinante. :: \hat i\times\hat j=\hat k
* $(0,\,0,\,1)$

## Quatérnios
Hamilton estendeu os complexos para quatro componentes. Eles giram objetos no espaço sem o travamento dos ângulos de Euler, e por isso estão em todo jogo, satélite e celular.
$ i^2=j^2=k^2=ijk=-1
$ q=\cos\frac\theta2+\operatorname{sen}\frac\theta2\,(u_xi+u_yj+u_zk)
$ v'=q\,v\,q^{-1}
%% alcance 7 | cam 0.8;0.35 | tempo t;0;360;8 | var c;cosd(t) | var s;sind(t) | var g;1/sqrt(3) | seta -1.2;-1.2;-1.2;1.5;1.5;1.5 # ouro; grosso; nome eixo | seta 0;0;0;2*(c+(1-c)/3);2*((1-c)/3+g*s);2*((1-c)/3-g*s) # azul; grosso; nome v | curva 2*(cos(u)+(1-cos(u))/3);2*((1-cos(u))/3+g*sin(u));2*((1-cos(u))/3-g*sin(u));0;tau # cinza; tracejado | seta 0;0;0;2;0;0 # laranja | fala Giro de {t|0}° em volta da diagonal. O quatérnio usa metade do ângulo: parte real {cosd(t/2)|3}, partes i, j e k iguais a {sind(t/2)/sqrt(3)|3}.
? Que quatérnio gira 90° em volta do eixo $z$?
- Use meio ângulo. :: \cos45°+\operatorname{sen}45°\,k
* $0,707+0,707k$
! cosd(45)^2+sind(45)^2 = 1

## Álgebra geométrica (Clifford)
Um produto só, que junta o interno e o externo. O interno dá um número, o externo dá um pedaço orientado de plano, o **bivetor**. Reflexões e rotações viram multiplicações simples em qualquer dimensão.
$ \vec u\vec v=\vec u\cdot\vec v+\vec u\wedge\vec v
% x -3;5 | y -0.8;2.8 | eq | mover t;50;0;180;1;Ângulo entre u e v;° | poli 0;0;2.4;0;2.4+1.8*cosd(t);1.8*sind(t);1.8*cosd(t);1.8*sind(t) # ouro; cheio | arco 1.2+0.9*cosd(t);0.9*sind(t);0.35;0;4.6 # ouro | seta 0;0;2.4;0 # azul; grosso; nome u | seta 2.4;0;2.4+1.8*cosd(t);1.8*sind(t) # laranja; grosso; nome v | fala Parte interna {4.32*cosd(t)|2}, que mede alinhamento. Parte externa {4.32*sind(t)|2}, que mede área orientada.
? Quanto vale $\vec u\vec v+\vec v\vec u$?
- O produto externo troca de sinal e some. :: 2\,\vec u\cdot\vec v
* $2\,\vec u\cdot\vec v$

## Álgebra tensorial
Um tensor é uma máquina que recebe vetores e devolve números, sem depender do sistema de eixos. Número é tensor de ordem 0, vetor de ordem 1, matriz de ordem 2.
~ Tensão num material, curvatura do espaço-tempo e os dados de uma rede neural são tensores.
$ \sigma_{ij}'=R_{ik}R_{jl}\,\sigma_{kl}
% x -4.4;4.4 | y -2.4;2.4 | eq | eixos nao | mover t;0;0;90;1;Giro dos eixos;° | var sx;2*cosd(t)^2+0.6*sind(t)^2+2*0.7*sind(t)*cosd(t) | var sy;2*sind(t)^2+0.6*cosd(t)^2-2*0.7*sind(t)*cosd(t) | var sxy;(0.6-2)*sind(t)*cosd(t)+0.7*(cosd(t)^2-sind(t)^2) | ret 0;0;1.4;1.4;t*pi/180 # azul; cheio | seta 0.75*cosd(t);0.75*sind(t);(0.75+sx*0.7)*cosd(t);(0.75+sx*0.7)*sind(t) # laranja; grosso; nome {sx|2} | seta -0.75*cosd(t);-0.75*sind(t);-(0.75+sx*0.7)*cosd(t);-(0.75+sx*0.7)*sind(t) # laranja; grosso | seta -0.75*sind(t);0.75*cosd(t);-(0.75+sy*0.7)*sind(t);(0.75+sy*0.7)*cosd(t) # ouro; grosso; nome {sy|2} | seta 0.75*sind(t);-0.75*cosd(t);(0.75+sy*0.7)*sind(t);-(0.75+sy*0.7)*cosd(t) # ouro; grosso | fala As componentes mudam com o giro, mas a soma {sx|2} + {sy|2} = {sx+sy|2} não muda. {abs(sxy)<0.03 ? "Aqui o cisalhamento zerou: são as direções principais." : "Cisalhamento agora:"} {abs(sxy)<0.03 ? "" : sxy}
? O traço de um tensor $\begin{pmatrix}5&2\\2&1\end{pmatrix}$ muda ao girar os eixos?
- O traço é um invariante. :: 5+1=6
* Não, continua 6
! 5+1 = 6

## Álgebras de Lie
Uma álgebra de Lie descreve movimentos infinitesimais: o começo de um giro, o começo de um deslocamento. O **comutador** mede o quanto a ordem importa.
Dois giros no espaço em ordem trocada terminam em lugares diferentes, e a diferença é um terceiro giro.
$ [X,Y]=XY-YX
$ [L_x,L_y]=L_z
%% alcance 7 | cam 0.7;0.35 | mover t;40;0;90;1;Tamanho de cada giro;° | var c;cosd(t) | var s;sind(t) | seta 0;0;0;1.8*s*s;-1.8*s*c;1.8*c # azul; grosso; nome x depois y | seta 0;0;0;1.8*s*c+0*c;-1.8*s*1;1.8*c*c # laranja; grosso; nome y depois x | seta 0;0;0;0;0;1.8 # cinza; nome começo | eixos 2.2 | fala Com giros de {t|0}°, trocar a ordem separa as pontas em {1.8*sqrt((s*s-s*c)^2+(s*c-s)^2+(c-c*c)^2)|2}. Para ângulos pequenos, a diferença cai com o quadrado do ângulo.
? Calcule $[A,B]$ para $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ e $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$.
- Multiplique nas duas ordens. :: AB=\begin{pmatrix}1&0\\0&0\end{pmatrix},\ BA=\begin{pmatrix}0&0\\0&1\end{pmatrix}
- Subtraia. :: \begin{pmatrix}1&0\\0&-1\end{pmatrix}
* $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$

## Álgebra relacional e teoria das categorias
A **álgebra relacional** opera tabelas inteiras: seleção, projeção, união e junção. É a base do SQL.
A **teoria das categorias** olha só para objetos e setas que se compõem. Ela mostra que construções de áreas distantes são a mesma ideia.
$ \pi_{\text{nome}}\bigl(\sigma_{\text{idade}>18}(\text{Pessoas})\bigr)
$ g\circ f:A\to C
% x -0.5;10.5 | y -0.5;5.6 | eixos nao | atos p;2.4;Tabela Pessoas, com três colunas.;Seleção: ficam só as linhas com idade maior que 18.;Projeção: ficam só as colunas pedidas. | cada i;0;3 > cada j;0;2 > ret 2+j*2.6;4.4-i*1.1;2.5;1 # azul; cheio; luz 0.4*(p<1 || i!=2 && i!=3 || i==3)*(p<1 || i!=1 || 0)+0.06 | texto 2;5.2;nome # claro | texto 4.6;5.2;idade # claro | texto 7.2;5.2;cidade # claro | texto 2;4.3;Ana | texto 4.6;4.3;22 # branco; se p<2 | texto 7.2;4.3;Recife # branco; se p<2 | texto 2;3.2;Beto # branco; se p<1 | texto 4.6;3.2;15 # branco; se p<1 | texto 7.2;3.2;Natal # branco; se p<1 | texto 2;2.1;Caio # branco; se p<1 | texto 4.6;2.1;17 # branco; se p<1 | texto 7.2;2.1;Belém # branco; se p<1 | texto 2;1;Duda | texto 4.6;1;31 # branco; se p<2 | texto 7.2;1;Olinda # branco; se p<2
? Escreva em álgebra relacional: nomes dos produtos com preço menor que 50.
- Primeiro a seleção, depois a projeção. :: \pi_{\text{nome}}(\sigma_{\text{preço}<50}(\text{Produtos}))
* $\pi_{\text{nome}}(\sigma_{\text{preço}<50}(\text{Produtos}))$
`;
