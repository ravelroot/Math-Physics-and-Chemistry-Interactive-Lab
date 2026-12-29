export default String.raw`
# Luz, sombra e cor | basico
> A luz anda reto, e isso explica sombras, eclipses e fotografias.

## Sombra, penumbra e eclipses
Fonte pequena faz sombra nítida. Fonte grande faz uma borda cinza, a **penumbra**. Eclipse é a sombra da Lua na Terra, ou da Terra na Lua.
$ \frac{h}{H}=\frac{d}{D}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover s;0.8;0.05;1.4;0.05;Tamanho da fonte | mover x;-0.5;-2.6;2;0.05;Posição do objeto | circ -4.2;0;s # ouro; cheio; luz 0.8 | circ x;0;0.6 # azul; cheio | seg 4;-2.3;4;2.3 # claro; grosso | var u;0.6+(0.6-s)*(4-x)/(x+4.2) | var p;0.6+(0.6+s)*(4-x)/(x+4.2) | seg -4.2;s;4;-0+(s+(0.6-s)*8.2/(x+4.2)) # laranja | seg -4.2;-s;4;-(s+(0.6-s)*8.2/(x+4.2)) # laranja | seg -4.2;s;4;s+(-0.6-s)*8.2/(x+4.2) # escuro | seg -4.2;-s;4;-s+(0.6+s)*8.2/(x+4.2) # escuro | seg 4;-min(2.3,p);4;min(2.3,p) # cinza; grosso | seg 4;-max(0,u);4;max(0,u) # rosa; grosso; se u>0 | fala {u>0 ? "Rosa: sombra total. Cinza: penumbra." : "A ponta da sombra não chega à tela: eclipse anular, com um anel de luz em volta."}
? Um poste faz sombra de 6 m quando uma régua de 1 m faz 0,75 m. Qual a altura?
- Triângulos semelhantes. :: \frac{6}{0,75}
* 8 m
! 6/0.75 = 8

## Cores
Um objeto vermelho **devolve** o vermelho e engole o resto. A tela soma luzes: vermelho, verde e azul. A tinta tira: ciano, magenta e amarelo.
$ R+G=\text{amarelo},\quad G+B=\text{ciano},\quad R+B=\text{magenta}
%= cores
? Que cor tem uma camiseta azul sob luz só vermelha?
- Não há azul para devolver. :: \text{absorve o vermelho}
* Preta

## Reflexão total e fibra óptica
Passando do ângulo limite, a luz não sai do vidro. Ela fica quicando lá dentro por quilômetros: é a fibra que traz a internet.
$ \operatorname{sen}L=\frac{n_2}{n_1}
% x -5;5 | y -1.8;1.8 | eixos nao | mover a;65;20;85;1;Ângulo com a normal;° | mover n;1.5;1.1;2.4;0.01;Índice do vidro | tempo t;0;1;3 | ret 0;0;10;1.6 # azul; cheio; luz 0.2 | var ok;sind(a)>1/n ? 1 : 0 | var p;1.6*tand(a) | cada k;0;11 > seg -5+k*p;k%2==0 ? -0.8 : 0.8;-5+(k+1)*p;k%2==0 ? 0.8 : -0.8 # laranja; grosso; se ok==1&&k*p<10 | seg -5;-0.8;-5+p;0.8 # laranja; grosso; se ok==0 | seg -5+p;0.8;-5+p+1*n*sind(a)/sqrt(max(0.0001,1-(n*sind(a))^2));1.8 # laranja; grosso; se ok==0 | ponto -5+10*t;(abs(((10*t/p)%2)-1)*-2+1)*0.8 # ouro; grosso; se ok==1 | fala Ângulo limite: {asind(1/n)|1}°. {ok==1 ? "Reflexão total: a luz fica presa e viaja." : "A luz escapa para o ar."}
? Qual o ângulo limite do diamante ($n=2,42$) para o ar?
- Aplique. :: \operatorname{sen}L=\frac{1}{2,42}
* 24,4°
! asind(1/2.42) = 24.4

## Intensidade e distância
Dobre a distância da lâmpada e ela ilumina 4 vezes menos: a mesma luz se espalha numa área maior.
$ E=\frac{I}{d^2}
%% alcance 9 | cam 1.1;0.3 | mover d;2;1;4;0.05;Distância | ponto -2.6;0;0 # ouro | bola -2.6;0;0;0.18 # ouro | poli -1.6;-0.4;-0.4;-1.6;0.4;-0.4;-1.6;0.4;0.4;-1.6;-0.4;0.4 # azul; luz 0.6 | poli -2.6+d;-0.4*d;-0.4*d;-2.6+d;0.4*d;-0.4*d;-2.6+d;0.4*d;0.4*d;-2.6+d;-0.4*d;0.4*d # laranja; luz 0.6 | cada k;0;3 > seg -2.6;0;0;-2.6+d;(k%3==0 ? 0.4 : -0.4)*d;(k<2 ? 0.4 : -0.4)*d # ouro | fala A {d|2} m, a luz que cobria 1 quadrado cobre {d^2|2}. A iluminação cai para {100/d^2|0}%.
? Uma lâmpada dá 200 lux a 1 m. Quanto dá a 4 m?
- Inverso do quadrado. :: \frac{200}{16}
* 12,5 lux
! 200/16 = 12.5
`;
