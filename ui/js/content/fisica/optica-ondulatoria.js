export default String.raw`
# Óptica ondulatória | avancado
> Quando a luz se comporta como água.

## Interferência e fenda dupla
Duas fendas, luz passando por ambas: na tela aparecem faixas claras e escuras. Onde os caminhos diferem de um comprimento de onda inteiro, soma. De meio, some.
$ d\,\operatorname{sen}\theta=m\lambda,\qquad\Delta y=\frac{\lambda L}{d}
%= ondas | 2
? Fendas a 0,2 mm, tela a 1 m, luz de 600 nm. Qual a distância entre as faixas?
- Aplique. :: \frac{600\cdot10^{-9}\cdot1}{2\cdot10^{-4}}
* 3 mm
! 600e-9/2e-4 = 0.003

## Difração
Ao passar por uma abertura parecida com o comprimento de onda, a luz se abre em leque. Fenda mais estreita, leque mais largo. É o limite de qualquer microscópio e telescópio.
$ a\,\operatorname{sen}\theta=m\lambda,\qquad\theta_{\min}=1,22\frac\lambda D
% x -30;30 | y -0.05;1.15 | eixos Ângulo (°);Intensidade | mover a;5;1.5;15;0.1;Largura da fenda (em comprimentos de onda) | curva (sin(pi*a*sind(x)+0.000001)/(pi*a*sind(x)+0.000001))^2 # azul; grosso | vert asind(1/a) # ouro; tracejado; nome {asind(1/a)|1}° | vert -asind(1/a) # ouro; tracejado | fala Fenda de {a|1} comprimentos de onda: a mancha central se abre até {asind(1/a)|1}° de cada lado.
? Luz de 500 nm passa por fenda de 0,01 mm. A que ângulo está o primeiro escuro?
- Aplique. :: \operatorname{sen}\theta=\frac{5\cdot10^{-7}}{10^{-5}}
* 2,9°
! asind(0.05) = 2.866

## Polarização
A luz vibra em todas as direções de lado. O polarizador deixa passar só uma. Dois cruzados bloqueiam tudo. Óculos escuros usam isso contra reflexos, e telas LCD contra a luz de fundo.
$ I=I_0\cos^2\theta
%% alcance 8 | cam -1.0;0.3 | mover a;40;0;90;1;Ângulo entre os filtros;° | tempo t;0;6.2832;3 | curva u;0;1.1*sin(3*u-t);-3.4;0;90 # laranja; grosso | curva u;-1.1*sind(a)*cosd(a)*sin(3*u-t);1.1*cosd(a)^2*sin(3*u-t);0;3.4;90 # ouro; grosso | curva -0.02;1.4*cos(u);1.4*sin(u);0;tau # claro; grosso | cada k;-3;3 > seg 0;k*0.38*cosd(a)-1.2*sind(a)*sqrt(1-(k*0.27)^2);k*0.38*sind(a)+1.2*cosd(a)*sqrt(1-(k*0.27)^2);0;k*0.38*cosd(a)+1.2*sind(a)*sqrt(1-(k*0.27)^2);k*0.38*sind(a)-1.2*cosd(a)*sqrt(1-(k*0.27)^2) # azul | fala A {a|0}° passa {100*cosd(a)^2|1}% da luz já polarizada. {a>88 ? "Filtros cruzados: escuro." : ""}
? Luz polarizada de 80 W/m² atravessa um filtro a 60°. Quanto passa?
- Malus. :: 80\cdot0,25
* 20 W/m²
! 80*cosd(60)^2 = 20

## Dispersão, cores e películas finas
O vidro freia mais o violeta que o vermelho: o prisma abre as cores, e as gotas fazem o arco-íris. Já as cores da bolha de sabão vêm da interferência entre as duas faces da película.
$ n(\lambda)=A+\frac{B}{\lambda^2}
% x -4.5;5 | y -2.4;2.4 | eq | eixos nao | mover B;0.012;0;0.03;0.001;Dispersão do vidro | tempo t;0;1;4 | poli -1.6;-1.4;1.6;-1.4;0;1.4 # azul; cheio | seg -4.5;-0.9;-0.85;-0.09 # branco; grosso | seg -0.85;-0.09;0.8;0.12 # claro | seg 0.8;0.12;5;0.12-4.2*tand(18+900*B*(0)) # rosa; grosso | seg 0.8;0.12;5;0.12-4.2*tand(18+900*B*(1/0.36-1/0.49)) # laranja; grosso | seg 0.8;0.12;5;0.12-4.2*tand(18+900*B*(1/0.33-1/0.49)) # ouro; grosso | seg 0.8;0.12;5;0.12-4.2*tand(18+900*B*(1/0.28-1/0.49)) # verde; grosso | seg 0.8;0.12;5;0.12-4.2*tand(18+900*B*(1/0.22-1/0.49)) # azul; grosso | cada k;0;2 > ponto -4.5+3.65*((3*t+k)%3)/1;-0.9+0.81*((3*t+k)%3) # branco; se (3*t+k)%3<1 | cada k;0;2 > ponto -0.85+1.65*((3*t+k)%3-1);-0.09+0.21*((3*t+k)%3-1) # branco; se (3*t+k)%3>=1&&(3*t+k)%3<2 | cada j;0;4 > cada k;0;2 > ponto 0.8+4.2*((3*t+k)%3-2);0.12-4.2*((3*t+k)%3-2)*tand(18+900*B*(j==0 ? 0 : 1/(j==1 ? 0.36 : j==2 ? 0.33 : j==3 ? 0.28 : 0.22)-1/0.49)) # cor j==0 ? "rosa" : j==1 ? "laranja" : j==2 ? "ouro" : j==3 ? "verde" : "azul"; se (3*t+k)%3>=2 | fala {B<0.0015 ? "Sem dispersão todas as cores sairiam juntas, e não haveria arco-íris." : "Cada cor entorta um pouco diferente: vermelho menos, azul mais. O leque está exagerado."}
? Que espessura mínima de película ($n=1,4$) no ar reforça a cor de 560 nm no reflexo?
- Com inversão numa face. :: 2nt=\frac\lambda2
* 100 nm
! 560/(4*1.4) = 100
`;
