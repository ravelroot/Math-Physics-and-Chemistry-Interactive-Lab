export default String.raw`
# Cálculo de várias variáveis e vetorial | avancado
> Quando a função depende de várias coisas ao mesmo tempo: relevo, temperatura, campo elétrico.

## Derivadas parciais
Mexa numa variável e deixe a outra parada. A superfície é cortada por um plano, e a derivada parcial é a inclinação daquele corte.
$ \frac{\partial f}{\partial x}=\lim_{h\to0}\frac{f(x+h,\,y)-f(x,\,y)}{h}
%% alcance 9 | cam 0.9;0.5 | mover b;0.6;-2.2;2.2;0.05;Corte em y | graf 1.4*exp(-(x^2+y^2)/3)+0.25*x;-2.6;2.6;-2.6;2.6;34 # luz 0.75 | curva u;b;1.4*exp(-(u^2+b^2)/3)+0.25*u+0.02;-2.6;2.6 # ouro; grosso | seta 1;b;1.4*exp(-(1+b^2)/3)+0.25;2.2;b;1.4*exp(-(1+b^2)/3)+0.25+1.2*(0.25-1.4*2/3*exp(-(1+b^2)/3)) # laranja; grosso | fala Com y parado em {b|2}, a curva amarela tem inclinação {0.25-1.4*2/3*exp(-(1+b^2)/3)|3} no ponto x = 1.
? Calcule $\frac{\partial f}{\partial x}$ e $\frac{\partial f}{\partial y}$ de $f=x^2y+3y$.
- Com $y$ parado. :: \frac{\partial f}{\partial x}=2xy
- Com $x$ parado. :: \frac{\partial f}{\partial y}=x^2+3
* $2xy$ e $x^2+3$
! der(x,2,x^2*5+15) = 20

## Gradiente
O gradiente junta as derivadas parciais num vetor que aponta para a **subida mais íngreme**. Ele é sempre perpendicular às curvas de nível.
~ Quem treina uma rede neural anda contra o gradiente do erro, morro abaixo.
$ \nabla f=\left(\frac{\partial f}{\partial x},\,\frac{\partial f}{\partial y}\right)
% x -4;4 | y -2.2;2.2 | eq | tempo k;0;6.2832;9 | campo x/2;2*y/2 # escuro | implicita x^2/4+y^2-0.4 # cinza; fino | implicita x^2/4+y^2-1.2 # cinza; fino | implicita x^2/4+y^2-2.6 # cinza; fino | ponto 1.8*cos(k);1.1*sin(k) # ouro; grosso | seta 1.8*cos(k);1.1*sin(k);1.8*cos(k)+0.9*cos(k)*0.7;1.1*sin(k)+2.2*sin(k)*0.7 # laranja; grosso; nome gradiente | fala A seta laranja cruza as curvas de nível em ângulo reto e aponta para onde a função cresce mais rápido.
? Ache o gradiente de $f=x^2+3xy$ em $(1;\,2)$.
- Derivadas parciais. :: (2x+3y,\ 3x)
- Substitua. :: (8,\ 3)
* $(8,\,3)$
! 2*1+3*2 = 8

## Integrais múltiplas
A integral dupla soma colunas finas sobre uma região e dá volume. Trocar para coordenadas polares simplifica regiões redondas, mas exige o fator $r$.
$ V=\iint_R f(x,y)\,dA
$ dA=r\,dr\,d\theta
%% alcance 9 | cam 0.8;0.55 | mover n;6;2;14;1;Colunas por lado | cada i;0;n-1 > cada j;0;n-1 > caixa -2+(i+0.5)*4/n;-2+(j+0.5)*4/n;(2.2-0.25*((-2+(i+0.5)*4/n)^2+(-2+(j+0.5)*4/n)^2))/2;3.8/n;3.8/n;2.2-0.25*((-2+(i+0.5)*4/n)^2+(-2+(j+0.5)*4/n)^2) # azul | fala Com {n^2|0} colunas, o volume dá {sum(i,0,n-1,sum(j,0,n-1,(2.2-0.25*((-2+(i+0.5)*4/n)^2+(-2+(j+0.5)*4/n)^2))*16/n^2))|3}. O exato é 24,533.
? Calcule $\int_0^1\int_0^2 xy\,dy\,dx$.
- Primeiro em $y$. :: x\cdot\frac{4}{2}=2x
- Depois em $x$. :: \int_0^12x\,dx=1
* 1
! integral(x,0,1,2*x) = 1

## Divergente e rotacional
O **divergente** mede se um campo nasce ou some num ponto, como uma torneira ou um ralo. O **rotacional** mede se ele gira, como um redemoinho.
$ \nabla\cdot\vec F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}
$ (\nabla\times\vec F)_z=\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}
% x -4;4 | y -2.2;2.2 | eq | mover a;1;-1;1;0.05;Fonte ou ralo | mover b;0.4;-1;1;0.05;Giro | tempo t;0;2.4;5 | campo a*x-b*y;b*x+a*y # azul | circ 0;0;1 # cinza; tracejado | cada k;0;15 > ponto (a>0.02 ? 0.3+0.14*(k%2) : a<-0.02 ? 2.9-0.6*(k%2) : 0.8+0.7*(k%2))*exp(a*t)*cos(k*tau/16+b*t);(a>0.02 ? 0.3+0.14*(k%2) : a<-0.02 ? 2.9-0.6*(k%2) : 0.8+0.7*(k%2))*exp(a*t)*sin(k*tau/16+b*t) # ouro | fala Divergente {2*a|2}: {a>0.02 ? "os pontos fogem do centro." : a<-0.02 ? "os pontos caem no centro." : "nada nasce nem some."} Rotacional {2*b|2}: {abs(b)<0.02 ? "não gira." : b>0 ? "gira no sentido anti-horário." : "gira no sentido horário."}
? Calcule o divergente de $\vec F=(x^2,\ xy)$.
- Derive cada componente na sua direção. :: 2x+x=3x
* $3x$
! der(x,2,x^2)+2 = 6

## Teoremas de Green, Stokes e Gauss
Todos dizem a mesma coisa: **somar o que acontece por dentro é igual a medir o que passa pela borda**. O teorema fundamental do cálculo é a versão de uma dimensão.
$ \oint_{\partial S}\vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot d\vec S
$ \oiint_{\partial V}\vec F\cdot d\vec S=\iiint_V(\nabla\cdot\vec F)\,dV
% x -3.4;3.4 | y -1.9;1.9 | eq | eixos nao | mover n;3;1;8;1;Divisões | cada i;0;n-1 > cada j;0;n-1 > arco -1.6+(i+0.5)*3.2/n;-1.6+(j+0.5)*3.2/n;1.1/n;0.4;5.6 # azul | cada i;0;n-1 > cada j;0;n-1 > seta -1.6+(i+0.5)*3.2/n+1.1/n*cos(5.3);-1.6+(j+0.5)*3.2/n+1.1/n*sin(5.3);-1.6+(i+0.5)*3.2/n+1.1/n*cos(5.75);-1.6+(j+0.5)*3.2/n+1.1/n*sin(5.75) # azul; fino | seta -1.6;-1.7;1.6;-1.7 # ouro; grosso | seta 1.7;-1.6;1.7;1.6 # ouro; grosso | seta 1.6;1.7;-1.6;1.7 # ouro; grosso | seta -1.7;1.6;-1.7;-1.6 # ouro; grosso | fala Nas divisas internas, cada giro cancela o do vizinho. Só sobra o contorno. São {n^2|0} giros pequenos e uma volta grande.
? Use Green para achar $\oint(-y\,dx+x\,dy)$ num círculo de raio 3.
- O rotacional é constante. :: 1-(-1)=2
- Multiplique pela área. :: 2\cdot9\pi=18\pi
* $18\pi$
! 2*pi*3^2 = 18*pi
`;
