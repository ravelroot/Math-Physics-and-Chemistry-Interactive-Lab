export default String.raw`
# Geometria vetorial e analítica no espaço | avancado
> Retas, planos e superfícies em três dimensões, descritos com vetores.

## Retas e planos no espaço
Uma reta precisa de um ponto e uma direção. Um plano precisa de um ponto e um vetor **normal**, perpendicular a ele. Os coeficientes da equação do plano são as coordenadas do normal.
$ ax+by+cz=d,\qquad\vec n=(a,b,c)
$ \vec r(t)=P_0+t\,\vec v
%% alcance 9 | cam 0.7;0.35 | mover a;0.5;-1.5;1.5;0.05;Componente a do normal | mover b;0.3;-1.5;1.5;0.05;Componente b do normal | sup u;v;-a*u-b*v;-1.8;1.8;-1.8;1.8;10;10 # azul; luz 0.55 | seta 0;0;0;a;b;1 # ouro; grosso; nome n | seta -2;1.6;2;2;-1;-1 # laranja; nome reta | ponto -2+4*(-(-2*a+1.6*b+2)/(4*a-2.6*b-3));1.6-2.6*(-(-2*a+1.6*b+2)/(4*a-2.6*b-3));2-3*(-(-2*a+1.6*b+2)/(4*a-2.6*b-3)) # rosa; nome P | eixos 2.6 | fala Plano: {a|2}x {b|+2}y + z = 0. O normal ({a|2}; {b|2}; 1) é perpendicular a tudo que está no plano.
? Ache o plano que passa por $(1,2,3)$ com normal $(2,-1,4)$.
- Substitua o ponto. :: 2\cdot1-2+4\cdot3=12
* $2x-y+4z=12$
! 2*1-2+4*3 = 12

## Distâncias e ângulos no espaço
A distância de um ponto a um plano é a projeção sobre o normal. O ângulo entre planos é o ângulo entre os normais.
$ d=\frac{|ax_0+by_0+cz_0-d_0|}{\sqrt{a^2+b^2+c^2}}
%% alcance 8 | cam 0.8;0.3 | mover h;1.6;-2;2.2;0.05;Altura do ponto P | sup u;v;0.3*u-0.2*v;-2;2;-2;2;10;10 # azul; luz 0.5 | var k;(h-0.3*0.6+0.2*0.4)/1.13 | ponto 0.6;0.4;h # laranja; nome P | seg 0.6;0.4;h;0.6+0.3*k;0.4-0.2*k;h-k # ouro; grosso | ponto 0.6+0.3*k;0.4-0.2*k;h-k # ouro | fala A menor distância é medida na direção do normal: {abs(k)*sqrt(1.13)|3}.
? Qual a distância da origem ao plano $2x+3y+6z=14$?
- Aplique a fórmula. :: \frac{14}{\sqrt{4+9+36}}
* 2
! 14/sqrt(49) = 2

## Superfícies quádricas
São as cônicas em três dimensões: elipsoide, paraboloides, hiperboloides. O paraboloide hiperbólico, a sela, é feito só de linhas retas, e por isso serve de telhado.
$ \frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1
$ z=\frac{x^2}{a^2}-\frac{y^2}{b^2}
%% alcance 7.4 | cam 0.7;0.35 | escolha q;4;Superfície;1=Elipsoide,2=Paraboloide,3=Hiperboloide,4=Sela | mover a;1;0.6;1.6;0.05;Alongamento | sup 1.3*a*cos(u)*cos(v);1.3*sin(u)*cos(v);1.1*sin(v);0;tau;-pi/2;pi/2;36;20 # se q==1 | sup a*v*cos(u);v*sin(u);v^2*0.8-1.3;0;tau;0;1.8;36;16 # se q==2 | sup a*0.8*cosh(v)*cos(u);0.8*cosh(v)*sin(u);sinh(v)*0.8;0;tau;-1.3;1.3;40;20 # se q==3 | graf 0.5*(x^2/a^2-y^2);-1.8;1.8;-1.8;1.8;30 # se q==4 | fala {q==1 ? "Elipsoide: todos os cortes são elipses." : q==2 ? "Paraboloide: a forma das antenas." : q==3 ? "Hiperboloide de uma folha: a forma das torres de resfriamento, feita de retas." : "Paraboloide hiperbólico: sobe em uma direção e desce na outra."}
? Que superfície é $x^2+y^2-z^2=1$?
- Um sinal negativo. :: \text{cortes horizontais são circunferências de raio }\sqrt{1+z^2}
* Hiperboloide de uma folha

## Coordenadas polares, cilíndricas e esféricas
Escolher as coordenadas certas simplifica tudo. Para um tubo, cilíndricas. Para um planeta, esféricas.
$ x=r\cos\theta,\ y=r\operatorname{sen}\theta
$ x=\rho\operatorname{sen}\varphi\cos\theta,\ y=\rho\operatorname{sen}\varphi\operatorname{sen}\theta,\ z=\rho\cos\varphi
%% alcance 6.4 | cam 0.9;0.35 | mover t;50;0;360;5;Longitude θ;° | mover f;50;0;180;5;Colatitude φ;° | sup 1.6*cos(u)*cos(v);1.6*sin(u)*cos(v);1.6*sin(v);0;tau;-pi/2;pi/2;30;16 # azul; luz 0.18 | seta 0;0;0;1.6*sind(f)*cosd(t);1.6*sind(f)*sind(t);1.6*cosd(f) # ouro; grosso; nome P | seg 1.6*sind(f)*cosd(t);1.6*sind(f)*sind(t);0;1.6*sind(f)*cosd(t);1.6*sind(f)*sind(t);1.6*cosd(f) # cinza; tracejado | seg 0;0;0;1.6*sind(f)*cosd(t);1.6*sind(f)*sind(t);0 # laranja | curva 0.6*cos(u);0.6*sin(u);0;0;t*pi/180+0.001 # laranja; grosso | curva 0.6*sin(u)*cosd(t);0.6*sin(u)*sind(t);0.6*cos(u);0;f*pi/180+0.001 # rosa; grosso | eixos 2.1 | fala Com raio 1,6, longitude {t|0}° e colatitude {f|0}°, o ponto está em ({1.6*sind(f)*cosd(t)|2}; {1.6*sind(f)*sind(t)|2}; {1.6*cosd(f)|2}).
? Passe $(r;\theta)=(4;\,60°)$ para cartesianas.
- Use cosseno e seno. :: x=4\cdot0,5,\quad y=4\cdot0,866
* $(2;\ 3,46)$
! 4*sind(60) = 3.464
`;
