export default String.raw`
# Rotação de corpos rígidos | intermediario
> Tudo que vale para andar tem uma versão para girar.

## Momento de inércia
É a massa da rotação, e depende de **onde** a massa está. Longe do eixo pesa muito mais, com o quadrado da distância. Por isso o volante tem a massa na borda.
$ I=\sum m_ir_i^2,\qquad\tau=I\alpha
% x -1;12 | y -0.6;5.4 | eq | eixos nao | tempo t;0;2.35;4 | seg 0;4.6;11;0.4 # claro; grosso | cada k;0;2 > circ min(10.4,0.4+0.5*9.8*0.357*t^2/(1+(k==0 ? 0.4 : k==1 ? 0.5 : 1))*1.0);4.6-(4.2/11)*min(10.4,0.4+0.5*9.8*0.357*t^2/(1+(k==0 ? 0.4 : k==1 ? 0.5 : 1)))+0.35+k*0*0;0.32 # azul; cheio; luz 0.35+k*0.25 | cada k;0;2 > texto min(10.4,0.4+0.5*9.8*0.357*t^2/(1+(k==0 ? 0.4 : k==1 ? 0.5 : 1)));4.6-(4.2/11)*min(10.4,0.4+0.5*9.8*0.357*t^2/(1+(k==0 ? 0.4 : k==1 ? 0.5 : 1)))+0.95+k*0.3;{k==0 ? "esfera" : k==1 ? "cilindro" : "aro"} # ouro | mover z;0;0;1;1;Referência | fala Mesma massa e mesmo raio. A esfera chega primeiro e o aro por último, porque a massa do aro está toda longe do eixo.
? Qual o momento de inércia de duas massas de 2 kg nas pontas de uma barra leve de 1 m, girando pelo centro?
- Cada uma a 0,5 m. :: 2\cdot2\cdot0,25
* 1 kg·m²
! 2*2*0.5^2 = 1

## Momento angular e sua conservação
Sem torque externo, $I\omega$ não muda. A patinadora encolhe os braços, o $I$ diminui e ela gira mais rápido.
$ L=I\omega=\text{constante}
% x -4;4 | y -2;2 | eq | eixos nao | mover b;1.5;0.4;1.7;0.02;Abertura dos braços;m | tempo t;0;1;5 | var I;2+2*4*b^2 | var w;20/I*2.2 | circ 0;0;0.35 # azul; cheio | seg -b*cos(t*w*tau/2);-b*sin(t*w*tau/2);b*cos(t*w*tau/2);b*sin(t*w*tau/2) # claro; grosso | ponto b*cos(t*w*tau/2);b*sin(t*w*tau/2) # laranja; grosso | ponto -b*cos(t*w*tau/2);-b*sin(t*w*tau/2) # laranja; grosso | circ 0;0;b # escuro | fala I = {I|2} kg·m² e ω = {40/I|2} rad/s. O produto fica em 40. Feche os braços e ela dispara.
? Uma patinadora gira a 2 voltas/s com $I=4$. Ao fechar os braços, $I=1,6$. Qual a nova rotação?
- Conserve. :: 4\cdot2=1,6\,f
* 5 voltas/s
! 4*2/1.6 = 5

## Energia de rotação e rolamento
Um corpo que rola tem duas energias: a de andar e a de girar. A parte que vai para o giro é a que falta na velocidade.
$ E=\frac{mv^2}{2}+\frac{I\omega^2}{2},\qquad v=\omega r
% x -1;12 | y -0.8;3.4 | eq | eixos nao | tempo t;0;9.4;7 | var r;1.1 | seg -1;0;12;0 # claro; grosso | circ 1+t;r;r # azul; grosso | param 1+u-r*sin(u/r);r-r*cos(u/r);0;t+0.01 # ouro | ponto 1+t-r*sin(t/r);r-r*cos(t/r) # laranja; grosso | seg 1+t;r;1+t-r*sin(t/r);r-r*cos(t/r) # cinza | seta 1+t;2*r;1+t+1.6;2*r # rosa; grosso; nome 2v | seta 1+t;r;1+t+0.8;r # rosa; grosso | fala O ponto de cima anda com o dobro da velocidade do centro. O que toca o chão está parado por um instante. A curva é a cicloide.
? Um cilindro maciço desce rolando de 3 m de altura. Qual a velocidade embaixo? ($g=10$)
- $I=\frac{mr^2}{2}$ dá $E=\frac34mv^2$. :: v=\sqrt{\frac{4\cdot10\cdot3}{3}}
* 6,3 m/s
! sqrt(4*10*3/3) = 6.32

## Giroscópio
Um pião inclinado não cai: ele contorna. O torque do peso muda a direção do momento angular, e o eixo desenha um cone. É a **precessão**.
~ Mantém bicicletas de pé com mais facilidade, orienta satélites e estabiliza câmeras.
$ \Omega=\frac{mgd}{I\omega}
%% alcance 6.5 | cam 0.7;0.3 | mover w;6;2;12;0.2;Rotação do pião;voltas/s | tempo t;0;1;6 | var O;round(18/w) | var a;tau*t*O | var c;0.42 | seg 0;0;-1.2;0;0;1.9 # cinza; tracejado | seta 0;0;-1.2;2.9*sin(c)*cos(a);2.9*sin(c)*sin(a);-1.2+2.9*cos(c) # ouro; grosso; nome L | curva 2.9*sin(c)*cos(u);2.9*sin(c)*sin(u);-1.2+2.9*cos(c);0;tau # laranja; tracejado | sup (1.5*sin(c)*cos(a)+0.95*(cos(u)*cos(c)*cos(a)-sin(u)*sin(a))*v);(1.5*sin(c)*sin(a)+0.95*(cos(u)*cos(c)*sin(a)+sin(u)*cos(a))*v);-1.2+1.5*cos(c)-0.95*cos(u)*sin(c)*v+0.25*(1-v);0;tau;0;1;30;5 # azul | fala Quanto mais rápido o pião gira, mais devagar o eixo dá a volta: a precessão é inversa à rotação.
? O que acontece com a precessão quando o pião perde velocidade?
- $\Omega$ é inversa a $\omega$. :: \omega\downarrow\ \Rightarrow\ \Omega\uparrow
* Fica mais rápida, até ele tombar
`;
