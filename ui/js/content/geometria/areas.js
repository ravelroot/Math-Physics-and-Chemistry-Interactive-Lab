export default String.raw`
# Áreas e perímetros | basico
> Perímetro é a cerca. Área é o gramado. Um não determina o outro.

## Retângulo, paralelogramo e triângulo
O retângulo é base vezes altura. Corte uma ponta do paralelogramo e encaixe do outro lado: vira retângulo. O triângulo é metade de um paralelogramo.
$ A_{\text{ret}}=b\,h,\qquad A_{\triangle}=\frac{b\,h}{2}
% x -1.4;8 | y -0.7;3 | eq | eixos nao | mover s;1.2;0;3;0.05;Inclinação | poli 1;0;5;0;5+s;2;1+s;2 # azul; cheio | poli 1;0;1+s;0;1+s;2 # laranja; cheio | poli 5+s*0+0;0;5+s;0;5+s;2 # ouro; se s>0.05 | seg 1+s;0;1+s;2 # branco; tracejado; nome h = 2 | texto 3;-0.4;b = 4 # claro | fala A inclinação mudou para {s|2}, mas a área continua 4 × 2 = 8. O perímetro foi para {8+2*hypot(s,2)|2}.
? Um triângulo tem base 12 e altura 7. Qual a área?
- Metade de base vezes altura. :: \frac{12\cdot7}{2}
* 42
! 12*7/2 = 42

## Trapézio, losango e polígonos regulares
Dois trapézios iguais, um de cabeça para baixo, formam um paralelogramo de base $B+b$. O losango ocupa metade do retângulo das diagonais. O polígono regular é uma roda de triângulos.
$ A_{\text{trap}}=\frac{(B+b)h}{2},\quad A_{\text{los}}=\frac{D\,d}{2},\quad A_{\text{reg}}=\frac{P\cdot a}{2}
% x -0.6;9.6 | y -0.8;2.9 | eq | eixos nao | mover b;2;0.5;4;0.1;Base menor b | mover B;4;2;5;0.1;Base maior B | poli 0.4;0;0.4+B;0;0.4+B-(B-b)*0.4;2;0.4+(B-b)*0.6;2 # azul; cheio | poli 0.4+B;0;0.4+B+b;0;0.4+B+b+(B-b)*0.6;2;0.4+B-(B-b)*0.4;2 # laranja; cheio | texto 0.4+B/2;-0.4;B # claro | texto 0.4+B+b/2;-0.4;b # claro | fala O dobro do trapézio é um paralelogramo de base {B+b|1} e altura 2. Um trapézio tem área {(B+b)*2/2|2}.
? Um terreno em trapézio tem bases 20 m e 14 m e altura 9 m. Qual a área?
- Aplique a fórmula. :: \frac{34\cdot9}{2}
* 153 m²
! 34*9/2 = 153

## Fórmula de Heron e coordenadas
Com os três lados, a área sai sem altura. Com as coordenadas dos vértices, sai de uma conta em cruz, a **fórmula do cadarço**, usada por agrimensores e por programas de mapa.
$ A=\sqrt{p(p-a)(p-b)(p-c)},\quad p=\frac{a+b+c}{2}
$ A=\frac12\left|\sum(x_iy_{i+1}-x_{i+1}y_i)\right|
% x -4;5 | y -0.8;3.6 | eq | puxe u;1;v;2.6 | tempo k;0;1;5 | poli -2;0;3;0;u;v # azul; cheio | var a;hypot(3-u,v) | var b;hypot(-2-u,v) | ponto -2+5*k;0 # ouro; fino | fala Lados 5, {a|2} e {b|2}. Heron dá {sqrt(max(0,((5+a+b)/2)*((5+a+b)/2-5)*((5+a+b)/2-a)*((5+a+b)/2-b)))|3}. O cadarço dá {abs(5*v)/2|3}. Arraste o vértice.
= Área pela fórmula de Heron | in a;13;0.001;1000000;Lado a | in b;14;0.001;1000000;Lado b | in c;15;0.001;1000000;Lado c | out Área ; a+b>c&&a+c>b&&b+c>a ? sqrt((a+b+c)/2*((a+b+c)/2-a)*((a+b+c)/2-b)*((a+b+c)/2-c)) : "não forma triângulo" | out Perímetro ; a+b+c
? Calcule a área do triângulo de lados 13, 14 e 15.
- Semiperímetro. :: p=21
- Heron. :: \sqrt{21\cdot8\cdot7\cdot6}=84
* 84
! sqrt(21*8*7*6) = 84

## Área e perímetro não andam juntos
Com a mesma cerca, a figura de maior área é o círculo. É a **desigualdade isoperimétrica**, e explica por que bolhas de sabão são redondas.
$ 4\pi A\le P^2
% x -3.4;3.4 | y -1.6;1.6 | eq | eixos nao | mover n;4;3;24;1;Lados do polígono | var l;8/n | var r;l/(2*sin(pi/n)) | circ 0;0;8/tau # cinza; tracejado | regular 0;0;r;n;pi/2 # azul; cheio | fala Todos com perímetro 8. Com {n|0} lados, a área é {8*r*cos(pi/n)/2|3}. O círculo chega a {(8/tau)^2*pi|3}, o máximo.
? Com 40 m de cerca, que área cabe num quadrado e num círculo?
- Quadrado de lado 10. :: 100\ \text{m}^2
- Círculo. :: \frac{40^2}{4\pi}\approx127,3\ \text{m}^2
* 100 m² e 127,3 m²
! 40^2/(4*pi) = 127.3
`;
