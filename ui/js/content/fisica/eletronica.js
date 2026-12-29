export default String.raw`
# Circuitos com capacitor, bobina e eletrônica | intermediario
> Do carregador do celular ao rádio.

## Medir: voltímetro, amperímetro e ponte
O **voltímetro** entra em paralelo e quase não deixa passar corrente. O **amperímetro** entra em série e quase não resiste. A ponte de Wheatstone mede resistências comparando.
$ \frac{R_1}{R_2}=\frac{R_3}{R_x}
% x -4;4 | y -2.5;2.5 | eq | eixos nao | mover r;150;20;400;5;Resistor ajustável;Ω | seg -2.4;0;0;2 # claro; grosso | seg 0;2;2.4;0 # claro; grosso | seg -2.4;0;0;-2 # claro; grosso | seg 0;-2;2.4;0 # claro; grosso | seg 0;2;0;-2 # cinza | circ 0;0;0.5 # ouro; cheio; nome {12*(200/300-r/(r+120))|2} V | texto -1.75;1.3;100 Ω # azul; grosso | texto 1.75;1.3;200 Ω # azul; grosso | texto -1.8;-1.3;120 Ω # laranja; grosso | texto 1.8;-1.3;{r|0} Ω # laranja; grosso | fala {abs(200/300-r/(r+120))<0.004 ? "Equilíbrio: zero volt no meio, e 100/200 = 120/240." : "Desequilibrada. Ajuste até zerar."}
? Numa ponte equilibrada com 10, 20 e 15 Ω, qual o quarto resistor?
- Mesma razão. :: \frac{20\cdot15}{10}
* 30 Ω
! 20*15/10 = 30

## Carga e descarga: circuito RC
O capacitor enche rápido no começo e devagar no fim. Em $5RC$ está praticamente cheio. É o tempo do pisca-pisca.
$ V=V_0\left(1-e^{-t/RC}\right)
% x 0;10 | y 0;10.8 | eixos Tempo (s);Tensão (V) | mover R;10;1;30;0.5;Resistor;kΩ | mover C;100;10;300;5;Capacitor;µF | var k;R*C/1000 | curva 10*(1-exp(-x/k)) # azul; grosso; nome tensão | curva 10*exp(-x/k) # laranja; nome corrente (relativa) | vert k # ouro; tracejado; nome RC | horiz 6.32 # cinza; tracejado | fala RC = {k|2} s. Nesse tempo chega a 63% da carga.
? 47 kΩ com 100 µF. Quanto vale RC?
- Multiplique. :: 47.000\cdot10^{-4}
* 4,7 s
! 47000*1e-4 = 4.7

## Ressonância RLC
Bobina e capacitor trocam energia num ritmo próprio. Girar o botão do rádio é mudar esse ritmo.
$ f_0=\frac{1}{2\pi\sqrt{LC}}
% x 0.2;2.5 | y 0;1.15 | eixos Frequência (MHz);Sinal recebido | mover C;150;60;500;2;Capacitor;pF | mover q;20;4;60;1;Qualidade Q | var f;1000/(2*pi*sqrt(100*C)) | curva 1/sqrt(1+(q*(x/f-f/x))^2) # azul; grosso | vert f # ouro; tracejado; nome {f|2} MHz | cada k;0;5 > ponto 0.6+k*0.28;1/sqrt(1+(q*((0.6+k*0.28)/f-f/(0.6+k*0.28)))^2) # laranja; grosso | fala Com 100 µH, sintoniza {f*1000|0} kHz. Cada ponto laranja é uma estação. {q<9 ? "Q baixo: estações misturadas." : "Q alto: separa bem."}
? $L=1$ mH e $C=1$ µF. Qual a frequência de ressonância?
- Aplique. :: \frac{1}{2\pi\sqrt{10^{-9}}}
* 5,03 kHz
! 1/(2*pi*sqrt(1e-9)) = 5033

## Retificar e amplificar
O **diodo** transforma vaivém em sentido único: é o carregador. O **amplificador operacional** aumenta sinais fracos: é o fone e o eletrocardiograma.
$ G=1+\frac{R_2}{R_1}
% x 0;3 | y -1.3;1.4 | eixos Ciclos;Tensão | mover c;0.5;0;1;0.01;Filtro (capacitor) | escolha k;2;Ligação;1=Um diodo,2=Ponte de quatro | curva sin(tau*x) # cinza; tracejado; nome entrada | curva k==1 ? max(max(0,sin(tau*x)),c*(1-(1-c)*0.6)*max(0,1-((x+0.75)%1)*(1.2-c))*(x<0.25 ? 0 : 1)) : max(abs(sin(tau*x)),c*(1-(1-c)*0.6)*max(0,1-((x+0.25)%0.5)*(1.6-1.5*c))*(x<0.25 ? 0 : 1)) # laranja; grosso; nome saída | fala {c<0.1 ? "Sem filtro sobram morros." : c>0.9 ? "Com capacitor grande fica quase reta: corrente contínua." : "O capacitor segura a tensão entre os morros."}
? $R_1=1$ kΩ e $R_2=99$ kΩ. Qual o ganho?
- Aplique. :: 1+99
* 100
! 1+99/1 = 100
`;
