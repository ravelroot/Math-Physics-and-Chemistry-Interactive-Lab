export default String.raw`
# Posições relativas no espaço | intermediario
> Retas que nunca se encontram e nem são paralelas.

## Retas no espaço
Podem ser **concorrentes**, **paralelas** ou **reversas**. As reversas não se tocam e não cabem num mesmo plano, como um viaduto sobre a avenida.
$ r\parallel s,\quad r\cap s=\{P\},\quad\text{ou reversas}
%% alcance 7 | cam 0.7;0.4 | escolha k;3;Posição;1=Concorrentes,2=Paralelas,3=Reversas | mover h;1;0.3;1.8;0.05;Distância | chao 2.4;-1 | haste -2.4;0;k==1 ? 0 : -h/2;2.4;0;k==1 ? 0 : -h/2;0.06 # azul | haste k==2 ? -2.4 : -1.5;k==2 ? 0 : -1.9;k==1 ? 0 : h/2;k==2 ? 2.4 : 1.5;k==2 ? 0 : 1.9;k==1 ? 0 : h/2;0.06 # laranja | seg 0;0;-h/2;0;0;h/2 # ouro; grosso; se k>1 | ponto 0;0;0 # ouro; se k==1 | fala {k==1 ? "Um ponto em comum: estão num mesmo plano." : k==2 ? "Mesma direção, sem ponto comum." : "Direções diferentes e sem encontro. A linha dourada é a menor distância, " + num(h,2) + "."}
? Num cubo, a aresta de cima da frente e a aresta vertical de trás que não a toca são o quê?
- Não se tocam nem são paralelas. :: \text{sem plano comum}
* Reversas

## Retas e planos
Uma reta pode estar no plano, furá-lo ou ser paralela. É **perpendicular** ao plano se for perpendicular a duas retas concorrentes dele.
$ r\perp\alpha\iff r\perp a\ \text{e}\ r\perp b,\ a\cap b\ne\varnothing
%% alcance 6.6 | cam 0.7;0.35 | mover a;60;0;90;1;Ângulo da reta com o plano;° | poli -2;-2;0;2;-2;0;2;2;0;-2;2;0 # azul; luz 0.55 | haste -1.9*cosd(a);0;-1.9*sind(a);1.9*cosd(a);0;1.9*sind(a);0.05 # laranja | seg 0;0;0;1.9*cosd(a);0;0 # ouro; grosso | seg 1.9*cosd(a);0;1.9*sind(a);1.9*cosd(a);0;0 # cinza; tracejado | ponto 0;0;0 # ouro | fala {a>89 ? "Perpendicular ao plano." : a<1 ? "A reta está contida no plano." : "O ângulo é medido com a sombra dourada da reta no plano."}
? Uma haste de 5 m faz 30° com o chão. Quanto mede a sombra ao meio-dia?
- Projeção. :: 5\cos30°
* 4,33 m
! 5*cosd(30) = 4.33

## Diedros e ângulo entre planos
Dois planos que se cortam formam um **diedro**, como um livro aberto. O ângulo é o das retas perpendiculares à dobra.
$ \cos\theta=\frac{|\vec n_1\cdot\vec n_2|}{\lVert\vec n_1\rVert\lVert\vec n_2\rVert}
%% alcance 6.8 | cam 0.9;0.35 | mover a;70;5;180;1;Abertura;° | poli 0;-1.8;0;2;-1.8;0;2;1.8;0;0;1.8;0 # azul; luz 0.7 | poli 0;-1.8;0;2*cosd(a);-1.8;2*sind(a);2*cosd(a);1.8;2*sind(a);0;1.8;0 # laranja; luz 0.7 | haste 0;-1.8;0;0;1.8;0;0.05 # branco | curva 0.8*cos(u);0;0.8*sin(u);0;a*pi/180+0.01 # ouro; grosso | fala Diedro de {a|0}°. {abs(a-90)<1 ? "Reto, como parede e chão." : a<90 ? "Agudo." : "Obtuso."}
? Qual o ângulo entre os planos $z=0$ e $x+z=0$?
- Normais $(0;0;1)$ e $(1;0;1)$. :: \cos\theta=\frac{1}{\sqrt2}
* 45°
! acosd(1/sqrt(2)) = 45

## Princípio de Cavalieri
Se todas as fatias, à mesma altura, têm a mesma área, os volumes são iguais. Uma pilha de moedas torta tem o mesmo volume.
$ A_1(h)=A_2(h)\ \forall h\ \Rightarrow\ V_1=V_2
%% alcance 7.6 | cam 0.6;0.25 | mover s;0.8;0;1.6;0.05;Quanto entorta | cada k;0;13 > prisma 32;0.8;0.19;0.8;k*0.2-1.4 # azul; se k<0 | cada k;0;13 > sup -1.6+v*0.8*cos(u);v*0.8*sin(u);k*0.2-1.3;0;tau;0;1;24;2 # azul | cada k;0;13 > sup 1.6+s*sin(k*0.45)+v*0.8*cos(u);v*0.8*sin(u);k*0.2-1.3;0;tau;0;1;24;2 # laranja | fala Cada moeda continua com a mesma área e a mesma altura. O volume não muda.
? Um cilindro inclinado tem raio 3 e altura (vertical) 10. Qual o volume?
- Igual ao do reto. :: \pi\cdot9\cdot10
* 282,7
! pi*9*10 = 282.7
`;
