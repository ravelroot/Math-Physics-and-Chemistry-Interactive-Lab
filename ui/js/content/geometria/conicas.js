export default String.raw`
# Cônicas | intermediario
> Um cone cortado de quatro jeitos: circunferência, elipse, parábola e hipérbole. Órbitas, antenas e pontes.

## Cortes do cone
O tipo de curva só depende da inclinação do corte. Reto dá circunferência. Um pouco inclinado, elipse. Paralelo à lateral do cone, parábola. Mais inclinado, hipérbole.
$ Ax^2+Bxy+Cy^2+Dx+Ey+F=0
%% alcance 8 | cam 0.9;0.28 | mover m;0.35;0;2.2;0.05;Inclinação do corte | sup v*cos(u);v*sin(u);v*1;0;tau;-2;2;48;24 # azul; luz 0.35 | sup u;v;0.9+m*u;-2;2;-2;2;14;14 # laranja; luz 0.35 | curva (0.9/(1-m*cos(u)))*cos(u);(0.9/(1-m*cos(u)))*sin(u);0.9/(1-m*cos(u));m>=1 ? acos(1/m)+0.35 : m>0.55 ? 0.9 : 0;m>=1 ? tau-acos(1/m)-0.35 : m>0.55 ? tau-0.9 : tau # ouro; grosso | fala {m<0.03 ? "Corte reto: circunferência." : m<0.97 ? "Corte inclinado: elipse." : m<1.04 ? "Paralelo à lateral: parábola." : "Mais inclinado que a lateral: hipérbole."}
? Que curva é $4x^2+9y^2=36$?
- Divida por 36. :: \frac{x^2}{9}+\frac{y^2}{4}=1
* Uma elipse de semieixos 3 e 2
! 36/4 = 9

## Circunferência
Todos os pontos à distância $r$ do centro $(a;b)$. Completar quadrados revela centro e raio numa equação aberta.
$ (x-a)^2+(y-b)^2=r^2
% x -6;6 | y -3.4;3.4 | eq | mover a;1;-4;4;0.1;x do centro | mover b;0.5;-2;2;0.1;y do centro | mover r;2;0.3;3;0.1;Raio | circ a;b;r # azul; grosso | ponto a;b # ouro; nome centro | seg a;b;a+r*0.8;b+r*0.6 # laranja; nome r = {r|1} | fala (x {-a|+1})² + (y {-b|+1})² = {r^2|2}.
? Ache centro e raio de $x^2+y^2-6x+4y-12=0$.
- Complete os quadrados. :: (x-3)^2+(y+2)^2=12+9+4
* Centro $(3;\,-2)$ e raio 5
! sqrt(25) = 5

## Elipse
A soma das distâncias a dois focos é constante. Prenda um barbante em dois pregos e desenhe. A **excentricidade** mede o achatamento.
~ Planetas andam em elipses, com o Sol num dos focos.
$ \frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad c^2=a^2-b^2,\quad e=\frac ca
% x -6;6 | y -3.4;3.4 | eq | mover e;0.7;0;0.96;0.01;Excentricidade | tempo t;0;6.2832;6 | var b;3.6*sqrt(1-e^2) | elipse 0;0;3.6;b # azul; grosso | ponto -3.6*e;0 # ouro; grosso; nome F₁ | ponto 3.6*e;0 # ouro; grosso; nome F₂ | seg -3.6*e;0;3.6*cos(t);b*sin(t) # laranja | seg 3.6*e;0;3.6*cos(t);b*sin(t) # rosa | ponto 3.6*cos(t);b*sin(t) # branco | fala {3.6+3.6*e*cos(t)|2} + {3.6-3.6*e*cos(t)|2} = 7,2, sempre. {e<0.05 ? "Com os focos juntos vira circunferência." : ""}
? Uma elipse tem $a=5$ e $b=3$. Onde ficam os focos?
- Calcule $c$. :: c=\sqrt{25-9}=4
* Em $(\pm4;\,0)$
! sqrt(25-9) = 4

## Parábola
Cada ponto fica à mesma distância do foco e de uma reta, a **diretriz**. Raios que chegam paralelos ao eixo refletem todos para o foco.
~ Antenas parabólicas, faróis e fornos solares usam essa propriedade.
$ x^2=4py
% x -6;6 | y -1.6;5 | eq | mover p;1;0.4;2;0.05;Distância do vértice ao foco | tempo t;0;1;5 | curva x^2/(4*p) # azul; grosso | horiz -p # cinza; tracejado; nome diretriz | ponto 0;p # ouro; grosso; nome foco | cada k;-4;4 > seg k*0.9;5;k*0.9;max((k*0.9)^2/(4*p),5-(5-(k*0.9)^2/(4*p))*min(1,2*t)) # laranja | cada k;-4;4 > seg k*0.9;(k*0.9)^2/(4*p);k*0.9*(1-clamp(2*t-1,0,1));(k*0.9)^2/(4*p)+(p-(k*0.9)^2/(4*p))*clamp(2*t-1,0,1) # rosa; se t>0.5 && k!=0 | fala {t<0.5 ? "Os raios chegam paralelos ao eixo." : "Depois de refletir, todos passam pelo foco."}
? Uma antena parabólica tem 2 m de diâmetro e 25 cm de profundidade. Onde fica o receptor?
- O ponto da borda é $(1;\,0,25)$. :: 1=4p\cdot0,25
* No foco, a 1 m do fundo
! 1^2/(4*0.25) = 1

## Hipérbole
Aqui a **diferença** das distâncias aos focos é constante. As curvas se aproximam de duas retas, as assíntotas, sem nunca tocar.
$ \frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad c^2=a^2+b^2
% x -7;7 | y -3.8;3.8 | eq | mover b;1.4;0.4;3;0.05;Semieixo b | tempo t;-1.5;1.5;5 | var a;1.8 | var c;sqrt(3.24+b^2) | param a*cosh(u);b*sinh(u);-2.4;2.4 # azul | param -a*cosh(u);b*sinh(u);-2.4;2.4 # azul | curva b/a*x # cinza; tracejado | curva -b/a*x # cinza; tracejado | ponto c;0 # ouro; grosso; nome F₂ | ponto -c;0 # ouro; grosso; nome F₁ | ponto a*cosh(t);b*sinh(t) # branco | seg c;0;a*cosh(t);b*sinh(t) # rosa | seg -c;0;a*cosh(t);b*sinh(t) # laranja | fala {hypot(a*cosh(t)+c,b*sinh(t))|2} − {hypot(a*cosh(t)-c,b*sinh(t))|2} = 3,6, sempre.
? Quais as assíntotas de $\frac{x^2}{16}-\frac{y^2}{9}=1$?
- Use $\pm\frac ba$. :: a=4,\ b=3
* $y=\pm\frac34x$
! sqrt(9)/sqrt(16) = 0.75
`;
