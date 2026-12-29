export default String.raw`
# Cinemática em uma dimensão | basico
> Descrever o movimento, sem perguntar ainda o que o causa.

## Movimento uniforme
Velocidade constante: distâncias iguais em tempos iguais. O gráfico da posição é uma reta, e a inclinação dela é a velocidade.
$ s=s_0+vt
% x 0;10 | y -20;100 | eixos Tempo (s);Posição (m) | mover v;8;-6;14;0.5;Velocidade;m/s | tempo t;0;9.5;6 | curva 10+v*x # azul | ponto t;10+v*t # ouro; grosso; nome {10+v*t|1} m | fala Em {t|1} s o móvel está em {10+v*t|1} m. {v<0 ? "Velocidade negativa: anda para trás." : ""}
? Dois carros a 60 km/h e 80 km/h partem um contra o outro, a 350 km. Em quanto tempo se encontram?
- Some as velocidades. :: 60+80=140
- Divida. :: \frac{350}{140}=2,5
* 2,5 h
! 350/140 = 2.5

## Movimento uniformemente variado
Aceleração constante: a velocidade muda a mesma quantidade por segundo. A posição vira uma parábola, porque a velocidade média cresce junto.
$ v=v_0+at
$ s=s_0+v_0t+\frac{at^2}{2}
$ v^2=v_0^2+2a\,\Delta s
% x 0;10 | y min(-20,11*v0+55*a);max(40,11*v0+55*a) | eixos Tempo (s);Posição (azul) e velocidade | mover a;2;-4;4;0.2;Aceleração;m/s² | mover v0;5;-10;15;0.5;Velocidade inicial;m/s | tempo t;0;9.5;6 | curva v0*x+a*x^2/2 # azul; nome posição (m) | curva v0+a*x # laranja; nome velocidade (m/s) | area v0+a*x;0;t # laranja | ponto t;v0*t+a*t^2/2 # ouro; grosso | fala A área sob a velocidade até {t|1} s é o deslocamento: {v0*t+a*t^2/2|1} m. {v0*a<0 ? "Primeiro freia, depois volta." : ""}
? Um carro a 30 m/s freia com 5 m/s². Que distância percorre até parar?
- Use Torricelli. :: 0=900-10\,\Delta s
* 90 m
! 30^2/(2*5) = 90

## Queda livre
Sem ar, tudo cai junto: pena e martelo. A aceleração é $g\approx9,8$ m/s², em qualquer massa.
$ h=\frac{gt^2}{2},\qquad v=\sqrt{2gh}
% x -4;6 | y -2;48 | eixos limpo | tempo t;0;3;5 | mover g;9.8;1.6;25;0.1;Gravidade;m/s² | cada k;0;12 > ponto -1;45-g*(k*0.25)^2/2 # escuro; se k*0.25<=t && 45-g*(k*0.25)^2/2>0 | ponto -1;max(0,45-g*t^2/2) # azul; grosso | ponto 1;max(0,45-g*t^2/2) # laranja; fino | seta -1;max(0,45-g*t^2/2);-1;max(0,45-g*t^2/2)-g*t*0.35 # ouro; se 45-g*t^2/2>0 | texto 4;40;t = {t|2} s # claro | texto 4;34;v = {45-g*t^2/2>0 ? g*t : 0|1} m/s # ouro | texto 4;28;h = {max(0,45-g*t^2/2)|1} m # azul | fala A bola grande e a pequena caem juntas. A cada quarto de segundo o espaço percorrido aumenta. {g<2 ? "Gravidade da Lua." : g>24 ? "Gravidade de Júpiter." : ""}
= Queda livre | in h;20;0;100000;Altura;m | in g;9.80665;0.01;300;Gravidade;m/s² | out Tempo de queda ; sqrt(2*h/g) ; s | out Velocidade ao chegar ; sqrt(2*g*h) ; m/s | out Em km/h ; 3.6*sqrt(2*g*h) ; km/h ; 1
? Uma pedra leva 3 s para chegar ao fundo de um poço. Qual a profundidade? ($g=10$)
- Aplique. :: \frac{10\cdot9}{2}
* 45 m
! 10*3^2/2 = 45
`;
