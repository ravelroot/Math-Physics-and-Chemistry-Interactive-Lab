export default String.raw`
# Curvas famosas | intermediario
> Rodas, caracóis, flores e fios pendurados.

## Cicloide e família
Um ponto na roda que rola desenha a **cicloide**. Roda dentro de roda desenha estrelas, como no espirógrafo.
$ x=(R-r)\cos t+d\cos\tfrac{R-r}rt,\quad y=(R-r)\operatorname{sen}t-d\operatorname{sen}\tfrac{R-r}rt
% x -3.4;3.4 | y -2.6;2.6 | eq | eixos nao | mover r;0.6;0.25;1.3;0.05;Roda pequena | mover d;0.6;0.1;1.4;0.05;Caneta | tempo t;0;75.4;12 | circ 0;0;2.2 # escuro | param (2.2-r)*cos(u)+d*cos((2.2-r)/r*u);(2.2-r)*sin(u)-d*sin((2.2-r)/r*u);0;t+0.01 # azul | circ (2.2-r)*cos(t);(2.2-r)*sin(t);r # laranja | seg (2.2-r)*cos(t);(2.2-r)*sin(t);(2.2-r)*cos(t)+d*cos((2.2-r)/r*t);(2.2-r)*sin(t)-d*sin((2.2-r)/r*t) # ouro | ponto (2.2-r)*cos(t)+d*cos((2.2-r)/r*t);(2.2-r)*sin(t)-d*sin((2.2-r)/r*t) # ouro; grosso | fala Roda de raio {r|2} dentro de outra de 2,20. O desenho fecha quando a razão é uma fração.
? Uma roda pequena de raio 1 rola dentro de uma de raio 4. Quantas pontas tem a figura?
- Razão dos raios. :: \frac41
* 4, a astroide
! 4/1 = 4

## Espirais
**Arquimedes**: voltas igualmente afastadas, como fita enrolada. **Logarítmica**: cresce na mesma proporção, como caracol e galáxia.
$ r=a\theta\qquad r=ae^{b\theta}
% x -3.6;3.6 | y -2.6;2.6 | eq | eixos nao | escolha k;2;Espiral;1=Arquimedes,2=Logarítmica,3=Fermat | mover b;0.16;0.05;0.35;0.005;Abertura | tempo t;0;25;6 | param (k==1 ? 0.1*u : k==2 ? 0.05*exp(b*u) : 0.5*sqrt(u))*cos(u);(k==1 ? 0.1*u : k==2 ? 0.05*exp(b*u) : 0.5*sqrt(u))*sin(u);0;t+0.01 # azul; grosso | fala {k==1 ? "As voltas têm sempre a mesma distância." : k==2 ? "Cada volta é " + num(exp(b*tau),2) + " vezes maior que a anterior, com a mesma forma." : "As voltas vão se apertando. O girassol usa esta."}
? Numa espiral logarítmica com $b=0,2206$, quanto cresce em uma volta?
- Exponencial de $2\pi b$. :: e^{1,386}
* 4 vezes
! exp(2*pi*0.2206) = 4

## Rosáceas, cardioide e lemniscata
Em coordenadas polares, fórmulas curtas desenham flores e corações.
$ r=\cos(k\theta),\quad r=1+\cos\theta,\quad r^2=\cos2\theta
% x -3;3 | y -2.2;2.2 | eq | eixos nao | mover k;3;1;8;0.5;Número k | escolha f;1;Curva;1=Rosácea,2=Cardioide,3=Lemniscata | tempo t;0;12.566;5 | param (f==1 ? 2*cos(k*u) : f==2 ? 1+cos(u) : 2*sqrt(max(0,cos(2*u))))*cos(u);(f==1 ? 2*cos(k*u) : f==2 ? 1+cos(u) : 2*sqrt(max(0,cos(2*u))))*sin(u);0;t+0.01 # rosa; grosso | fala {f==1 ? "Com k ímpar há " + num(k,1) + " pétalas. Com k par, o dobro." : f==2 ? "O coração aparece no fundo da xícara de café iluminada de lado." : "O símbolo do infinito."}
? Quantas pétalas tem $r=\cos4\theta$?
- $k$ par. :: 2\cdot4
* 8
! 2*4 = 8

## Curvas de Lissajous
Duas vibrações, uma para cada lado. Usadas para comparar frequências no osciloscópio.
$ x=\operatorname{sen}(at+\delta),\qquad y=\operatorname{sen}(bt)
% x -3;3 | y -1.4;1.4 | eq | eixos nao | mover a;3;1;7;1;Frequência horizontal | mover b;2;1;7;1;Frequência vertical | tempo d;0;6.2832;8 | param 1.2*sin(a*u+d);1.2*sin(b*u);0;tau # azul; grosso | fala Razão {a|0} : {b|0}. Com a mesma frequência dá reta, elipse ou círculo.
? A figura toca o lado de cima 3 vezes e o lado direito 2. Qual a razão das frequências?
- Vertical contra horizontal. :: f_y:f_x
* 3 : 2
! 3/2 = 1.5
`;
