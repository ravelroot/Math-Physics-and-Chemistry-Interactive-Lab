export default String.raw`
# Bioquímica | avancado
> A química que está acontecendo em você agora.

## Aminoácidos e proteínas
20 aminoácidos em fila, como letras. A fila se dobra sozinha numa forma, e a forma faz o trabalho: músculo, anticorpo, enzima.
$ \text{aa}_1+\text{aa}_2\to\text{peptídeo}+\text H_2\text O
%% alcance 6.4 | cam 0.7;0.2 | mover n;18;4;30;1;Aminoácidos | mover d;1;0;1;0.01;Dobra | tubo d*1.1*cos(u)+(1-d)*0;d*1.1*sin(u);(u*0.18-n*0.157)*(d+(1-d)*1.25);0;n*1.745;0.13;240 # azul | cada k;0;29 > bola d*1.1*cos(k*1.745);d*1.1*sin(k*1.745);(k*1.745*0.18-n*0.157)*(d+(1-d)*1.25);0.2 # laranja; se k<n | fala {d<0.15 ? "Estrutura primária: só a sequência." : "Estrutura secundária: hélice alfa, com 3,6 aminoácidos por volta, segura por ligações de hidrogênio."}
? Quantas sequências existem com 5 aminoácidos?
- 20 opções em cada posição. :: 20^5
* 3.200.000
! 20^5 = 3200000

## Carboidratos e lipídios
**Glicose** é o combustível. Muitas em fila: amido (digerível) ou celulose (fibra), e a diferença é só a orientação da ligação. **Lipídios** guardam o dobro de energia e formam membranas.
$ \text{glicose}\ 4\ \text{kcal/g},\qquad\text{gordura}\ 9\ \text{kcal/g}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;6.2832;5 | cada k;-12;12 > circ k*0.4;1.25+0.06*sin(t+k*0.7);0.17 # azul; cheio | cada k;-12;12 > circ k*0.4;-1.25+0.06*sin(t+k*0.7);0.17 # azul; cheio | cada k;-12;12 > seg k*0.4-0.05;1.08+0.06*sin(t+k*0.7);k*0.4-0.05+0.07*sin(2*t+k);0.1 # laranja; grosso | cada k;-12;12 > seg k*0.4+0.06;1.08+0.06*sin(t+k*0.7);k*0.4+0.06+0.07*sin(2*t+k+1);0.1 # laranja | cada k;-12;12 > seg k*0.4-0.05;-1.08+0.06*sin(t+k*0.7);k*0.4-0.05+0.07*cos(2*t+k);-0.1 # laranja; grosso | cada k;-12;12 > seg k*0.4+0.06;-1.08+0.06*sin(t+k*0.7);k*0.4+0.06+0.07*cos(2*t+k+1);-0.1 # laranja | texto 0;2;água # azul | texto 0;-2;água # azul | fala Membrana da célula: duas camadas de fosfolipídios, com as caudas oleosas escondidas da água.
? Um alimento tem 30 g de carboidrato, 5 g de proteína e 10 g de gordura. Quantas kcal?
- 4, 4 e 9 por grama. :: 120+20+90
* 230 kcal
! 30*4+5*4+10*9 = 230

## Enzimas
Aceleram reações até trilhões de vezes, cada uma com seu encaixe. Muito calor ou pH errado desmancham a forma. Muitos remédios funcionam bloqueando uma.
$ v=\frac{v_{\max}[S]}{K_M(1+[I]/K_i)+[S]}
% x 0;20 | y 0;1.15 | eixos Substrato;Velocidade | mover K;2;0.3;6;0.1;K de Michaelis | mover I;0;0;5;0.1;Inibidor | curva x/(K+x) # azul; grosso; nome sem inibidor | curva x/(K*(1+I)+x) # laranja; grosso; nome com inibidor | ponto K;0.5 # ouro; grosso; nome metade da máxima | horiz 1 # cinza; tracejado | fala {I<0.05 ? "K é o substrato que dá metade da velocidade máxima. Menor K, encaixe melhor." : "O inibidor disputa o encaixe: precisa de mais substrato para a mesma velocidade."}
? Com $K_M=2$ e $[S]=6$, a que fração da máxima a enzima trabalha?
- Aplique. :: \frac{6}{8}
* 75%
! 6/(2+6) = 0.75

## DNA, RNA e metabolismo
O **DNA** guarda a receita em quatro letras: A com T, C com G. Três letras valem um aminoácido. E o **ATP** é a moeda de energia: você recicla o próprio peso dele por dia.
$ \text{DNA}\to\text{RNA}\to\text{proteína}
%% alcance 9 | cam 0.6;0.15 | tempo t;0;6.2832;8 | curva 1.2*cos(u+t);1.2*sin(u+t);u*0.45;-6;6;200 # azul; grosso | curva 1.2*cos(u+t+2.4);1.2*sin(u+t+2.4);u*0.45;-6;6;200 # laranja; grosso | cada k;-10;10 > haste 1.2*cos(k*0.58+t);1.2*sin(k*0.58+t);k*0.261;0.6*(cos(k*0.58+t)+cos(k*0.58+t+2.4));0.6*(sin(k*0.58+t)+sin(k*0.58+t+2.4));k*0.261;0.07 # cor k%4==0 ? "verde" : k%4==1 ? "rosa" : k%4==2 ? "ouro" : "claro" | cada k;-10;10 > haste 1.2*cos(k*0.58+t+2.4);1.2*sin(k*0.58+t+2.4);k*0.261;0.6*(cos(k*0.58+t)+cos(k*0.58+t+2.4));0.6*(sin(k*0.58+t)+sin(k*0.58+t+2.4));k*0.261;0.07 # cor k%4==0 ? "rosa" : k%4==1 ? "verde" : k%4==2 ? "claro" : "ouro" | fala Verde com rosa é A com T. As outras duas cores são C com G. Cada volta tem cerca de 10 pares.
? Um trecho de DNA tem 30% de adenina. Quanto tem de citosina?
- A = T = 30%. O resto se divide. :: \frac{100-60}{2}
* 20%
! (100-60)/2 = 20
`;
