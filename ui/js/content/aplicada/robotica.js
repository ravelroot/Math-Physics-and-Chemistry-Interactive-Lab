export default String.raw`
# Robótica | avancado
> Matemática com braços e pernas.

## Cinemática direta
Dados os ângulos das juntas, onde está a mão? Basta somar os braços, girando cada um.
$ x=\ell_1\cos\theta_1+\ell_2\cos(\theta_1+\theta_2)
% x -3.6;3.6 | y -1.6;3.6 | eq | eixos limpo | mover a;50;0;180;1;Ombro;° | mover b;-60;-150;150;1;Cotovelo;° | arco 0;0;3.4;0;pi # escuro; tracejado | seg 0;0;1.9*cosd(a);1.9*sind(a) # azul; grosso | seg 1.9*cosd(a);1.9*sind(a);1.9*cosd(a)+1.5*cosd(a+b);1.9*sind(a)+1.5*sind(a+b) # laranja; grosso | ponto 0;0 # branco; grosso | ponto 1.9*cosd(a);1.9*sind(a) # branco; grosso | ponto 1.9*cosd(a)+1.5*cosd(a+b);1.9*sind(a)+1.5*sind(a+b) # ouro; grosso; nome mão | fala A mão está em ({1.9*cosd(a)+1.5*cosd(a+b)|2}; {1.9*sind(a)+1.5*sind(a+b)|2}).
? Braços de 1 m com ângulos 90° e −90°. Onde está a mão?
- Some. :: (0+1;1+0)
* $(1;1)$
! cosd(90)+cosd(0) = 1

## Cinemática inversa
O problema útil é o contrário: quero a mão **ali**, quais os ângulos? Pode haver duas respostas, uma ou nenhuma.
$ \cos\theta_2=\frac{x^2+y^2-\ell_1^2-\ell_2^2}{2\ell_1\ell_2}
% x -3.8;3.8 | y -1.6;3.6 | eq | eixos limpo | puxe x;1.8;y;1.6 | escolha k;1;Cotovelo;1=Para cima,-1=Para baixo | tempo t;0;6.2832;5 | var X;x+0.25*sin(t) | var Y;y+0.25*sin(2*t) | var D;clamp((X^2+Y^2-1.9^2-1.5^2)/(2*1.9*1.5),-1,1) | var b;-k*acos(D) | var a;atan2(Y,X)-atan2(1.5*sin(b),1.9+1.5*cos(b)) | seg 0;0;1.9*cos(a);1.9*sin(a) # azul; grosso | seg 1.9*cos(a);1.9*sin(a);1.9*cos(a)+1.5*cos(a+b);1.9*sin(a)+1.5*sin(a+b) # laranja; grosso | ponto 0;0 # branco; grosso | ponto 1.9*cos(a);1.9*sin(a) # branco; grosso | param x+0.25*sin(u);y+0.25*sin(2*u);0;tau # ouro | ponto X;Y # ouro; grosso | circ 0;0;3.4 # escuro; tracejado | fala {hypot(X,Y)>3.4||hypot(X,Y)<0.4 ? "Fora do alcance." : "Arraste o alvo. O robô refaz a conta a cada quadro."} Ombro {a*180/pi|0}°, cotovelo {b*180/pi|0}°.
? Braços de 3 e 4, alvo a 5 do ombro. Qual o ângulo do cotovelo?
- Aplique. :: \cos\theta_2=\frac{25-9-16}{24}=0
* 90°
! acosd((25-9-16)/24) = 90

## Trajetórias e navegação
O robô precisa saber onde está, planejar um caminho e desviar. Aspiradores e carros autônomos misturam câmera, laser e probabilidade.
$ \vec F=-\nabla U_{\text{alvo}}-\nabla U_{\text{obst}}
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover k;1.2;0.2;2.4;0.05;Medo do obstáculo | tempo T;0.05;9;6 | circ 0;0.25;0.6 # rosa; cheio; nome obstáculo | ponto 3.2;0 # verde; grosso; nome alvo | ponto -3.4;0 # azul; grosso; nome início | edo x,y;-3.4;0;(3.2-x)/max(0.6,hypot(3.2-x,y))+k*x/max(0.25,(x^2+(y-0.25)^2)^1.5);-y/max(0.6,hypot(3.2-x,y))+k*(y-0.25)/max(0.25,(x^2+(y-0.25)^2)^1.5);T;x;y # ouro; grosso; cheio | fala O alvo puxa e o obstáculo empurra. O robô segue a soma, como uma bolinha descendo um relevo.
? Um robô de rodas separadas por 0,5 m, a 1,0 e 1,2 m/s. A que velocidade gira?
- Diferença sobre distância. :: \frac{1,2-1,0}{0,5}
* 0,4 rad/s
! (1.2-1)/0.5 = 0.4
`;
