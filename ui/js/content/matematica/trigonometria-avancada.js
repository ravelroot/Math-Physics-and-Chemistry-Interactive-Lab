export default String.raw`
# Trigonometria avançada | intermediario
> Equações, inversas e as outras funções do círculo.

## Equações trigonométricas
Uma onda cruza a mesma altura infinitas vezes. Ache as respostas de uma volta e some voltas inteiras.
$ \operatorname{sen}x=\frac12\iff x=30°+360°k\ \text{ou}\ x=150°+360°k
% x -360;720 | y -1.4;1.4 | eixos Ângulo (°); | mover a;0.5;-1;1;0.01;Valor do seno | curva sind(x) # azul; grosso | horiz a # laranja; tracejado | cada k;-1;1 > ponto asind(a)+360*k;a # ouro; grosso | cada k;-1;1 > ponto 180-asind(a)+360*k;a # ouro; grosso | fala Em uma volta: {asind(a)|1}° e {180-asind(a)|1}°. Depois é só somar 360°.
? Quantas soluções tem $\cos x=0,3$ de 0° a 720°?
- Duas por volta. :: 2\cdot2
* 4
! 2*2 = 4

## Funções inversas
"Que ângulo tem este seno?" Como há muitos, escolhe-se um trecho: o arco-seno vai de −90° a 90°.
$ y=\operatorname{arcsen}x\iff\operatorname{sen}y=x,\ -\tfrac\pi2\le y\le\tfrac\pi2
% x -1.8;1.8 | y -1.8;1.8 | eq | eixos | mover a;0.7;-1;1;0.01;Valor | curva sin(x);-1.5708;1.5708 # cinza; nome seno | curva asin(x);-1;1 # azul; grosso; nome arco-seno | curva atan(x) # laranja; nome arco-tangente | curva x # escuro; tracejado | ponto a;asin(a) # ouro; grosso; nome {asin(a)*180/pi|1}° | fala O gráfico da inversa é o espelho do original na diagonal.
? Quanto vale $\operatorname{arctan}1$?
- Tangente igual a 1. :: 45°
* 45°, ou $\frac\pi4$
! atand(1) = 45

## Tangente, secante e companhia
A tangente explode quando o cosseno zera. As outras três são os inversos multiplicativos.
$ \sec x=\frac{1}{\cos x},\quad\operatorname{cossec}x=\frac{1}{\operatorname{sen}x},\quad1+\tan^2x=\sec^2x
% x -1.5;3 | y -1.4;2.4 | eq | eixos nao | mover a;50;0;80;1;Ângulo;° | circ 0;0;1 # claro; grosso | seg -1.4;0;2.9;0 # escuro | seg 0;-1.3;0;2.3 # escuro | seg 0;0;cosd(a);0 # azul; grosso; nome cosseno | seg cosd(a);0;cosd(a);sind(a) # laranja; grosso; nome seno | seg 1;0;1;min(2.4,tand(a)) # ouro; grosso; nome tangente | seg 0;0;1;tand(a) # rosa; nome secante | ponto cosd(a);sind(a) # branco; grosso | fala sen {sind(a)|3}, cos {cosd(a)|3}, tan {tand(a)|3}, sec {1/cosd(a)|3}. Perto de 90° a tangente vai ao infinito.
? Se $\tan x=\frac34$ no primeiro quadrante, quanto vale $\sec x$?
- Use a identidade. :: \sec^2x=1+\frac{9}{16}
* $\frac54$
! sqrt(1+9/16) = 1.25

## Transformar soma em produto
Somar duas ondas parecidas dá uma onda que cresce e some: o **batimento**, que os músicos usam para afinar.
$ \operatorname{sen}p+\operatorname{sen}q=2\operatorname{sen}\frac{p+q}2\cos\frac{p-q}2
% x 0;12 | y -2.4;2.4 | eixos limpo | mover b;11;8;12;0.05;Segunda frequência | curva sin(10*x)+sin(b*x) # azul | curva 2*cos((10-b)/2*x) # laranja; grosso | curva -2*cos((10-b)/2*x) # laranja; grosso | fala {abs(b-10)<0.03 ? "Iguais: afinado, sem batimento." : "A onda laranja é o batimento, com frequência " + num(abs(b-10)/6.2832,2) + "."}
? Escreva $\operatorname{sen}75°+\operatorname{sen}15°$ como produto.
- Médias 45° e 30°. :: 2\operatorname{sen}45°\cos30°
* 1,2247
! 2*sind(45)*cosd(30) = 1.2247

## Funções hiperbólicas
São as versões do seno e do cosseno para a hipérbole. Um fio pendurado entre dois postes tem a forma do **cosseno hiperbólico**.
$ \cosh x=\frac{e^x+e^{-x}}2,\qquad\cosh^2x-\operatorname{senh}^2x=1
% x -3;3 | y -0.4;5 | eixos nao | mover a;1.2;0.6;3;0.05;Folga do fio | curva a*cosh(x/a)-a+0.4 # azul; grosso; nome fio | curva 0.4+(a*cosh(3/a)-a)*(x/3)^2 # laranja; tracejado; nome parábola | seg -3;0;-3;min(5,a*cosh(3/a)-a+0.4) # claro; grosso | seg 3;0;3;min(5,a*cosh(3/a)-a+0.4) # claro; grosso | fala O fio parece uma parábola, mas não é: chama-se catenária.
? Calcule $\cosh(\ln2)$.
- Substitua. :: \frac{2+\frac12}{2}
* 1,25
! cosh(ln(2)) = 1.25
`;
