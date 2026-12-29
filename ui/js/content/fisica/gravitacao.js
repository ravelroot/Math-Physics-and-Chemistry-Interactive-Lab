export default String.raw`
# Gravitação | basico
> A mesma força que derruba a maçã segura a Lua.

## Lei da gravitação universal
Toda massa puxa toda massa. A força cai com o quadrado da distância: no dobro da distância, um quarto da força.
$ F=G\,\frac{m_1m_2}{d^2},\qquad G=6,67\cdot10^{-11}
% x 0.5;8 | y 0;10.5 | eixos Distância ao centro (raios da Terra);g (m/s²) | mover d;1.6;1;7.5;0.05;Distância | curva 9.8/x^2;1;8 # azul | ponto d;9.8/d^2 # ouro; grosso; nome {9.8/d^2|2} m/s² | fala A {(d-1)*6371|0} km de altura, a gravidade é {9.8/d^2|2} m/s², ou {100/d^2|1}% da que há no chão.
? Qual a gravidade a uma altura igual ao raio da Terra?
- Distância dobra. :: \frac{9,8}{4}
* 2,45 m/s²
! 9.8/4 = 2.45

## Leis de Kepler
Órbitas são **elipses** com o Sol num foco. O planeta varre **áreas iguais em tempos iguais**, então corre quando está perto. E o quadrado do período cresce com o cubo da distância.
$ \frac{T^2}{a^3}=\text{constante}
% x -5;5 | y -2.6;2.6 | eq | eixos nao | mover e;0.55;0;0.75;0.01;Excentricidade | tempo M;0;6.2832;8 | var E;root(z,M-1,M+1,z-e*sin(z)-M) | var b;3*sqrt(1-e^2) | elipse 0;0;3;b # cinza | ponto 3*e;0 # ouro; grosso; nome Sol | cada k;0;7 > poli 3*e;0;3*cos(root(z,k*pi/4-1,k*pi/4+1,z-e*sin(z)-k*pi/4));b*sin(root(z,k*pi/4-1,k*pi/4+1,z-e*sin(z)-k*pi/4));3*cos(root(z,(k+0.5)*pi/4-1,(k+0.5)*pi/4+1,z-e*sin(z)-(k+0.5)*pi/4));b*sin(root(z,(k+0.5)*pi/4-1,(k+0.5)*pi/4+1,z-e*sin(z)-(k+0.5)*pi/4)) # azul; cheio; fino | ponto 3*cos(E);b*sin(E) # laranja; grosso | fala Todas as fatias azuis têm a mesma área e levam o mesmo tempo. Perto do Sol a fatia é curta e larga: o planeta corre.
? Marte está a 1,524 UA. Quanto dura o ano lá?
- Terceira lei com a Terra. :: T=1,524^{3/2}
* 1,88 ano
! 1.524^1.5 = 1.881

## Órbitas e velocidade de escape
Órbita é cair sem nunca acertar o chão. Mais rápido que a velocidade de escape, não volta mais.
$ v_{\text{órb}}=\sqrt{\frac{GM}{r}},\qquad v_{\text{esc}}=\sqrt{\frac{2GM}{r}}
% x -7;7 | y -3.6;3.6 | eq | eixos nao | mover v;8.5;6;12;0.1;Velocidade de lançamento;km/s | tempo T;0.05;26;8 | circ 0;0;1 # azul; cheio; luz 0.8 | edo x,y,a,b;0;1.06;v/7.68/sqrt(1.06)*1.0;0;a;b;-x/max(0.2,hypot(x,y))^3;-y/max(0.2,hypot(x,y))^3;T;x;y # ouro; cheio | fala {v<7.6 ? "Devagar demais: a trajetória cruza o chão." : v<8.0 ? "Órbita quase circular." : v<10.85 ? "Órbita em elipse: vai longe e volta." : "Passou da velocidade de escape: não volta."}
? Qual a velocidade de escape da Terra? ($g=9,8$, $R=6,37\cdot10^6$ m)
- Use $GM=gR^2$. :: v=\sqrt{2gR}
* 11,2 km/s
! sqrt(2*9.8*6.37e6)/1000 = 11.17

## Marés e satélites geoestacionários
A Lua puxa mais o lado da Terra que está perto dela. Essa **diferença** estica o oceano dos dois lados e dá duas marés por dia.
Um satélite a 35.786 km de altura gira junto com a Terra e parece parado no céu.
$ r=\sqrt[3]{\frac{GMT^2}{4\pi^2}}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;6.2832;8 | elipse -1;0;1.75;1.35;t*0 # azul; cheio; luz 0.35 | circ -1;0;1.25 # verde; cheio; luz 0.5 | ponto -1+1.25*cos(t*1);1.25*sin(t*1) # ouro; grosso; nome você | circ 3.9;0;0.35 # claro; cheio; luz 0.8 | texto 3.9;-0.75;Lua # claro | seta 0.9;0;2;0 # laranja | seta -2.9;0;-3.8;0 # laranja | fala Você gira com a Terra e passa pelos dois inchaços. Maré agora: {cos(2*t)>0.5 ? "alta" : cos(2*t)<-0.5 ? "baixa" : "mudando"}.
? Qual o raio da órbita geoestacionária? ($GM=3,986\cdot10^{14}$, $T=86164$ s)
- Aplique. :: r=\sqrt[3]{\frac{3,986\cdot10^{14}\cdot86164^2}{39,48}}
* 42.164 km
! cbrt(3.986e14*86164^2/(4*pi^2))/1000 = 42164
`;
