export default String.raw`
# Variedades e geometria moderna | avancado
> Espaços curvos que, de perto, parecem planos.

## Mapas e atlas
Uma **variedade** é um espaço que se cobre com mapas planos, como a Terra num atlas. Onde os mapas se sobrepõem, há uma regra para passar de um ao outro.
$ \varphi_j\circ\varphi_i^{-1}:\mathbb R^n\to\mathbb R^n
%% alcance 6 | cam 0.7;0.4 | mover a;0;0;360;5;Mover o mapa;° | sup 1.6*cos(u)*cos(v);1.6*sin(u)*cos(v);1.6*sin(v);0;tau;-pi/2;pi/2;30;16 # azul; luz 0.35 | sup 1.63*cos(u)*cos(v);1.63*sin(u)*cos(v);1.63*sin(v);-0.7;0.7;-0.5;0.8;12;12 # laranja; luz 0.75 | sup 1.65*cos(u)*cos(v);1.65*sin(u)*cos(v);1.65*sin(v);0.3+a*pi/180;1.6+a*pi/180;-0.3;1;12;12 # ouro; luz 0.65 | fala Cada pedaço é um mapa. Nenhum mapa plano sozinho cobre a esfera toda.
? Quantos mapas, no mínimo, cobrem uma esfera?
- Um a partir de cada polo. :: 2
* 2
! 1+1 = 2

## Formas diferenciais e Stokes
Um só teorema contém o fundamental do cálculo, Green, Stokes e Gauss: somar a derivada por dentro é somar a função na borda.
$ \int_Md\omega=\int_{\partial M}\omega
% x -4;4 | y -2.4;2.4 | eq | eixos nao | mover n;5;1;10;1;Divisões | tempo t;0;1;2 | cada i;0;9 > cada j;0;9 > ret -2+(i+0.5)*4/n;-2+(j+0.5)*4/n;4/n*0.86;4/n*0.86 # laranja; se i<n&&j<n | seta -2;-2;-2+4*t;-2 # ouro; grosso | seta 2;-2;2;-2+4*t # ouro; grosso | seta 2;2;2-4*t;2 # ouro; grosso | seta -2;2;-2;2-4*t # ouro; grosso | fala Voltinhas vizinhas têm lados que se cancelam. Só sobra a borda dourada, por mais fina que seja a divisão.
? $\oint(-y\,dx+x\,dy)$ num quadrado de lado 4 dá quanto?
- $d\omega=2\,dx\wedge dy$. :: 2\cdot16
* 32
! 2*16 = 32

## Gauss-Bonnet
Some toda a curvatura de uma superfície fechada: o total só depende do **número de buracos**. Amassar não muda nada.
$ \int_SK\,dA=2\pi\chi=4\pi(1-g)
%% alcance 6.6 | cam 0.7;0.5 | mover r;0.5;0.2;0.9;0.02;Grossura do anel | escolha s;1;Superfície;0=Esfera,1=Toro | sup s==1 ? (1.3+r*cos(v))*cos(u) : 1.5*cos(u)*cos(v/2)*(1+0.3*r*sin(3*u));s==1 ? (1.3+r*cos(v))*sin(u) : 1.5*sin(u)*cos(v/2)*(1+0.3*r*sin(3*u));s==1 ? r*sin(v) : 1.5*sin(v/2);0;tau;-pi;pi;48;28 # azul | fala {s==1 ? "Toro: fora a curvatura é positiva, dentro é negativa, e a soma dá zero." : "Esfera, mesmo amassada: a soma dá sempre 4π = 12,57."}
? Qual a curvatura total de uma superfície com 2 buracos?
- $g=2$. :: 4\pi(1-2)
* $-4\pi$
! 4*pi*(1-2) = -12.566

## Fibrados e aplicações na física
Em cada ponto da variedade mora um espaço próprio, como fios num tapete. As forças da natureza são curvaturas de fibrados. A faixa de Möbius é o exemplo mais simples.
$ F=dA+A\wedge A
%% alcance 6.6 | cam 0.7;0.5 | mover k;1;0;4;1;Meias voltas | tempo t;0;6.2832;6 | sup (1.6+v*cos(k*u/2))*cos(u);(1.6+v*cos(k*u/2))*sin(u);v*sin(k*u/2);0;tau;-0.55;0.55;72;8 # azul | cada j;0;23 > seg (1.6-0.6*cos(k*j*0.1309))*cos(j*0.2618);(1.6-0.6*cos(k*j*0.1309))*sin(j*0.2618);-0.6*sin(k*j*0.1309);(1.6+0.6*cos(k*j*0.1309))*cos(j*0.2618);(1.6+0.6*cos(k*j*0.1309))*sin(j*0.2618);0.6*sin(k*j*0.1309) # laranja | bola (1.6+0.5*cos(k*t/2))*cos(t);(1.6+0.5*cos(k*t/2))*sin(t);0.5*sin(k*t/2);0.1 # ouro | fala {k%2==0 ? "Número par de meias voltas: o fio volta igual. Tem dois lados." : "Número ímpar: depois de uma volta, o fio chega virado. Tem um lado só."}
? A faixa de Möbius é orientável?
- Dar a volta inverte o lado. :: \text{um lado só}
* Não
`;
