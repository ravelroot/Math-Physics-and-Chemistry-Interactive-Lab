export default String.raw`
# Circunferência e círculo | basico
> Todos os pontos à mesma distância do centro. Dessa frase sai tudo.

## Comprimento e o número pi
Desenrole qualquer círculo: a volta mede sempre um pouco mais de 3 diâmetros. Essa razão é o $\pi$, o mesmo para uma moeda e para um planeta.
$ C=2\pi r
% x -1;14.5 | y -0.6;4.4 | eq | eixos nao | tempo t;0;1;6 | var r;1.6 | seg 1.6;0;1.6+tau*r*t;0 # laranja; grosso | circ 1.6+tau*r*t;r;r # azul | seg 1.6+tau*r*t;r;1.6+tau*r*t-r*sin(tau*t);r-r*cos(tau*t) # ouro; grosso | ponto 1.6+tau*r*t-r*sin(tau*t);r-r*cos(tau*t) # rosa | cada k;1;3 > seg 1.6+3.2*k;-0.15;1.6+3.2*k;0.15 # claro | cada k;1;3 > texto 1.6+3.2*k-1.6;-0.45;1 diâmetro # claro | fala A roda andou {t|2} volta. Isso são {pi*t|3} diâmetros. Uma volta inteira: 3,1416.
? Uma roda de bicicleta tem 70 cm de diâmetro. Quanto anda em 100 voltas?
- Uma volta. :: \pi\cdot0,70\approx2,199\ \text{m}
- Vezes 100. :: 219,9\ \text{m}
* 220 m
! pi*0.7*100 = 219.9

## Área do círculo
Corte o círculo em fatias e encaixe-as invertidas. Quanto mais fatias, mais parecido com um retângulo de altura $r$ e base igual a meia volta, $\pi r$.
$ A=\pi r^2
% x -2.6;7 | y -1.3;1.4 | eq | eixos nao | mover n;8;4;40;2;Fatias | cada k;0;n-1 > fatia -1.2;0;1;k*tau/n;(k+1)*tau/n # azul | cada k;0;n/2-1 > poli 1+2*k*sin(pi/n);-0.5*cos(pi/n);1+2*(k+1)*sin(pi/n);-0.5*cos(pi/n);1+(2*k+1)*sin(pi/n);0.5*cos(pi/n)+0.0 # azul; cheio | cada k;0;n/2-1 > poli 1+(2*k+1)*sin(pi/n);0.5*cos(pi/n);1+(2*k+3)*sin(pi/n);0.5*cos(pi/n);1+2*(k+1)*sin(pi/n);-0.5*cos(pi/n) # laranja; cheio | texto 2.6;-1;base perto de {n*sin(pi/n)|3} raios # ouro | fala Com {n|0} fatias, a base mede {n*sin(pi/n)|4} raios e a altura quase 1 raio. No limite: πr vezes r.
? Uma pizza de 40 cm de diâmetro tem quantas vezes a área de uma de 20 cm?
- A área cresce com o quadrado do raio. :: \left(\frac{20}{10}\right)^2=4
* 4 vezes
! 20^2/10^2 = 4

## Setor, arco e segmento circular
Um setor é uma fatia: a área e o arco são a mesma fração da volta que o ângulo. O segmento circular é o setor menos o triângulo.
$ s=r\theta,\qquad A_{\text{setor}}=\frac{r^2\theta}{2}
$ A_{\text{seg}}=\frac{r^2}{2}(\theta-\operatorname{sen}\theta)
% x -3;3 | y -1.4;1.4 | eq | eixos nao | mover t;80;10;350;1;Ângulo;° | circ 0;0;1.2 # cinza | fatia 0;0;1.2;0;t*pi/180 # azul | arco 0;0;1.2;0;t*pi/180 # ouro; grosso | seg 1.2;0;1.2*cosd(t);1.2*sind(t) # laranja | fala {t|0}° são {100*t/360|1}% da volta. Com raio 10: arco {10*t*pi/180|2}, setor {50*t*pi/180|2} e segmento {50*(t*pi/180-sind(t))|2}.
? Um limpador de para-brisa de 50 cm varre 120°. Que área ele limpa?
- Um terço do círculo. :: \frac{\pi\cdot50^2}{3}\approx2618
* 2.618 cm²
! pi*50^2/3 = 2618

## Ângulos na circunferência
O ângulo **inscrito** vale metade do central que vê o mesmo arco. E não muda se o vértice andar pela circunferência. Se a corda for o diâmetro, o ângulo é sempre reto.
$ \hat{\text{inscrito}}=\frac{\hat{\text{central}}}{2}
% x -3;3 | y -1.4;1.5 | eq | eixos nao | mover t;90;60;220;1;Posição do vértice;° | mover c;100;40;180;1;Ângulo central;° | circ 0;0;1.2 # cinza | var a1;270-c/2 | var a2;270+c/2 | seg 0;0;1.2*cosd(a1);1.2*sind(a1) # laranja | seg 0;0;1.2*cosd(a2);1.2*sind(a2) # laranja | arco 0;0;0.3;a1*pi/180;a2*pi/180 # laranja; nome {c|0}° | var v;clamp(t,a2-360+8,a1-8) | seg 1.2*cosd(v);1.2*sind(v);1.2*cosd(a1);1.2*sind(a1) # azul; grosso | seg 1.2*cosd(v);1.2*sind(v);1.2*cosd(a2);1.2*sind(a2) # azul; grosso | ponto 1.2*cosd(v);1.2*sind(v) # ouro; grosso; nome {c/2|1}° | fala Mova o vértice: o ângulo inscrito fica em {c/2|1}°, metade de {c|0}°.
? Um triângulo inscrito num círculo tem o diâmetro como lado e outro lado de 6. O raio é 5. Quanto mede o terceiro lado?
- O ângulo oposto ao diâmetro é reto. :: \sqrt{10^2-6^2}
* 8
! sqrt(100-36) = 8

## Potência de ponto e tangentes
Todas as retas por um ponto P cortam o círculo de modo que o produto das distâncias é o mesmo. A tangente é o caso em que os dois cortes se juntam.
$ PA\cdot PB=PC\cdot PD=PT^2
% x -2.6;4 | y -1.6;1.6 | eq | eixos nao | mover t;12;-23;23;0.5;Inclinação da reta;° | circ 0;0;1.2 # azul | var px;3 | var b;px*cosd(t) | var q;b^2-(9-1.44) | var d1;b-sqrt(max(0,q)) | var d2;b+sqrt(max(0,q)) | seg 3;0;3-3.9*cosd(t);3.9*sind(t) # laranja | ponto 3;0 # ouro; nome P | ponto 3-d1*cosd(t);d1*sind(t) # rosa; nome A | ponto 3-d2*cosd(t);d2*sind(t) # rosa; nome B | seg 3;0;0.48;1.1 # cinza; tracejado | fala PA = {d1|3} e PB = {d2|3}. O produto dá {d1*d2|3}, igual para qualquer reta.
? De um ponto a 13 cm do centro de um círculo de raio 5 traça-se a tangente. Qual o comprimento?
- O raio é perpendicular à tangente. :: \sqrt{169-25}
* 12 cm
! sqrt(13^2-5^2) = 12
`;
