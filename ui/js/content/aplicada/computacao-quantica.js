export default String.raw`
# Computação quântica | avancado
> Contas feitas com ondas de possibilidade.

## Qubits e superposição
Um bit é 0 ou 1. Um **qubit** é uma mistura dos dois até ser medido. $n$ qubits guardam $2^n$ números de uma vez, mas a medida só entrega um resultado.
$ |\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad|\alpha|^2+|\beta|^2=1
% x -1.5;1.9 | y -1.5;1.5 | eq | eixos nao | mover t;30;0;360;1;Ângulo do estado;° | circ 0;0;1 # cinza | seta 0;0;1.2;0 # claro; nome 0 | seta 0;0;0;1.2 # claro; nome 1 | seta 0;0;cosd(t);sind(t) # ouro; grosso | seg cosd(t);sind(t);cosd(t);0 # azul; tracejado | seg cosd(t);sind(t);0;sind(t) # laranja; tracejado | fala Chance de sair 0: {100*cosd(t)^2|0}%. Chance de sair 1: {100*sind(t)^2|0}%.
? $\alpha=0,6$. Qual a chance de medir 1?
- O resto. :: 1-0,36
* 64%
! 1-0.6^2 = 0.64

## Portas quânticas
Portas são **rotações**. A de Hadamard cria superposição. A CNOT emaranha dois qubits. Toda porta tem volta, porque é uma matriz unitária.
$ H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
%% alcance 5.4 | cam 0.7;0.3 | escolha g;1;Porta;1=X (inverte),2=H (superpõe),3=Z (muda a fase) | tempo t;0;1;3;vez | var a;pi*t | sup 1.4*cos(u)*cos(v);1.4*sin(u)*cos(v);1.4*sin(v);0;tau;-pi/2;pi/2;30;16 # azul; luz 0.18 | seta 0;0;0;g==1 ? 0 : g==2 ? 0.7*(1-cos(a)) : 1.4*cos(a);g==1 ? -1.4*sin(a) : g==2 ? -0.99*sin(a) : 1.4*sin(a);g==1 ? 1.4*cos(a) : g==2 ? 1.4*(0.5+0.5*cos(a)) : 0 # ouro; grosso | texto 0;0;1.65;0 # branco | texto 0;0;-1.65;1 # branco | curva 1.4*cos(u);1.4*sin(u);0;0;tau # cinza | fala {g==1 ? "X gira meia volta em torno de x: leva 0 em 1." : g==2 ? "H leva 0 ao equador: metade 0, metade 1." : "Z gira a fase de um estado que já está no equador."}
? Aplique H duas vezes em |0⟩. O que volta?
- $H^2=I$. :: \frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}
* |0⟩

## Algoritmos quânticos
**Grover** acha um item entre $N$ em $\sqrt N$ passos. **Shor** fatora números e quebraria o RSA. O ruído ainda atrapalha, e por isso já se troca a criptografia por outra resistente.
$ \text{passos}\approx\frac\pi4\sqrt N
% x -0.6;15.6 | y -0.4;1.15 | eixos Item;Amplitude | mover m;9;0;15;1;Item procurado | atos p;1;Todos iguais: 6% de chance cada.;Uma rodada: o certo cresce.;Duas rodadas.;Três rodadas: 96% de chance.;Quatro: passou do ponto e começa a cair. | barras n==m ? sin((2*floor(p)+1)*asin(0.25)) : cos((2*floor(p)+1)*asin(0.25))/sqrt(15);0;15 # azul | ponto m;sin((2*min(4,floor(p))+1)*asin(0.25)) # ouro; grosso
? Quantos passos o Grover usa em 1 milhão de itens?
- Aplique. :: \frac\pi4\cdot1000
* 785
! pi/4*sqrt(1e6) = 785.4
`;
