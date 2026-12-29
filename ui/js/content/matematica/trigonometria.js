export default String.raw`
# Trigonometria | intermediario
> A ponte entre ângulos e distâncias. Com ela se mede o que não dá para alcançar.

## Seno, cosseno e tangente no triângulo
Em todo triângulo retângulo com o mesmo ângulo, as razões entre os lados são iguais, não importa o tamanho. Essas razões ganharam nome.
$ \operatorname{sen}\theta=\frac{\text{oposto}}{\text{hipotenusa}}\quad \cos\theta=\frac{\text{adjacente}}{\text{hipotenusa}}\quad \tan\theta=\frac{\text{oposto}}{\text{adjacente}}
% x -0.8;11 | y -0.8;5 | eq | eixos nao | mover t;35;10;60;1;Ângulo;° | mover h;5;2;5.5;0.1;Hipotenusa | poli 2;0;2+h*cosd(t);0;2+h*cosd(t);h*sind(t) # azul; cheio | arco 2;0;0.8;0;t*pi/180 # ouro; nome {t|0}° | seg 2+h*cosd(t);0;2+h*cosd(t);h*sind(t) # laranja; grosso; nome {h*sind(t)|2} | seg 2;0;2+h*cosd(t);0 # rosa; grosso | texto 2+h*cosd(t)/2;-0.45;{h*cosd(t)|2} # rosa | texto 9;3.6;sen = {sind(t)|3} # laranja; grosso | texto 9;2.8;cos = {cosd(t)|3} # rosa; grosso | texto 9;2;tan = {tand(t)|3} # ouro; grosso | fala Mude só o tamanho: os lados mudam, mas seno, cosseno e tangente ficam iguais.
? Uma escada de 6 m faz 60° com o chão. A que altura ela encosta na parede?
- A altura é o cateto oposto. :: h=6\cdot\operatorname{sen}60°
- Calcule. :: 6\cdot0,866=5,20
* 5,20 m
! 6*sind(60) = 5.196

## Círculo trigonométrico
Num círculo de raio 1, o cosseno é a posição horizontal do ponto e o seno é a vertical. Assim o seno e o cosseno passam a valer para qualquer ângulo, até negativo.
Pitágoras vira a **relação fundamental**.
$ \operatorname{sen}^2\theta+\cos^2\theta=1
% x -2.4;2.4 | y -1.25;1.25 | eq | tempo t;0;360;10 | circ 0;0;1 # claro | seg 0;0;cosd(t);0 # rosa; grosso | seg cosd(t);0;cosd(t);sind(t) # laranja; grosso | seg 0;0;cosd(t);sind(t) # branco | arco 0;0;0.22;0;t*pi/180 # ouro | ponto cosd(t);sind(t) # ouro; nome {t|0}° | texto 1.8;0.4;sen {sind(t)|2} # laranja; grosso | texto 1.8;0.1;cos {cosd(t)|2} # rosa; grosso | fala A {t|0}°, o cosseno é {cosd(t)|3} e o seno é {sind(t)|3}. A soma dos quadrados dá sempre 1.
? Se $\operatorname{sen}\theta=0,6$ no primeiro quadrante, quanto vale $\cos\theta$?
- Use a relação fundamental. :: \cos^2\theta=1-0,36=0,64
- No primeiro quadrante é positivo. :: \cos\theta=0,8
* 0,8
! sqrt(1-0.6^2) = 0.8

## Radianos
Um radiano é o ângulo cujo arco tem o mesmo comprimento do raio. A volta inteira tem $2\pi$ radianos, porque o raio cabe $2\pi$ vezes no contorno.
$ 180°=\pi\ \text{rad},\qquad s=r\theta
% x -2.6;2.6 | y -1.35;1.35 | eq | eixos nao | mover t;1;0;6.28;0.02;Ângulo;rad | circ 0;0;1.1 # cinza | arco 0;0;1.1;0;t # ouro; grosso | seg 0;0;1.1;0 # azul; grosso | seg 0;0;1.1*cos(t);1.1*sin(t) # azul; grosso | texto 2;0.4;{t|2} rad # ouro; grosso | texto 2;0;{t*180/pi|1}° # claro; grosso | fala O arco amarelo mede {t|2} vezes o raio azul. {abs(t-1)<0.03 ? "Este é exatamente 1 radiano, perto de 57,3°." : abs(t-pi)<0.03 ? "Meia volta: pi radianos." : ""}
? Uma roda de 30 cm de raio gira 2,5 rad. Quanto o carro anda?
- Use $s=r\theta$. :: 0,30\cdot2,5=0,75
* 75 cm
! 0.3*2.5 = 0.75

## Gráficos do seno e do cosseno
Desenrole o círculo e apareça a onda. A **amplitude** diz a altura, a **frequência** diz quantas ondas cabem, e a **fase** desloca para o lado.
$ y=A\operatorname{sen}(\omega x+\varphi),\qquad T=\frac{2\pi}{\omega}
% x -1;13 | y -3.2;3.2 | mover w;1;0.3;4;0.05;Frequência ω | mover A;2;0.2;3;0.1;Amplitude A | mover f;0;-3.1;3.1;0.1;Fase φ | curva sin(x) # cinza; tracejado; nome sen x | curva A*sin(w*x+f) # azul; nome onda | seg (pi/2-f)/w;A;(pi/2-f)/w+tau/w;A # ouro | fala Uma onda completa ocupa {tau/w|2} na horizontal. A altura vai de {-A|1} a {A|1}.
? Qual o período de $y=3\operatorname{sen}(4x)$?
- Divida $2\pi$ pela frequência. :: T=\frac{2\pi}{4}=\frac\pi2
* $\frac\pi2$
! tau/4 = pi/2

## Identidades e soma de arcos
O seno da soma **não** é a soma dos senos. As fórmulas certas saem de girar um ponto duas vezes.
$ \operatorname{sen}(a+b)=\operatorname{sen}a\cos b+\operatorname{sen}b\cos a
$ \cos(a+b)=\cos a\cos b-\operatorname{sen}a\operatorname{sen}b
$ \operatorname{sen}2a=2\operatorname{sen}a\cos a
% x -2.2;2.2 | y -0.3;1.2 | eq | eixos nao | mover a;35;5;60;1;Primeiro giro;° | mover b;25;5;60;1;Segundo giro;° | arco 0;0;1;0;pi # escuro | seg 0;0;1;0 # claro | seg 0;0;cosd(a);sind(a) # azul | seg 0;0;cosd(a+b);sind(a+b) # ouro; grosso | fatia 0;0;0.35;0;a*pi/180 # azul; nome {a|0}° | fatia 0;0;0.5;a*pi/180;(a+b)*pi/180 # laranja; nome {b|0}° | seg cosd(a+b);0;cosd(a+b);sind(a+b) # rosa; grosso | fala sen {a+b|0}° = {sind(a+b)|3}. Somar os senos daria {sind(a)+sind(b)|3}, que é errado.
? Calcule $\operatorname{sen}75°$ de forma exata.
- Escreva $75=45+30$. :: \operatorname{sen}45\cos30+\operatorname{sen}30\cos45
- Substitua. :: \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac12\cdot\frac{\sqrt2}{2}=\frac{\sqrt6+\sqrt2}{4}
* $\frac{\sqrt6+\sqrt2}{4}\approx0,966$
! sind(75) = (sqrt(6)+sqrt(2))/4

## Lei dos senos e lei dos cossenos
Servem para triângulos sem ângulo reto. A dos cossenos é Pitágoras com uma correção, que some quando o ângulo é de 90°.
$ \frac{a}{\operatorname{sen}A}=\frac{b}{\operatorname{sen}B}=\frac{c}{\operatorname{sen}C}
$ a^2=b^2+c^2-2bc\cos A
% x -2;9 | y -0.8;4.6 | eq | eixos nao | mover t;60;15;165;1;Ângulo A;° | mover b;4;1;5;0.1;Lado b | mover c;5;1;6;0.1;Lado c | poli 1;0;1+c;0;1+b*cosd(t);b*sind(t) # azul; cheio | arco 1;0;0.7;0;t*pi/180 # ouro; nome {t|0}° | seg 1+c;0;1+b*cosd(t);b*sind(t) # laranja; grosso; nome a = {sqrt(b^2+c^2-2*b*c*cosd(t))|2} | fala b² + c² = {b^2+c^2|2}. A correção é {-2*b*c*cosd(t)|2}. {abs(t-90)<1 ? "A 90° ela some e sobra Pitágoras." : t<90 ? "Ângulo agudo encurta o lado a." : "Ângulo obtuso estica o lado a."}
? Dois lados de 7 e 10 formam 60°. Quanto mede o terceiro?
- Aplique a lei dos cossenos. :: a^2=49+100-2\cdot7\cdot10\cdot0,5=79
- Tire a raiz. :: a\approx8,89
* 8,89
! sqrt(79) = 8.888
`;
