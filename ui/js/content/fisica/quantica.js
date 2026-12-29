export default String.raw`
# Mecânica quântica | avancado
> Em tamanho de átomo, as coisas são ondas de possibilidade.

## Quantização e efeito fotoelétrico
A luz chega em pacotes, os **fótons**. Luz fraca e azul arranca elétrons do metal. Luz forte e vermelha, não. O que conta é a energia de cada pacote, e não a quantidade.
$ E=hf,\qquad E_c=hf-\phi
% x 200;800 | y -0.5;5 | eixos Comprimento de onda (nm);Energia do elétron (eV) | mover l;400;210;780;5;Luz;nm | mover p;2.3;1.9;4.5;0.05;Trabalho para sair do metal;eV | curva max(0,1240/x-p) # azul; grosso | vert 1240/p # rosa; tracejado; nome limite {1240/p|0} nm | ponto l;max(0,1240/l-p) # ouro; grosso | espectro 380;750;-0.5;-0.32 | fala Fóton de {1240/l|2} eV. {1240/l>p ? "Arranca o elétron, que sai com " + num(1240/l-p,2) + " eV." : "Não arranca nada, por mais forte que seja a luz: faltam " + num(p-1240/l,2) + " eV."}
? Luz de 250 nm incide em metal com $\phi=3,0$ eV. Com que energia sai o elétron?
- Fóton. :: \frac{1240}{250}=4,96
- Subtraia. :: 1,96
* 1,96 eV
! 1240/250-3 = 1.96

## Dualidade e princípio da incerteza
Toda partícula tem um comprimento de onda. E não dá para saber posição e velocidade com precisão total ao mesmo tempo: não é falha do aparelho, é da natureza.
$ \lambda=\frac hp,\qquad\Delta x\,\Delta p\ge\frac\hbar2
% x -6;6 | y -1.4;2.4 | eixos limpo | mover s;1;0.3;3;0.05;Incerteza na posição | tempo t;0;6.2832;2 | curva 0.9+exp(-x^2/(4*s^2))*cos(6*x-t*2)*0.9 # azul; grosso; nome posição | curva -1.3+1.5*exp(-(x)^2*s^2*1.2) # laranja; grosso; nome velocidade | fala Posição mais {s<1 ? "definida, velocidade mais espalhada." : "espalhada, velocidade mais definida."} O produto das duas incertezas nunca desce de um mínimo.
? Qual o comprimento de onda de um elétron a $10^6$ m/s? ($h=6,63\cdot10^{-34}$, $m=9,11\cdot10^{-31}$)
- De Broglie. :: \frac{6,63\cdot10^{-34}}{9,11\cdot10^{-25}}
* 0,73 nm
! 6.63e-34/(9.11e-31*1e6)*1e9 = 0.7278

## Equação de Schrödinger e poço quântico
A função de onda $\psi$ evolui de forma exata, e $|\psi|^2$ dá a chance de achar a partícula em cada lugar. Presa numa caixa, ela só pode ter certas energias, como as notas de uma corda.
$ -\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V\psi=E\psi
$ E_n=\frac{n^2h^2}{8mL^2}
% x -0.3;1.3 | y -0.4;5 | eixos nao | mover n;2;1;6;1;Nível n | tempo t;0;6.2832;3 | seg 0;-0.2;0;5 # claro; grosso | seg 1;-0.2;1;5 # claro; grosso | seg 0;-0.2;1;-0.2 # claro; grosso | curva 3.4+0.9*sin(n*pi*x)*cos(t);0;1 # azul; grosso | curva 3.4;0;1 # cinza; tracejado | curva 0.4+1.4*sin(n*pi*x)^2;0;1 # laranja; grosso | area 0.4+1.4*sin(n*pi*x)^2;0;1 # laranja; luz 0.15 | texto 0.5;4.75;onda ψ # azul | texto 0.5;2.15;chance de achar # laranja | fala Nível {n|0}: energia {n^2|0} vezes a do primeiro. {n==1 ? "A partícula aparece mais no meio da caixa." : n==2 ? "Há 1 ponto dentro da caixa onde a partícula nunca aparece." : "Dentro da caixa, a partícula nunca aparece nos pontos em que a onda é zero."}
? Num poço, o nível 1 tem 2 eV. Qual a energia do fóton que leva ao nível 3?
- $E_3=9\cdot2$. :: 18-2
* 16 eV
! 9*2-2 = 16

## Efeito túnel
Uma partícula pode atravessar uma barreira sem ter energia para passar por cima. A chance cai rápido com a espessura. É assim que o Sol funde hidrogênio e que a memória do celular grava dados.
$ T\approx e^{-2\kappa a},\qquad\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}
% x -6;6 | y -1.6;2.4 | eixos nao | mover a;0.8;0.2;2.4;0.05;Espessura da barreira | mover k;1.2;0.4;2.5;0.05;Altura que falta | tempo t;0;6.2832;2 | ret a/2;0.7;a;3 # ouro; cheio | curva sin(4*x-t);-6;0 # azul; grosso | curva sin(-t)*exp(-k*x);0;a # laranja; grosso | curva exp(-k*a)*sin(4*(x-a)-t);a;6 # azul; grosso | fala Do outro lado sobra {100*exp(-k*a)|1}% da altura da onda, uma chance de {100*exp(-2*k*a)|2}% de atravessar.
? Se $\kappa=5$ nm⁻¹ e a barreira tem 0,3 nm, qual a chance aproximada?
- Aplique. :: e^{-2\cdot5\cdot0,3}=e^{-3}
* 5%
! exp(-3) = 0.0498

## Spin, emaranhamento e qubits
O spin é um giro que só admite duas respostas: para cima ou para baixo. Antes de medir, o estado pode ser uma **superposição** das duas, um ponto na esfera de Bloch. Duas partículas emaranhadas dividem um só estado, a qualquer distância.
$ |\psi\rangle=\cos\frac\theta2|0\rangle+e^{i\varphi}\operatorname{sen}\frac\theta2|1\rangle
%% alcance 5.4 | cam 0.6;0.3 | mover t;60;0;180;1;Ângulo θ;° | mover f;40;0;360;5;Fase φ;° | sup 1.4*cos(u)*cos(v);1.4*sin(u)*cos(v);1.4*sin(v);0;tau;-pi/2;pi/2;30;16 # azul; luz 0.2 | seta 0;0;0;1.4*sind(t)*cosd(f);1.4*sind(t)*sind(f);1.4*cosd(t) # ouro; grosso; nome ψ | texto 0;0;1.65;0 # branco | texto 0;0;-1.6;1 # branco | curva 1.4*cos(u);1.4*sin(u);0;0;tau # cinza | seg 0;0;-1.4;0;0;1.4 # cinza; tracejado | fala Chance de medir 0: {100*cosd(t/2)^2|1}%. Chance de medir 1: {100*sind(t/2)^2|1}%. A fase não muda essas chances, mas muda a interferência.
? Um qubit tem $\theta=90°$. Qual a chance de medir 0?
- Aplique. :: \cos^245°
* 50%
! cosd(45)^2 = 0.5
`;
