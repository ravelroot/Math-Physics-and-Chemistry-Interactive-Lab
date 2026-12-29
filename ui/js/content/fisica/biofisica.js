export default String.raw`
# Física do corpo e da medicina | intermediario
> Você é uma máquina térmica, elétrica e hidráulica.

## Coração, sangue e pressão
O coração bombeia 5 litros por minuto. Se uma artéria perde metade do raio, a vazão cai **16 vezes**.
$ Q=\frac{\pi r^4\Delta p}{8\mu L}
% x 20;100 | y 0;105 | eixos Raio que sobrou (%);Vazão (%) | mover r;70;25;100;1;Raio livre;% | curva 100*(x/100)^4 # rosa; grosso | ponto r;100*(r/100)^4 # ouro; grosso; nome {100*(r/100)^4|0}% | fala Com {r|0}% do raio passa só {100*(r/100)^4|1}% do sangue, na mesma pressão. O coração compensa aumentando a pressão.
? O raio cai 20%. Quanto cai a vazão?
- $0,8^4$. :: 1-0,41
* 59%
! 1-0.8^4 = 0.5904

## Nervos e potencial de ação
A célula nervosa é uma bateria de −70 milivolts. O sinal é uma onda elétrica que corre a até 120 m/s.
$ E=61\log\frac{[K]_{fora}}{[K]_{dentro}}\ \text{mV}
% x -6;6 | y -95;55 | eixos base;Ao longo do nervo;Tensão (mV) | tempo t;-5;5;3 | curva -70+110*exp(-((x-t)/0.5)^2)-22*exp(-((x-t+1.5)/0.8)^2) # azul; grosso | horiz -70 # cinza; tracejado; nome repouso | horiz -55 # laranja; tracejado; nome gatilho | fala Passou de −55 mV, dispara sempre igual: tudo ou nada. A intensidade da dor está na frequência dos disparos.
? Calcule o potencial do potássio: 5 fora e 140 dentro (mmol/L).
- Aplique. :: 61\log\frac{5}{140}
* −88 mV
! 61*log(5/140) = -88.3

## Raio X, tomografia e ressonância
**Raio X** atravessa carne e para no osso. A **tomografia** junta centenas de raios X e resolve um sistema de equações. A **ressonância** ouve os prótons da água num ímã forte, sem radiação.
$ I=I_0e^{-\mu x},\qquad f=42,58\,B\ \text{MHz}
% x 0;12 | y 0;105 | eixos Espessura (cm);Raio X que passa (%) | mover E;0.5;0.3;1.2;0.05;Energia do feixe (relativa) | mover x0;4;0;11.5;0.1;Espessura | curva 100*exp(-0.2*(0.5/E)*x) # azul; grosso; nome músculo | curva 100*exp(-0.55*(0.5/E)^1.5*x) # laranja; grosso; nome osso | ponto x0;100*exp(-0.2*(0.5/E)*x0) # ouro | ponto x0;100*exp(-0.55*(0.5/E)^1.5*x0) # ouro | fala A diferença entre as curvas é o contraste: {100*(exp(-0.2*(0.5/E)*x0)-exp(-0.55*(0.5/E)^1.5*x0))|0} pontos. Feixe mais forte atravessa mais e contrasta menos.
? Numa ressonância de 1,5 T, qual a frequência usada?
- Aplique. :: 42,58\cdot1,5
* 63,9 MHz
! 42.58*1.5 = 63.87

## Força, músculo e tamanho
O bíceps prende perto do cotovelo: para segurar 5 kg faz força de 35. O corpo troca força por velocidade.
$ F_m=\frac{P\,d_P}{d_m}
% x -1.6;5 | y -2.4;2.6 | eq | eixos nao | mover m;5;0;20;0.5;Peso na mão;kg | mover a;0;-30;70;1;Ângulo do antebraço;° | seg 0;0;0;2.4 # claro; grosso | seg 0;0;3.5*cosd(a);3.5*sind(a) # claro; grosso | seg 0.15;2.2;0.45*cosd(a);0.45*sind(a) # rosa; grosso | circ 3.5*cosd(a);3.5*sind(a)-0.3;0.16+0.04*sqrt(m) # azul; cheio | ponto 0;0 # ouro; grosso | texto 2.4;2.1;músculo: {m*7.8+11|0} kgf # rosa; grosso | fala Braço da carga 35 cm, braço do músculo 4,5 cm: relação de quase 8 vezes, mais o peso do próprio antebraço.
? Carga de 60 N a 32 cm do cotovelo, tendão a 4 cm. Qual a força do músculo?
- Torques. :: \frac{60\cdot32}{4}
* 480 N
! 60*32/4 = 480
`;
