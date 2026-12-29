export default String.raw`
# Geração e transmissão de energia | intermediario
> Da barragem à tomada.

## Geradores e receptores
Toda pilha tem uma resistência por dentro. Quanto mais corrente se pede, mais a tensão cai.
$ U=\varepsilon-ri
% x 0;12 | y 0;14 | eixos Corrente (A);Tensão (V) | mover r;1;0.2;4;0.1;Resistência interna;Ω | mover R;4;0.2;20;0.1;Resistência ligada;Ω | curva max(0,12-r*x) # azul; grosso; nome bateria | curva R*x # laranja; nome aparelho | ponto 12/(r+R);12*R/(r+R) # ouro; grosso; nome {12/(r+R)|2} A | fala Entrega {144*R/(r+R)^2|1} W de um máximo de {36/r|1} W. {abs(R-r)<0.15 ? "Potência máxima: resistências iguais." : ""}
? Bateria de 12 V e 0,5 Ω liga um motor que puxa 6 A. Qual a tensão?
- Desconte a queda. :: 12-0,5\cdot6
* 9 V
! 12-0.5*6 = 9

## Trifásica
Três ondas desencontradas de 120° dão potência constante, sem pulsar. Por isso motores grandes são trifásicos.
$ V_{linha}=\sqrt3\,V_{fase}
% x 0;2 | y -1.6;2 | eixos Ciclos;Tensão | tempo t;0;2;5 | curva sin(tau*x) # azul; grosso; nome fase A | curva sin(tau*x-tau/3) # laranja; grosso; nome fase B | curva sin(tau*x-2*tau/3) # ouro; grosso; nome fase C | curva sin(tau*x)^2+sin(tau*x-tau/3)^2+sin(tau*x-2*tau/3)^2 # branco; tracejado; nome potência total | vert t # cinza | fala A soma das três tensões é sempre zero, e a potência total fica parada em 1,5.
? Fase de 127 V. Qual a tensão entre duas fases?
- Raiz de 3. :: 127\sqrt3
* 220 V
! 127*sqrt(3) = 220

## Por que alta tensão
Aumentar a tensão 10 vezes diminui a corrente 10 vezes e a perda no fio **100 vezes**.
$ P_{\text{perda}}=R\left(\frac{P}{V}\right)^2
% x 10;800 | y 0;55 | eixos Tensão da linha (kV);Energia perdida (%) | mover V;138;15;790;5;Tensão;kV | mover P;100;10;400;10;Potência;MW | curva min(80,100*20*P/x^2) # azul; grosso | ponto V;min(55,100*20*P/V^2) # ouro; grosso; nome {100*20*P/V^2|2}% | fala Linha de 20 Ω levando {P|0} MW a {V|0} kV: perde {20*(P/V)^2|2} MW no caminho.
? A 100 kV uma linha perde 8%. E a 400 kV?
- Inverso do quadrado. :: \frac{8}{16}
* 0,5%
! 8/(400/100)^2 = 0.5

## Fontes de energia
Quase tudo é girar um gerador: com água, vento, vapor de carvão, gás ou urânio. A solar é a exceção: luz direto em eletricidade.
$ P_{\text{vento}}=\frac12\rho Av^3C_p,\qquad C_p\le0,593
% x 0;26 | y 0;4.6 | eixos Vento (m/s);Potência (MW) | mover d;110;40;160;5;Diâmetro da hélice;m | mover v;9;0;25;0.5;Vento;m/s | curva x<3 ? 0 : x>24 ? 0 : min(3.5,0.5*1.2*pi*d^2/4*x^3*0.42/1e6) # azul; grosso | ponto v;v<3||v>24 ? 0 : min(3.5,0.5*1.2*pi*d^2/4*v^3*0.42/1e6) # ouro; grosso | fala {v<3 ? "Vento fraco: parada." : v>24 ? "Vento forte demais: trava para não quebrar." : "Gera " + num(min(3.5,0.5*1.2*pi*d^2/4*v^3*0.42/1e6),2) + " MW."} Dobrar o vento multiplica a força por 8, até o limite do gerador.
? O vento passa de 6 para 12 m/s. Quanto cresce a potência disponível?
- Cubo. :: 2^3
* 8 vezes
! 2^3 = 8
`;
