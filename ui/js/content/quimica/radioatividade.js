export default String.raw`
# Radioquímica | intermediario
> Quando a mudança acontece no núcleo.

## Emissões e transmutação
**Alfa**: perde 2 prótons e 2 nêutrons. **Beta**: um nêutron vira próton. **Gama**: só energia. O elemento muda de verdade.
$ ^A_Z\text X\to{}^{A-4}_{Z-2}\text Y+{}^4_2\alpha\qquad^A_Z\text X\to{}^A_{Z+1}\text Y+{}^0_{-1}\beta
% x 76;94 | y 200;242 | eixos Prótons (Z);Número de massa (A) | atos p;0.75;Urânio-238;alfa: tório-234;beta: protactínio-234;beta: urânio-234;alfa: tório-230;alfa: rádio-226;alfa: radônio-222;alfa: polônio-218;alfa: chumbo-214;beta: bismuto-214;beta: polônio-214;alfa: chumbo-210;beta: bismuto-210;beta: polônio-210;alfa: chumbo-206, estável | cada k;0;13 > seg k==0 ? 92 : k==1 ? 90 : k==2 ? 91 : k==3 ? 92 : k==4 ? 90 : k==5 ? 88 : k==6 ? 86 : k==7 ? 84 : k==8 ? 82 : k==9 ? 83 : k==10 ? 84 : k==11 ? 82 : k==12 ? 83 : 84;k==0 ? 238 : k<=3 ? 234 : k==4 ? 230 : k==5 ? 226 : k==6 ? 222 : k==7 ? 218 : k<=10 ? 214 : 210;k==0 ? 90 : k==1 ? 91 : k==2 ? 92 : k==3 ? 90 : k==4 ? 88 : k==5 ? 86 : k==6 ? 84 : k==7 ? 82 : k==8 ? 83 : k==9 ? 84 : k==10 ? 82 : k==11 ? 83 : k==12 ? 84 : 82;k<=2 ? 234 : k==3 ? 230 : k==4 ? 226 : k==5 ? 222 : k==6 ? 218 : k<=9 ? 214 : k<=12 ? 210 : 206 # azul; grosso; se p>=k+1 | ponto 92;238 # ouro; grosso; nome U-238 | ponto 82;206 # verde; grosso; nome Pb-206; se p>=14
? O $^{226}_{88}\text{Ra}$ emite alfa. O que se forma?
- Tire 4 da massa e 2 dos prótons. :: ^{222}_{86}\text{Rn}
* Radônio-222
! 226-4 = 222

## Meia-vida e aplicações
Iodo-131 trata a tireoide (8 dias), tecnécio-99m faz imagens (6 horas), césio-137 dura décadas (30 anos). Escolhe-se o que some rápido no corpo e dura o bastante para usar.
$ m=\frac{m_0}{2^{\,t/T}}
% x 0;8 | y 0;108 | eixos Meias-vidas;Restante (%) | mover n;2;0;7.9;0.1;Meias-vidas | curva 100*0.5^x # azul; grosso | cada k;0;7 > ret k+0.5;50*0.5^k;0.96;100*0.5^k # azul; cheio | ponto n;100*0.5^n # ouro; grosso; nome {100*0.5^n|2}% | fala Depois de {n|1} meias-vidas. Para o iodo-131 são {n*8|0} dias. Com 10 meias-vidas sobra 0,1%.
? 80 g de césio-137 (30 anos). Quanto resta em 120 anos?
- Quatro meias-vidas. :: \frac{80}{2^4}
* 5 g
! 80/2^4 = 5

## Fissão, fusão e reatores
Um nêutron parte o urânio-235, que solta mais 2 ou 3 nêutrons, e cada um parte outro. Controlado, move a usina. Sem controle, explode.
$ ^{235}_{92}\text U+n\to{}^{141}_{56}\text{Ba}+{}^{92}_{36}\text{Kr}+3n
% x 0;12 | y 0;100 | eixos Geração;Fissões por geração | mover k;1.3;0.6;1.6;0.01;Fator de multiplicação k | barras min(100,10*k^n);0;12 # laranja | horiz 10 # cinza; tracejado | fala {k<0.995 ? "Subcrítico: a reação morre. É o reator desligando." : k<=1.005 ? "Crítico: constante. É o reator em operação." : "Supercrítico: cresce sem parar. As barras de controle precisam entrar."}
? Complete: $^{235}\text U+n\to{}^{140}\text{Xe}+{}^{94}\text{Sr}+x\,n$.
- Massas. :: 236-234
* 2 nêutrons
! 235+1-140-94 = 2
`;
