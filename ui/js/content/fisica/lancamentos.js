export default String.raw`
# Lançamentos e movimento circular | basico
> Dois movimentos ao mesmo tempo, que não se atrapalham.

## Lançamento horizontal e oblíquo
Na horizontal nada freia: velocidade constante. Na vertical a gravidade age sozinha. Juntos, formam uma parábola.
O alcance é máximo a **45°**, e ângulos complementares caem no mesmo lugar.
$ x=v_0\cos\theta\;t,\qquad y=v_0\operatorname{sen}\theta\;t-\frac{gt^2}{2}
$ R=\frac{v_0^2\operatorname{sen}2\theta}{g}
% x -2;48 | y -2;24 | eq | eixos Distância (m);Altura (m) | mover th;50;5;85;1;Ângulo;° | mover v;20;8;21;0.5;Velocidade;m/s | tempo k;0;1;4 | var T;2*v*sind(th)/9.8 | var t;k*T | param v*cosd(th)*u;v*sind(th)*u-4.9*u^2;0;T # azul | param v*cosd(90-th)*u;v*sind(90-th)*u-4.9*u^2;0;2*v*sind(90-th)/9.8 # cinza; tracejado; nome a {90-th|0}° | ponto v*cosd(th)*t;v*sind(th)*t-4.9*t^2 # ouro; grosso | seta v*cosd(th)*t;v*sind(th)*t-4.9*t^2;v*cosd(th)*(t+0.35);v*sind(th)*t-4.9*t^2 # laranja | seta v*cosd(th)*t;v*sind(th)*t-4.9*t^2;v*cosd(th)*t;v*sind(th)*t-4.9*t^2+0.35*(v*sind(th)-9.8*t) # rosa | fala Alcance {v^2*sind(2*th)/9.8|1} m, altura máxima {(v*sind(th))^2/19.6|1} m, tempo {T|2} s. A seta laranja nunca muda de tamanho.
= Lançamento oblíquo | in v;25;0;10000;Velocidade inicial;m/s | in a;45;0;90;Ângulo;graus | in g;9.8;0.1;300;Gravidade;m/s² | out Alcance ; v^2*sind(2*a)/g ; m ; 2 | out Altura máxima ; (v*sind(a))^2/(2*g) ; m ; 2 | out Tempo no ar ; 2*v*sind(a)/g ; s ; 2
? Uma bola sai a 20 m/s com 30°. Qual o alcance? ($g=10$)
- Aplique. :: \frac{400\cdot\operatorname{sen}60°}{10}
* 34,6 m
! 400*sind(60)/10 = 34.64

## Movimento circular uniforme
O valor da velocidade não muda, mas a direção sim, o tempo todo. Essa mudança é a **aceleração centrípeta**, que aponta para o centro.
$ v=\omega r,\qquad a_c=\frac{v^2}{r}=\omega^2r,\qquad T=\frac{2\pi}{\omega}
% x -3.4;3.4 | y -1.8;1.8 | eq | eixos nao | tempo t;0;6.2832;5 | mover r;1.2;0.6;1.5;0.05;Raio;m | circ 0;0;r # cinza | seg 0;0;r*cos(t);r*sin(t) # cinza | ponto r*cos(t);r*sin(t) # ouro; grosso | seta r*cos(t);r*sin(t);r*cos(t)-0.8*r*sin(t);r*sin(t)+0.8*r*cos(t) # azul; grosso; nome v | seta r*cos(t);r*sin(t);r*cos(t)*0.45;r*sin(t)*0.45 # laranja; grosso; nome a | fala A velocidade é sempre tangente. A aceleração aponta para o centro. Com a mesma rotação, dobrar o raio dobra as duas.
? Um carro faz uma curva de 50 m de raio a 20 m/s. Qual a aceleração centrípeta?
- Aplique. :: \frac{400}{50}
* 8 m/s²
! 20^2/50 = 8

## Movimento relativo
A velocidade depende de quem olha. Para trocar de observador, some ou subtraia vetores. O barco que aponta reto para a outra margem é levado pela correnteza.
$ \vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}
% x -1;11 | y -0.6;5.4 | eq | eixos nao | mover c;2;0;4;0.1;Correnteza;m/s | tempo k;0;1;5 | ret 5;2.4;13;4 # azul; cheio; luz 0.12 | seg -1;0.4;11;0.4 # verde; grosso | seg -1;4.4;11;4.4 # verde; grosso | var x;1+k*4*c/3 | var y;0.4+4*k | cada i;0;5 > seta (i*2+k*c*3)%11.5-0.5;1.2+(i%3)*1.1;(i*2+k*c*3)%11.5-0.5+c*0.3;1.2+(i%3)*1.1 # escuro | ponto x;y # ouro; grosso | seta x;y;x;y+1.1 # laranja; grosso; se k<0.75 | seta x;y;x+c*0.37;y # azul; grosso; se k<0.75 | seta x;y;x+c*0.37;y+1.1 # ouro; se k<0.75 | seg 1;0.4;x;y # cinza; tracejado | fala Barco a 3 m/s, rio a {c|1} m/s. Visto da margem, ele anda a {hypot(3,c)|2} m/s e chega {4*c/3*10|0} m rio abaixo, num rio de 40 m.
? Um avião voa a 200 km/h para o norte com vento de 50 km/h para leste. Qual a velocidade em relação ao solo?
- Some os vetores perpendiculares. :: \sqrt{200^2+50^2}
* 206 km/h
! hypot(200,50) = 206.2
`;
