export default String.raw`
# Leis de Newton | basico
> Três frases que explicam do elevador ao foguete.

## Inércia, a primeira lei
Um corpo continua como está, parado ou em linha reta com velocidade constante, enquanto a soma das forças for zero. Quem para as coisas no dia a dia é o atrito.
~ No ônibus que freia, você continua andando. O cinto existe por causa da inércia.
$ \sum\vec F=0\iff\vec v\ \text{constante}
% x -1;13 | y -0.8;3.4 | eixos nao | tempo t;0;6;6 | mover m;0.4;0;1;0.05;Atrito com o chão | var tp;3/max(0.001,m) | var x;t<tp ? 3*t-m*t^2/2 : 4.5/max(0.001,m) | seg -1;0.2;13;0.2 # claro; grosso | ret 0.6+x*0.75;0.65;1.1;0.8 # azul; cheio | seta 0.6+x*0.75;1.4;0.6+x*0.75+max(0,3-m*t)*0.5;1.4 # ouro; grosso; se 3-m*t>0.05 | seta 0.6+x*0.75;0.35;0.6+x*0.75-m*2;0.35 # laranja; grosso; se 3-m*t>0.05 && m>0 | fala {m<0.03 ? "Sem atrito, o bloco nunca para: velocidade constante sem força nenhuma." : "O atrito é a única força na horizontal, e é ele quem para o bloco."} Velocidade {max(0,3-m*t)|2} m/s.
? Um livro parado na mesa tem forças agindo nele?
- O peso para baixo e a mesa para cima. :: P=N
* Sim, mas a soma é zero

## Força e aceleração, a segunda lei
A força resultante é a massa vezes a aceleração. A mesma força acelera menos quem tem mais massa.
$ \vec F_R=m\vec a
% x -0.5;12 | y -0.6;3.6 | eixos nao | mover F;6;1;12;0.5;Força;N | mover m;3;1;8;0.5;Massa;kg | tempo t;0;2.6;4 | var a;F/m | var x;min(9.4,a*t^2*0.5) | seg -0.5;0.2;12;0.2 # claro; grosso | ret 1+x;0.2+0.22*m*0.6+0.3;0.6+0.12*m;0.6+0.26*m # azul; cheio; nome {m|1} kg | seta 1.6+x+0.05*m;0.7;1.6+x+0.05*m+F*0.1;0.7 # laranja; grosso | texto 6;3.1;a = {F|1} ÷ {m|1} = {F/m|2} m/s² # ouro; grosso | fala Dobre a força e a aceleração dobra. Dobre a massa e ela cai pela metade.
? Um carro de 1.200 kg vai de 0 a 27 m/s em 9 s. Qual a força média?
- Aceleração. :: \frac{27}{9}=3
- Segunda lei. :: 1200\cdot3
* 3.600 N
! 1200*27/9 = 3600

## Ação e reação, a terceira lei
Toda força vem em dupla: mesma intensidade, sentidos opostos, em **corpos diferentes**. Por isso elas não se cancelam.
O foguete empurra o gás para trás, e o gás empurra o foguete para a frente.
$ \vec F_{AB}=-\vec F_{BA}
% x -6;6 | y -1;2.4 | eixos nao | mover ma;50;30;100;1;Massa de A;kg | mover mb;80;30;100;1;Massa de B;kg | tempo t;0;2;4 | var F;60 | seg -6;-0.3;6;-0.3 # claro; grosso | var xa;-0.7-F/ma*t^2*0.8 | var xb;0.7+F/mb*t^2*0.8 | ret xa;0.4;0.7;1.4 # azul; cheio; nome A | ret xb;0.4;0.7;1.4 # laranja; cheio; nome B | seta xa-0.4;0.6;xa-1.5;0.6 # azul; grosso | seta xb+0.4;0.6;xb+1.5;0.6 # laranja; grosso | fala Dois patinadores se empurram com a mesma força. A ganha {F/ma|2} m/s² e B ganha {F/mb|2} m/s²: o mais leve sai mais rápido.
? Um cavalo puxa a carroça, e ela puxa o cavalo com a mesma força. Por que andam?
- As duas forças agem em corpos diferentes. Quem empurra o cavalo é o chão. :: F_{\text{chão}}>F_{\text{atrito}}
* Porque o chão empurra as patas para a frente

## Peso, normal e plano inclinado
Peso é a força da gravidade, $P=mg$. A normal é o empurrão da superfície, sempre perpendicular a ela. Na rampa, só uma parte do peso puxa para baixo.
$ P_x=mg\operatorname{sen}\theta,\qquad N=mg\cos\theta
% x -1;9 | y -0.8;4.6 | eq | eixos nao | mover t;30;2;60;1;Inclinação;° | mover u;0.3;0;1;0.05;Atrito μ | poli 0.5;0;7.5;0;7.5;min(4.4,7*tand(t))*0+7*tand(min(t,31)) # cinza; cheio | var g;min(t,31) | var bx;4.6+0*t | var by;4.1*tand(g) | var c;cosd(t) | var s;sind(t) | ret bx-0.45*sind(g);by+0.45*cosd(g);0.9;0.8;g*pi/180 # azul; cheio | seta bx-0.4*sind(g);by+0.4*cosd(g);bx-0.4*sind(g);by+0.4*cosd(g)-1.7 # laranja; grosso; nome P | seta bx-0.4*sind(g);by+0.4*cosd(g);bx-0.4*sind(g)-1.7*c*sind(g);by+0.4*cosd(g)+1.7*c*cosd(g) # verde; grosso; nome N | seta bx-0.4*sind(g);by+0.4*cosd(g);bx-0.4*sind(g)-1.7*s*cosd(g);by+0.4*cosd(g)-1.7*s*sind(g) # ouro; grosso | texto 1.8;4;{tand(t)>u ? "desliza" : "fica parado"} # ouro; grosso | fala Aceleração: {max(0,9.8*(sind(t)-u*cosd(t)))|2} m/s². {tand(t)>u ? "A tangente do ângulo passou do atrito: o bloco escorrega." : "O atrito segura."} Ângulo limite: {atan(u)*180/pi|1}°.
? Um bloco de 10 kg está numa rampa sem atrito de 30°. Qual a aceleração? ($g=10$)
- Só a componente do peso ao longo da rampa. :: a=g\operatorname{sen}30°
* 5 m/s², seja qual for a massa
! 10*sind(30) = 5

## Atrito e força elástica
O atrito estático cresce junto com o empurrão até um limite. Passou do limite, o corpo desliza e o atrito cai um pouco.
A mola puxa de volta com força proporcional ao quanto foi esticada: é a **lei de Hooke**.
$ F_{at}\le\mu_eN,\qquad F_{at}=\mu_cN
$ F_{el}=kx
% x 0;20 | y 0;14 | eixos Empurrão (N);Atrito (N) | mover F;6;0;19;0.2;Empurrão;N | curva x<=10 ? x : 7;0;20 # azul; nome atrito | curva x # cinza; tracejado; nome empurrão | ponto F;F<=10 ? F : 7 # ouro; grosso | fala {F<=10 ? "O atrito responde na mesma medida e o bloco não sai do lugar." : "Passou de 10 N: o bloco desliza e o atrito cai para 7 N."} Força que sobra: {F<=10 ? 0 : F-7|1} N.
? Uma mola de 200 N/m sustenta um peso de 30 N. Quanto estica?
- Hooke. :: x=\frac{30}{200}
* 15 cm
! 30/200 = 0.15
`;
