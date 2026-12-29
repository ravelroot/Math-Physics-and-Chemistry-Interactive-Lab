export default String.raw`
# Transformações e simetria | intermediario
> Mover sem deformar, espelhar, girar, ampliar. A geometria do desenho, da arte e dos cristais.

## Translação, rotação e reflexão
São as **isometrias**: mudam a posição, nunca o tamanho nem os ângulos. Duas reflexões em retas que se cruzam equivalem a uma rotação pelo dobro do ângulo entre elas.
$ x'=x\cos\theta-y\operatorname{sen}\theta,\quad y'=x\operatorname{sen}\theta+y\cos\theta
% x -5;5 | y -2.6;2.6 | eq | escolha m;1;Movimento;1=Translação,2=Rotação,3=Reflexão | tempo t;0;1;4 | var k;t*t*(3-2*t) | var c;m==2 ? cos(k*2*pi/3) : 1 | var s;m==2 ? sin(k*2*pi/3) : 0 | var f;m==3 ? 1-2*k : 1 | var dx;m==1 ? -3.6*k : 0 | poli 1;0.4;2.6;0.4;2.6;1;1.7;1;1.7;2;1;2 # cinza; tracejado | poli f*c*1-s*0.4+dx;f*s*1+c*0.4;f*c*2.6-s*0.4+dx;f*s*2.6+c*0.4;f*c*2.6-s*1+dx;f*s*2.6+c*1;f*c*1.7-s*1+dx;f*s*1.7+c*1;f*c*1.7-s*2+dx;f*s*1.7+c*2;f*c*1-s*2+dx;f*s*1+c*2 # azul; cheio | vert 0 # ouro; tracejado; se m==3 | ponto 0;0 # ouro; se m==2 | fala {m==1 ? "Translação: todos os pontos andam a mesma distância na mesma direção." : m==2 ? "Rotação: todos giram o mesmo ângulo em volta do centro." : "Reflexão: cada ponto vai para o outro lado do espelho, à mesma distância. A figura inverte."}
? Gire o ponto $(3;\,1)$ em 90° no sentido anti-horário em volta da origem.
- Use $\cos90=0$ e $\operatorname{sen}90=1$. :: x'=-1,\quad y'=3
* $(-1;\,3)$
! 3*sind(90)+1*cosd(90) = 3

## Homotetia
Ampliar ou reduzir a partir de um centro, como um projetor. Com razão negativa, a imagem também vira de cabeça para baixo, como numa câmera escura.
$ \overrightarrow{OP'}=k\,\overrightarrow{OP}
% x -6;6 | y -3.2;3.2 | eq | eixos nao | mover k;1.8;-1.8;2.4;0.05;Razão k | poli 1;0.3;2.3;0.3;1.5;1.3 # azul; cheio | poli k;0.3*k;2.3*k;0.3*k;1.5*k;1.3*k # laranja; cheio | seg 0;0;3*1;0.9 # cinza; fino | seg -5;-0.652;5;0.652 # cinza; fino; tracejado | seg -3;-2.6;3;2.6 # cinza; fino; tracejado | seg -6;-1.8;6;1.8 # cinza; fino; tracejado | ponto 0;0 # ouro; nome O | fala Razão {k|2}: comprimentos multiplicados por {abs(k)|2} e área por {k^2|2}. {k<0 ? "Negativa: a figura fica invertida." : ""}
? Uma homotetia de razão 3 leva um triângulo de área 4 a qual área?
- A área cresce com $k^2$. :: 4\cdot9
* 36
! 4*3^2 = 36

## Simetria em figuras e na natureza
Um objeto tem simetria se algum movimento o deixa igual. Um floco de neve tem 6 eixos e 6 giros. São só **17** tipos de papel de parede e 230 tipos de cristal.
$ \text{grupo diedral }D_n:\ n\ \text{rotações}+n\ \text{reflexões}
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover n;6;2;12;1;Ordem da simetria | tempo t;0;1;5 | cada k;0;n-1 > seg 0;0;1.2*cos((k+t)*tau/n);1.2*sin((k+t)*tau/n) # azul; grosso | cada k;0;n-1 > seg 0.7*cos((k+t)*tau/n);0.7*sin((k+t)*tau/n);0.7*cos((k+t)*tau/n)+0.35*cos((k+t)*tau/n+0.8);0.7*sin((k+t)*tau/n)+0.35*sin((k+t)*tau/n+0.8) # azul | cada k;0;n-1 > seg 0.7*cos((k+t)*tau/n);0.7*sin((k+t)*tau/n);0.7*cos((k+t)*tau/n)+0.35*cos((k+t)*tau/n-0.8);0.7*sin((k+t)*tau/n)+0.35*sin((k+t)*tau/n-0.8) # azul | ponto 1.35*cos(t*tau/n);1.35*sin(t*tau/n) # ouro | fala Girando {360/n|1}° a figura coincide com ela mesma. Há {n|0} giros e {n|0} eixos de espelho.
? Quantos eixos de simetria tem um pentágono regular?
- Um por vértice. :: n=5
* 5
`;
