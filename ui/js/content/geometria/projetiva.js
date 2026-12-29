export default String.raw`
# Geometria projetiva e afim | avancado
> A geometria do olhar: paralelas se encontram, e tamanho não existe. É a matemática das câmeras.

## Pontos no infinito e coordenadas homogêneas
Junte ao plano uma linha no infinito e toda dupla de retas passa a se cruzar, até as paralelas. Um ponto $(x;y)$ vira $(x:y:1)$, e o terceiro número igual a zero indica o infinito.
~ Placas de vídeo usam essas coordenadas o tempo todo: elas transformam translação e perspectiva em multiplicação de matriz.
$ (x:y:w)\sim\left(\frac xw;\,\frac yw\right)
%% alcance 8 | cam 1.2;0.35 | mover w;1;0.12;2;0.02;Terceira coordenada w | sup u;v;1;-2.4;2.4;-2;2;10;10 # azul; luz 0.4 | seta 0;0;0;1;0.7;w # laranja; grosso; nome (1 : 0,7 : w) | seg 0;0;0;clamp(1/w,-6,6)*1.0;clamp(0.7/w,-6,6);1 # ouro; tracejado | ponto min(5,1/w);min(3.5,0.7/w);1 # ouro; nome P | eixos 1.8 | fala Com w = {w|2}, o ponto no plano é ({1/w|2}; {0.7/w|2}). Quando w vai a zero, ele foge para o infinito.
? Que ponto do plano é $(6:9:3)$?
- Divida pela terceira. :: \left(\frac63;\,\frac93\right)
* $(2;\,3)$
! 9/3 = 3

## Razão cruzada
Projetar muda comprimentos e proporções. Uma única combinação de quatro pontos alinhados sobrevive: a razão cruzada. Com ela se mede distância numa foto.
$ (A,B;C,D)=\frac{AC\cdot BD}{BC\cdot AD}
% x -5;5 | y -2.6;3 | eq | eixos nao | mover t;18;-24;30;1;Inclinação da segunda reta;° | ponto 0;2.7 # ouro; grosso; nome O | seg -5;-1.8;5;-1.8 # azul | seg -5;0.2-5*tand(t);5;0.2+5*tand(t) # laranja | var m;tand(t) | cada k;0;3 > seg 0;2.7;-2.5+k*1.6+0.2*k*k*0;-1.8 # cinza; fino | cada k;0;3 > ponto -2.5+k*1.6;-1.8 # azul | cada k;0;3 > ponto (-2.5+k*1.6)*(2.5/(4.5+m*(-2.5+k*1.6)));2.7-4.5*2.5/(4.5+m*(-2.5+k*1.6)) # laranja | fala Os espaços mudam na reta laranja, mas a razão cruzada dos quatro pontos continua {(3.2*3.2)/(1.6*4.8)|4}.
? Calcule a razão cruzada dos pontos 0, 1, 2 e 3.
- $AC=2$, $BD=2$, $BC=1$, $AD=3$. :: \frac{2\cdot2}{1\cdot3}
* $\frac43$
! 2*2/(1*3) = 4/3

## Transformações afins e homografias
As **afins** preservam paralelismo: quadrado vira paralelogramo. As **projetivas**, ou homografias, preservam só as retas: quadrado vira qualquer quadrilátero. É o que o celular faz para endireitar a foto de um documento.
$ \begin{pmatrix}x'\\y'\\w'\end{pmatrix}=\begin{pmatrix}a&b&c\\d&e&f\\g&h&1\end{pmatrix}\begin{pmatrix}x\\y\\1\end{pmatrix}
% x -5;5 | y -2.6;2.6 | eq | eixos nao | mover g;0.16;-0.22;0.22;0.01;Perspectiva horizontal g | mover b;0.3;-1;1;0.05;Inclinação afim b | cada k;-4;4 > param (u+b*k*0.5)/(1+g*u);k*0.5/(1+g*u);-2.4;2.4 # azul | cada k;-4;4 > param (k*0.6+b*u)/(1+g*k*0.6);u/(1+g*k*0.6);-2;2 # laranja | fala {abs(g)<0.005 ? "Só afim: as linhas continuam paralelas." : "Com perspectiva, as linhas azuis se encontram num ponto de fuga. Retas continuam retas."}
? Quantos pares de pontos bastam para achar uma homografia?
- São 8 incógnitas e cada par dá 2 equações. :: 8:2
* 4 pares
! 8/2 = 4

## Dualidade e teoremas de Pappus e Desargues
No plano projetivo, ponto e reta têm papéis iguais: troque uma palavra pela outra num teorema e sai outro teorema verdadeiro.
Em Pappus, seis pontos quaisquer em duas retas produzem sempre três novos pontos alinhados.
$ \text{ponto}\leftrightarrow\text{reta},\quad\text{passa por}\leftrightarrow\text{está em}
% x -1;9 | y -0.4;4.4 | eq | eixos nao | mover s;0;-1;1;0.05;Mover um dos pontos | var b1;3.4+s | seg 0;0.4;8.4;0.4 # azul | seg 0;2.8;8.4;4.2 # azul | var y1;2.8+1.4*1.4/8.4 | var y2;2.8+4*1.4/8.4 | var y3;2.8+7*1.4/8.4 | seg 0.8;0.4;4;y2 # cinza; fino | seg b1;0.4;1.4;y1 # cinza; fino | seg 0.8;0.4;7;y3 # cinza; fino | seg 6.8;0.4;1.4;y1 # cinza; fino | seg b1;0.4;7;y3 # cinza; fino | seg 6.8;0.4;4;y2 # cinza; fino | var p1;((0.4-0.4)+0) | var t1;((b1-0.8)*(y1-0.4)-0)/((3.2)*(y1-0.4)-(y2-0.4)*(1.4-b1)) | var x1;0.8+3.2*t1 | var z1;0.4+(y2-0.4)*t1 | var t2;((6.8-0.8)*(y1-0.4))/((6.2)*(y1-0.4)-(y3-0.4)*(1.4-6.8)) | var x2;0.8+6.2*t2 | var z2;0.4+(y3-0.4)*t2 | var t3;((6.8-b1)*(y2-0.4))/((7-b1)*(y2-0.4)-(y3-0.4)*(4-6.8)) | var x3;b1+(7-b1)*t3 | var z3;0.4+(y3-0.4)*t3 | seg x1-(x3-x1)*0.5;z1-(z3-z1)*0.5;x3+(x3-x1)*0.5;z3+(z3-z1)*0.5 # ouro; grosso | ponto x1;z1 # rosa; grosso | ponto x2;z2 # rosa; grosso | ponto x3;z3 # rosa; grosso | fala Mova o ponto: os três cruzamentos mudam de lugar e continuam na mesma reta.
? Qual o dual de "dois pontos determinam uma reta"?
- Troque os papéis. :: \text{duas retas determinam um ponto}
* Duas retas determinam um ponto
`;
