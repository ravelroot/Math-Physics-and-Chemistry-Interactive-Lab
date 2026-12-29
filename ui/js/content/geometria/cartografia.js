export default String.raw`
# Mapas e trigonometria esférica | avancado
> Não dá para achatar uma laranja sem rasgar a casca.

## Latitude, longitude e distância
O caminho mais curto no globo é um arco de **círculo máximo**. No mapa ele parece torto: por isso o avião para o Japão passa pelo Ártico.
$ \cos d=\operatorname{sen}\varphi_1\operatorname{sen}\varphi_2+\cos\varphi_1\cos\varphi_2\cos\Delta\lambda
%% alcance 6.4 | cam 0.9;0.35 | mover a;-23;-80;80;1;Latitude de A;° | mover b;48;-80;80;1;Latitude de B;° | mover l;80;5;170;1;Diferença de longitude;° | var d;acos(clamp(sind(a)*sind(b)+cosd(a)*cosd(b)*cosd(l),-1,1)) | sup 1.7*cos(u)*cos(v);1.7*sin(u)*cos(v);1.7*sin(v);0;tau;-pi/2;pi/2;36;18 # azul; luz 0.5 | curva 1.73*(sin(d*(1-u))*cosd(a)+sin(d*u)*cosd(b)*cosd(l))/sin(d);1.73*sin(d*u)*cosd(b)*sind(l)/sin(d);1.73*(sin(d*(1-u))*sind(a)+sin(d*u)*sind(b))/sin(d);0;1 # ouro; grosso | bola 1.73*cosd(a);0;1.73*sind(a);0.08 # laranja; nome A | bola 1.73*cosd(b)*cosd(l);1.73*cosd(b)*sind(l);1.73*sind(b);0.08 # laranja; nome B | fala Distância {6371*d|0} km pelo círculo máximo.
? Dois pontos no equador separados por 90° de longitude. Qual a distância?
- Um quarto da volta. :: \frac{40.030}{4}
* 10.007 km
! 6371*pi/2 = 10007

## Projeções
**Mercator** guarda os ângulos e incha os polos: a Groenlândia parece a África, mas é 14 vezes menor. Outras guardam a área e entortam as formas.
$ x=\lambda,\qquad y=\ln\tan\left(\frac\pi4+\frac\varphi2\right)
% x -3.4;3.4 | y -2.6;2.6 | eq | eixos nao | mover m;1;0;1;0.01;Da projeção reta (0) à de Mercator (1) | cada k;-6;6 > seg k*0.5;-(1-m)*1.309-m*ln(tan(pi/4+1.309/2));k*0.5;(1-m)*1.309+m*ln(tan(pi/4+1.309/2)) # escuro | cada k;-5;5 > seg -3;(1-m)*k*0.2618+m*ln(tan(pi/4+k*0.1309));3;(1-m)*k*0.2618+m*ln(tan(pi/4+k*0.1309)) # escuro | cada i;-2;2 > cada k;-2;2 > param i*1.2+0.16*cos(u)/max(0.2,cos(k*0.5236));(1-m)*(k*0.5236+0.16*sin(u))+m*ln(tan(pi/4+(k*0.5236+0.16*sin(u))/2));0;tau # laranja; grosso | fala Todos os círculos laranja têm o mesmo tamanho no globo. {m>0.95 ? "Em Mercator continuam redondos, mas incham perto dos polos." : m<0.05 ? "Na projeção reta, esticam para os lados." : ""}
? Em Mercator, a 60° de latitude, quantas vezes a área é exagerada?
- Escala $\frac{1}{\cos\varphi}$ nos dois lados. :: \frac{1}{\cos^260°}
* 4 vezes
! 1/cosd(60)^2 = 4

## Triângulos esféricos
Num triângulo no globo, os ângulos somam **mais** de 180°, e a sobra diz a área.
$ A=R^2(\alpha+\beta+\gamma-\pi)
%% alcance 6.2 | cam 0.7;0.4 | mover l;90;20;150;1;Ângulo no polo;° | sup 1.7*cos(u)*cos(v);1.7*sin(u)*cos(v);1.7*sin(v);0;tau;-pi/2;pi/2;36;18 # azul; luz 0.35 | sup 1.72*cos(u)*cos(v);1.72*sin(u)*cos(v);1.72*sin(v);0;l*pi/180;0;pi/2;16;12 # laranja | curva 1.74*cos(u);0;1.74*sin(u);0;pi/2 # ouro; grosso | curva 1.74*cosd(l)*cos(u);1.74*sind(l)*cos(u);1.74*sin(u);0;pi/2 # ouro; grosso | curva 1.74*cos(u);1.74*sin(u);0;0;l*pi/180 # ouro; grosso | fala Ângulos 90° + 90° + {l|0}° = {180+l|0}°. A área é {l/720*100|1}% do globo.
? Um triângulo esférico tem três ângulos retos. Que fração da esfera ocupa?
- Sobra de 90° em 720°. :: \frac{90}{720}
* $\frac18$
! 90/720 = 0.125
`;
