export default String.raw`
# Rotações e quatérnios | avancado
> Como drones, jogos e satélites giram sem travar.

## Ângulos de Euler
Três giros seguidos: guinada, arfagem e rolagem. São fáceis de entender, mas quando a arfagem chega a 90° dois eixos se alinham e um movimento some: é a **trava de cardã**.
$ R=R_z(\psi)\,R_y(\theta)\,R_x(\phi)
%% alcance 7 | cam 0.7;0.4 | mover b;40;0;90;1;Arfagem;° | tempo t;0;6.2832;6 | curva 2.1*cos(u);2.1*sin(u);0;0;tau # azul; grosso | curva 1.7*sin(u)*0+1.7*cos(u)*cos(0);0;1.7*sin(u);0;tau # laranja; grosso | curva 1.3*cos(u)*sind(b);1.3*sin(u);1.3*cos(u)*cosd(b);0;tau # ouro; grosso | seta 0;0;0;0;0;2.5 # azul; nome guinada | seta 0;0;0;0;2.5;0 # laranja; nome arfagem | seta 0;0;0;2.3*cosd(b);0;-2.3*sind(b) # ouro; nome rolagem | fala {b>85 ? "Travou: guinada e rolagem giram em torno da mesma linha." : "Três eixos diferentes: três liberdades."} O ângulo entre os dois eixos é {90-b|0}°.
? Quantas liberdades restam com a arfagem em 90°?
- Dois eixos coincidem. :: 3-1
* 2
! 3-1 = 2

## Quatérnios
Quatro números guardam um eixo e um giro. Não travam, ocupam pouco e se misturam suavemente.
$ q=\cos\frac\theta2+\operatorname{sen}\frac\theta2\,(u_xi+u_yj+u_zk),\qquad p'=qpq^{-1}
%% alcance 6.4 | cam 0.7;0.4 | mover t;120;0;360;1;Giro em torno da diagonal;° | var c;cosd(t) | var s;sind(t)/sqrt(3) | var k;(1-cosd(t))/3 | seg -1.4;-1.4;-1.4;1.4;1.4;1.4 # ouro; grosso | seta 0;0;0;1.7*(c+k);1.7*(k+s);1.7*(k-s) # azul; grosso; nome x | seta 0;0;0;1.7*(k-s);1.7*(c+k);1.7*(k+s) # laranja; grosso; nome y | seta 0;0;0;1.7*(k+s);1.7*(k-s);1.7*(c+k) # rosa; grosso; nome z | curva 1.7*(cos(u)+(1-cos(u))/3);1.7*((1-cos(u))/3+sin(u)/sqrt(3));1.7*((1-cos(u))/3-sin(u)/sqrt(3));0;tau # cinza; tracejado | fala q = {cosd(t/2)|3} + {sind(t/2)/sqrt(3)|3}(i + j + k). {abs(t-120)<3||abs(t-240)<3 ? "Um terço de volta: os eixos trocam de lugar." : ""}
? Qual o quatérnio de um giro de 90° em torno de z?
- Metade do ângulo. :: \cos45°+k\operatorname{sen}45°
* $0,707+0,707k$
! cosd(45) = 0.7071

## Interpolação
Para ir de uma pose a outra com velocidade constante, anda-se no arco e não na corda: **slerp**. É como as câmeras de jogo deslizam.
$ q(t)=\frac{\operatorname{sen}((1-t)\Omega)}{\operatorname{sen}\Omega}q_0+\frac{\operatorname{sen}(t\Omega)}{\operatorname{sen}\Omega}q_1
% x -1.6;1.6 | y -0.3;1.5 | eq | eixos nao | mover w;140;30;170;1;Ângulo entre as poses;° | tempo t;0;1;3.5 | arco 0;0;1.2;(90-w/2)*pi/180;(90+w/2)*pi/180 # cinza | seg 1.2*sind(w/2);1.2*cosd(w/2);-1.2*sind(w/2);1.2*cosd(w/2) # escuro; tracejado | seta 0;0;1.2*sind(w/2-w*t);1.2*cosd(w/2-w*t) # azul; grosso; nome slerp | ponto 1.2*sind(w/2)*(1-2*t);1.2*cosd(w/2) # laranja; grosso; nome reta | var h;hypot(sind(w/2)*(1-2*t),cosd(w/2)) | seta 0;0;1.2*sind(w/2)*(1-2*t)/h;1.2*cosd(w/2)/h # laranja | fala Pela reta (laranja) o giro corre no meio e se arrasta nas pontas. Pelo arco (azul) a velocidade é constante.
? No slerp com $\Omega=90°$ e $t=\frac12$, qual o peso de cada pose?
- Aplique. :: \frac{\operatorname{sen}45°}{\operatorname{sen}90°}
* 0,707
! sind(45)/sind(90) = 0.7071
`;
