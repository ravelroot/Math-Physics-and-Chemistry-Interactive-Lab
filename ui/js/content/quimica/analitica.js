export default String.raw`
# Química analítica e espectroscopia | avancado
> Descobrir o que tem ali e quanto.

## Lei de Beer-Lambert
Solução mais escura absorve mais luz. Medindo a luz que passa, sabe-se a concentração. É assim que se mede glicose no sangue.
$ A=\varepsilon\,b\,c=-\log\frac{I}{I_0}
% x -5;5 | y -1.8;1.8 | eixos nao | mover c;0.4;0;2;0.02;Concentração | mover b;2;0.5;4;0.05;Largura do frasco;cm | var A;0.5*c*b | ret 0;0;b;2.6 # rosa; cheio; luz min(0.95,0.08+0.45*c) | poli -5;0.3;-b/2;0.3;-b/2;-0.3;-5;-0.3 # ouro; cheio; luz 0.95 | poli b/2;0.3;5;0.3;5;-0.3;b/2;-0.3 # ouro; cheio; luz max(0.03,0.95*10^(-A)) | fala Absorbância {A|2}: passa {100*10^(-A)|1}% da luz. Dobrar a concentração ou a largura dobra a absorbância.
= Beer-Lambert | in A;0.6;0;5;Absorbância | in e;1200;1;1000000;Absortividade;L/(mol cm) | in b;1;0.01;100;Caminho óptico;cm | out Concentração ; A/(e*b) ; mol/L ; 3 | out Luz transmitida ; 100*10^(-A) ; % ; 2
? $A=0,45$, $\varepsilon=900$ e $b=1$ cm. Qual a concentração?
- Isole. :: \frac{0,45}{900}
* $5\cdot10^{-4}$ mol/L
! 0.45/900 = 5e-4

## Infravermelho, massas e RMN
O **infravermelho** faz as ligações vibrarem, cada uma na sua frequência. O **espectrômetro de massas** quebra e pesa os pedaços. A **RMN** revela a vizinhança de cada hidrogênio.
$ \tilde\nu=\frac{1}{2\pi c}\sqrt{\frac k\mu}
% x 600;4000 | y 0;108 | eixos Número de onda (cm⁻¹);Luz que passa (%) | escolha m;1;Substância;1=Etanol,2=Acetona,3=Ácido acético | mover v;1715;650;3950;5;Olhar em;cm⁻¹ | curva 98-(m==1 ? 75*exp(-((x-3350)/150)^2)+60*exp(-((x-1050)/35)^2) : m==2 ? 85*exp(-((x-1715)/22)^2)+45*exp(-((x-1220)/28)^2) : 60*exp(-((x-3000)/330)^2)+82*exp(-((x-1710)/28)^2)+45*exp(-((x-1290)/35)^2))-28*exp(-((x-2950)/45)^2)-20*exp(-((x-1400)/35)^2) # azul; grosso | vert v # ouro; tracejado | fala {v>3100&&v<3600 ? "Região do O–H: larga nos álcoois." : v>2800&&v<=3100 ? "Região do C–H." : v>1650&&v<1800 ? "Região do C=O: funda e fina. Marca aldeídos, cetonas e ácidos." : v<1300 ? "Impressão digital: única para cada molécula." : "Região quase vazia."} Espectro esquemático.
? Um espectro tem banda forte em 1715 cm⁻¹ e nada em 3300. Álcool ou cetona?
- C=O sim, O–H não. :: 1715\to\text C=\text O
* Cetona

## Cromatografia
Uma mistura corre por um material. Quem gosta mais dele fica para trás. Cada substância chega em seu tempo, como corredores numa prova.
$ R_f=\frac{d_{\text{mancha}}}{d_{\text{solvente}}}
% x 0;20 | y 0;1.3 | eixos Tempo (min);Sinal | mover g;1;0.4;2.2;0.02;Força do solvente | tempo t;0;20;7 | var a;5/g | var b;9/g | var c;13/g | curva exp(-((x-a)/(0.05*a+0.15))^2);0;t+0.01 # azul; grosso; nome A | curva 0.7*exp(-((x-b)/(0.05*b+0.15))^2);0;t+0.01 # laranja; grosso; nome B | curva 0.5*exp(-((x-c)/(0.05*c+0.15))^2);0;t+0.01 # rosa; grosso; nome C | fala {g>1.8 ? "Rápido demais: os picos quase se juntam." : g<0.6 ? "Bem separados, mas demora muito." : "A área de cada pico diz quanto há de cada substância."}
? Uma mancha andou 3,6 cm e o solvente 6 cm. Qual o $R_f$?
- Divida. :: \frac{3,6}{6}
* 0,6
! 3.6/6 = 0.6
`;
