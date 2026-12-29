export default String.raw`
# Números complexos | intermediario
> Quando a reta não basta, os números ganham um plano. A raiz de −1 é só um giro de 90°.

## A unidade imaginária e a forma algébrica
Nenhum número real ao quadrado dá −1. Criou-se então o $i$, com $i^2=-1$. Um complexo tem parte real e parte imaginária e vira um ponto no plano.
$ z=a+bi,\qquad i^2=-1
$ |z|=\sqrt{a^2+b^2},\qquad \bar z=a-bi
% x -6;6 | y -4;4 | eq | eixos Real;Imaginário | mover a;3;-5;5;0.1;Parte real | mover b;2;-3.5;3.5;0.1;Parte imaginária | seta 0;0;a;b # azul; grosso | ponto a;b # azul; nome {a|1} {b|+1}i | ponto a;-b # laranja; nome conjugado | seg a;b;a;-b # cinza; tracejado | fala A distância até a origem é {hypot(a,b)|2}. Multiplicar pelo conjugado dá {a^2+b^2|2}, sempre real.
? Calcule $(3+2i)(1-4i)$.
- Distribua. :: 3-12i+2i-8i^2
- Troque $i^2$ por −1. :: 3-10i+8
* $11-10i$
! 3*1-2*(-4) = 11

## Multiplicar é girar
Na forma polar, um complexo é uma distância e um ângulo. Ao multiplicar, as distâncias se multiplicam e os ângulos se **somam**.
Multiplicar por $i$ gira 90°. Duas vezes gira 180°, que é multiplicar por −1.
$ z=r(\cos\theta+i\operatorname{sen}\theta)
$ z_1z_2=r_1r_2\,[\cos(\theta_1+\theta_2)+i\operatorname{sen}(\theta_1+\theta_2)]
% x -5;5 | y -3;3 | eq | mover t;50;0;330;5;Ângulo de w;° | mover r;1.3;0.5;1.6;0.05;Tamanho de w | seta 0;0;1.8*cosd(30);1.8*sind(30) # azul; grosso; nome z | seta 0;0;r*cosd(t);r*sind(t) # laranja; grosso; nome w | seta 0;0;1.8*r*cosd(30+t);1.8*r*sind(30+t) # ouro; grosso; nome z · w | arco 0;0;0.7;0;pi/6 # azul | arco 0;0;0.7;pi/6;pi/6+t*pi/180 # laranja | fala z tem ângulo 30° e w tem {t|0}°. O produto fica a {30+t|0}°, com tamanho 1,8 × {r|2} = {1.8*r|2}.
? Escreva $1+i$ na forma polar.
- Módulo. :: r=\sqrt2
- Ângulo. :: \theta=45°
* $\sqrt2\,(\cos45°+i\operatorname{sen}45°)$
! sqrt(2)*cosd(45) = 1

## Potências e raízes: fórmula de De Moivre
Elevar a $n$ multiplica o ângulo por $n$. As $n$ raízes de um número ficam num **polígono regular**.
$ z^n=r^n[\cos(n\theta)+i\operatorname{sen}(n\theta)]
$ z_k=\sqrt[n]{r}\,\Bigl[\cos\tfrac{\theta+2k\pi}{n}+i\operatorname{sen}\tfrac{\theta+2k\pi}{n}\Bigr]
% x -2.6;2.6 | y -1.4;1.4 | eq | mover n;5;2;12;1;Raízes de ordem n | circ 0;0;1 # cinza | regular 0;0;1;n;0 # azul; cheio; se n>2 | cada k;0;n-1 > seta 0;0;cos(k*tau/n);sin(k*tau/n) # laranja | cada k;0;n-1 > ponto cos(k*tau/n);sin(k*tau/n) # ouro | fala As {n|0} raízes de ordem {n|0} do número 1 dividem o círculo em fatias de {360/n|1}°.
? Calcule $(1+i)^8$.
- Forma polar: $\sqrt2$ e 45°. :: (\sqrt2)^8=16,\quad 8\cdot45°=360°
- Volta completa. :: 16(\cos0+i\operatorname{sen}0)
* 16
! sqrt(2)^8*cosd(360) = 16

## Fórmula de Euler
A exponencial de um número imaginário não cresce: **gira**. Com $\theta=\pi$, meia volta, aparece a igualdade que junta as cinco constantes mais famosas.
$ e^{i\theta}=\cos\theta+i\operatorname{sen}\theta
$ e^{i\pi}+1=0
%% alcance 9 | cam -1.1;0.3 | tempo t;0;18.8496;12 | curva u/3-3;cos(u);sin(u);0;t # ouro; grosso | seta t/3-3;0;0;t/3-3;cos(t);sin(t) # laranja | curva u/3-3;cos(u);-1.6;0;t # azul; tracejado | curva u/3-3;1.9;sin(u);0;t # rosa; tracejado | eixos 3 | fala A hélice é e elevado a iθ. A sombra no chão é o cosseno e a sombra na parede é o seno. Agora θ = {t|2} rad.
? Quanto vale $e^{i\pi/2}$?
- Aplique Euler. :: \cos\frac\pi2+i\operatorname{sen}\frac\pi2=0+i
* $i$
! sin(pi/2) = 1
`;
