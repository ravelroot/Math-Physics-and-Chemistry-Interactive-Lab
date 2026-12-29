export default String.raw`
# Baterias, combustíveis e hidrogênio | avancado
> Guardar energia em ligações químicas.

## Bateria de lítio
Íons de lítio vão e voltam entre dois eletrodos, como numa cadeira de balanço. Leve e com 3,7 volts.
$ \text{LiCoO}_2+\text C_6\rightleftharpoons\text{Li}_{1-x}\text{CoO}_2+\text{Li}_x\text C_6
% x -5;5 | y -2.2;2.4 | eixos nao | escolha s;1;Situação;1=Usando,-1=Carregando | tempo t;0;1;3 | ret -3.4;0;1.8;3.4 # cinza; cheio | ret 3.4;0;1.8;3.4 # azul; cheio | cada k;0;4 > seg -4.2;-1.4+k*0.7;-2.6;-1.4+k*0.7 # claro | texto -3.4;2;grafite # claro | texto 3.4;2;óxido # azul | cada k;0;9 > circ s==1 ? -3+6*((t+k/10)%1) : 3-6*((t+k/10)%1);-1.2+0.6*(k%5);0.16 # ouro; cheio | seg 0;-1.7;0;1.7 # escuro; tracejado | fala {s==1 ? "O lítio volta para o óxido e os elétrons passam pelo celular." : "O carregador empurra o lítio de volta para o grafite."} Os íons vão por dentro, os elétrons por fora.
? Bateria de 4.000 mAh e 3,7 V. Quanta energia guarda?
- Carga vezes tensão. :: 4\cdot3,7
* 14,8 Wh
! 4*3.7 = 14.8

## Combustíveis e poder calorífico
Compare por quilo e por litro. O hidrogênio ganha por quilo e perde feio por litro.
$ Q=m\cdot PCI
% x -0.6;5.6 | y 0;135 | eixos nao | escolha u;1;Comparar;1=Por quilo (MJ/kg),2=Por litro (MJ/L) | mover k;0;0;5;1;Combustível | barras u==1 ? (n==0 ? 120 : n==1 ? 50 : n==2 ? 44 : n==3 ? 43 : n==4 ? 27 : 0.9) : (n==0 ? 5 : n==1 ? 9 : n==2 ? 32 : n==3 ? 36 : n==4 ? 21 : 2.5);0;5 # laranja | cada j;0;5 > texto j;(u==1 ? (j==0 ? 120 : j==1 ? 50 : j==2 ? 44 : j==3 ? 43 : j==4 ? 27 : 0.9) : (j==0 ? 5 : j==1 ? 9 : j==2 ? 32 : j==3 ? 36 : j==4 ? 21 : 2.5))+5;{u==1 ? (j==0 ? 120 : j==1 ? 50 : j==2 ? 44 : j==3 ? 43 : j==4 ? 27 : 0.9) : (j==0 ? 5 : j==1 ? 9 : j==2 ? 32 : j==3 ? 36 : j==4 ? 21 : 2.5)|1} # branco; grosso | cada j;0;5 > texto j;4;{j==0 ? "H₂" : j==1 ? "gás natural" : j==2 ? "gasolina" : j==3 ? "diesel" : j==4 ? "etanol" : "bateria"} # cor j==k ? "ouro" : "claro" | fala {u==1 ? "O hidrogênio tem quase 3 vezes mais energia por quilo que a gasolina." : "Mesmo a 700 atm, o hidrogênio ocupa muito espaço."}
? O etanol tem 21 MJ/L e a gasolina 32. Até que razão de preço compensa?
- Divida. :: \frac{21}{32}
* 66%, perto da regra dos 70%
! 21/32 = 0.656

## Célula a combustível
Hidrogênio e oxigênio se juntam sem fogo e dão eletricidade e água. Foi ela que alimentou as naves que foram à Lua.
$ \text H_2\to2\text H^++2e^-\qquad\tfrac12\text O_2+2\text H^++2e^-\to\text H_2\text O
% x -5;5 | y -2.4;2.6 | eixos nao | tempo t;0;1;2.4 | ret 0;-0.4;1.2;3 # ouro; cheio; luz 0.3; nome membrana | ret -1;-0.4;0.6;3 # cinza; cheio | ret 1;-0.4;0.6;3 # cinza; cheio | seg -1;1.1;-1;2.1 # claro; grosso | seg -1;2.1;1;2.1 # claro; grosso | seg 1;2.1;1;1.1 # claro; grosso | cada k;0;3 > ponto -1+2*((t+k/4)%1);2.1 # azul; grosso | cada k;0;4 > ponto -4.6+3.2*((t+k/5)%1);-1.2+0.4*k # branco; grosso | cada k;0;4 > ponto -0.7+1.4*((t+k/5)%1);-1.4+0.45*k # rosa | cada k;0;3 > ponto 4.6-3.2*((t+k/4)%1);0.2+0.25*k # rosa; grosso | cada k;0;3 > ponto 1.4+3.2*((t+k/4)%1);-1.5+0.2*k # azul; grosso | texto -3.4;1.4;H₂ # branco; grosso | texto 3.4;1.6;O₂ # rosa; grosso | texto 3.4;-2;água # azul; grosso | fala Os elétrons dão a volta pelo fio, os prótons atravessam a membrana. Só sai água.
? Qual a tensão ideal? ($\Delta G=-237$ kJ/mol, $n=2$)
- $E=\frac{-\Delta G}{nF}$. :: \frac{237.000}{2\cdot96.485}
* 1,23 V
! 237000/(2*96485) = 1.228
`;
