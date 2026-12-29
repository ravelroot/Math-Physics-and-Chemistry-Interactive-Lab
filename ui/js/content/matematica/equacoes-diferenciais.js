export default String.raw`
# Equações diferenciais | avancado
> A natureza não diz onde as coisas estão, diz como elas mudam. A equação diferencial descobre o resto.

## Campo de direções
Uma equação $y'=f(x,y)$ dá a inclinação em cada ponto do plano. A solução é uma curva que segue as setas. Cada ponto de partida escolhe uma curva diferente.
$ \frac{dy}{dx}=f(x,y)
% x -4;4 | y -3;3 | mover c;1;-2.5;2.5;0.1;Altura inicial em x = −4 | campo 1;x*0.5-y*0.6 # escuro | edo y;c;0.5*(t-4)-0.6*y;8;t-4;y # ouro | ponto -4;c # laranja; grosso | fala Todas as curvas seguem as setas. Começando em {c|1}, a solução é levada para a mesma tendência das outras.
? Verifique que $y=e^{2x}$ resolve $y'=2y$.
- Derive. :: y'=2e^{2x}
- Compare com $2y$. :: 2e^{2x}=2y
* Resolve

## Variáveis separáveis e crescimento
Junte tudo de $y$ de um lado e tudo de $x$ do outro, e integre os dois. Se a taxa é proporcional à quantidade, a solução é exponencial.
Com espaço limitado, o crescimento freia e forma um S: é a **curva logística**.
$ \frac{dy}{dt}=ky\Rightarrow y=y_0e^{kt}
$ \frac{dP}{dt}=rP\left(1-\frac PK\right)
% x 0;20 | y 0;130 | eixos Tempo;População | mover r;0.6;0.1;1.2;0.05;Taxa de crescimento | mover K;100;40;120;5;Capacidade do ambiente | curva min(140,5*exp(r*x));0;20 # cinza; tracejado; nome sem limite | curva K/(1+(K/5-1)*exp(-r*x));0;20 # azul; nome com limite | horiz K # ouro; tracejado | ponto ln(K/5-1)/r;K/2 # laranja; nome crescimento máximo | fala Com capacidade {K|0}, a população cresce mais rápido quando chega à metade, {K/2|0}.
? Um material radioativo tem taxa $k=-0,1$ por dia. Quanto sobra de 80 g em 10 dias?
- Use a solução. :: 80e^{-1}
* 29,4 g
! 80*exp(-1) = 29.43

## Equação linear de segunda ordem
Massa, mola e atrito, ou circuito com bobina, capacitor e resistor, obedecem à mesma equação. O tamanho do atrito decide se o sistema balança, volta devagar ou volta o mais rápido possível.
$ m\ddot x+c\dot x+kx=0
$ \Delta=c^2-4mk
% x 0;20 | y -1.15;1.25 | eixos Tempo;Posição | mover c;0.3;0;4;0.05;Atrito c | edo x,v;1;0;v;-x-c*v;20;t;x # azul; nome posição | curva exp(-c*x/2);0;20 # ouro; tracejado; se c<1.95 | fala {c<0.03 ? "Sem atrito: balança para sempre." : c<1.97 ? "Subamortecido: balança e vai parando." : c<2.05 ? "Crítico: volta o mais rápido possível sem passar do ponto." : "Superamortecido: volta devagar, sem balançar."}
? Resolva $y''-5y'+6y=0$.
- Troque por uma equação comum. :: \lambda^2-5\lambda+6=0
- Raízes. :: \lambda=2,\ \lambda=3
* $y=C_1e^{2x}+C_2e^{3x}$
! 3^2-5*3+6 = 0

## Sistemas e plano de fase
Duas quantidades que se influenciam formam um sistema. Coelhos alimentam raposas, raposas reduzem coelhos, e as duas populações giram num ciclo.
$ \dot x=ax-bxy,\qquad \dot y=-cy+dxy
% x 0;6 | y 0;4 | eixos Presas;Predadores | mover s;3;1.2;4.5;0.1;Presas no começo | tempo T;0.1;30;14 | campo x-x*y;-y+0.5*x*y # escuro | edo x,y;s;1;x-x*y;-y+0.5*x*y;30;x;y # cinza; fino | edo x,y;s;1;x-x*y;-y+0.5*x*y;T;x;y # azul; cheio | ponto 2;1 # ouro; nome equilíbrio | fala Muitas presas fazem os predadores crescerem. Muitos predadores derrubam as presas, e o ciclo recomeça.
? Ache o equilíbrio não nulo de $\dot x=2x-xy$ e $\dot y=-3y+xy$.
- Iguale a zero e divida. :: 2-y=0,\quad -3+x=0
* $x=3,\ y=2$
! 2*3-3*2 = 0

## Equações diferenciais parciais
Quando a grandeza varia no espaço e no tempo, entram derivadas parciais. As três clássicas: **calor** espalha, **onda** viaja, **Laplace** descreve o equilíbrio.
$ \frac{\partial u}{\partial t}=\alpha\frac{\partial^2u}{\partial x^2}
$ \frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}
$ \nabla^2u=0
% x -5;5 | y -0.2;2.2 | eixos Posição na barra;Temperatura | tempo t;0.03;4;8 | curva 1/sqrt(4*pi*0.03)*exp(-x^2/0.12) # cinza; tracejado; nome começo | curva 1/sqrt(4*pi*t)*exp(-x^2/(4*t)) # laranja; nome agora | area 1/sqrt(4*pi*t)*exp(-x^2/(4*t));-5;5 # laranja | fala O calor concentrado se espalha. O pico cai, a base alarga e a área, que é o calor total, não muda.
? Verifique que $u=e^{-t}\operatorname{sen}x$ resolve $u_t=u_{xx}$.
- Derive no tempo. :: u_t=-e^{-t}\operatorname{sen}x
- Derive duas vezes no espaço. :: u_{xx}=-e^{-t}\operatorname{sen}x
* São iguais, então resolve
`;
