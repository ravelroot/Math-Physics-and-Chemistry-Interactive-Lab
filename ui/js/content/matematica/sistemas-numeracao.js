export default String.raw`
# Sistemas de numeração e arredondamento | basico
> Como escrevemos quantidades, dos riscos na pedra ao computador.

## Valor posicional
No nosso sistema, o mesmo algarismo vale mais conforme o lugar. No 555, o primeiro 5 vale quinhentos.
$ 4.703=4\cdot10^3+7\cdot10^2+0\cdot10+3
% x -0.5;8.5 | y -0.6;5.6 | eixos nao | mover n;2347;0;9999;1;Número | var m;floor(n/1000) | var c;floor(n/100)%10 | var d;floor(n/10)%10 | var u;n%10 | cada k;0;8 > ret 0.9;0.4+k*0.45;1.5;0.4 # rosa; cheio; se k<m | cada k;0;8 > ret 3.1;0.4+k*0.45;1.2;0.4 # laranja; cheio; se k<c | cada k;0;8 > ret 5.3;0.4+k*0.45;0.8;0.4 # ouro; cheio; se k<d | cada k;0;8 > ret 7.5;0.4+k*0.45;0.4;0.4 # azul; cheio; se k<u | texto 0.9;5;{1000*m|0} # rosa; grosso | texto 3.1;5;{100*c|0} # laranja; grosso | texto 5.3;5;{10*d|0} # ouro; grosso | texto 7.5;5;{u|0} # azul; grosso | fala {n|0} = {1000*m|0} + {100*c|0} + {10*d|0} + {u|0}.
? Quanto vale o 7 no número 27.450?
- Está na casa dos milhares. :: 7\cdot1000
* 7.000
! 7*1000 = 7000

## Números romanos
I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Símbolo menor antes do maior **subtrai**: IV = 4, XC = 90. Não havia zero, e fazer conta era um sofrimento.
$ \text{MCMXCIV}=1000+(1000-100)+(100-10)+(5-1)=1994
% x 0;10 | y 0;4 | eixos nao | mover n;1994;1;3999;1;Número | var m;floor(n/1000) | var c;floor(n/100)%10 | var d;floor(n/10)%10 | var u;n%10 | texto 5;2.6;{n|0} # branco; grosso | texto 2;1.2;{m==0 ? "–" : m==1 ? "M" : m==2 ? "MM" : "MMM"} # rosa; grosso | texto 4;1.2;{c==0 ? "–" : c==1 ? "C" : c==2 ? "CC" : c==3 ? "CCC" : c==4 ? "CD" : c==5 ? "D" : c==6 ? "DC" : c==7 ? "DCC" : c==8 ? "DCCC" : "CM"} # laranja; grosso | texto 6;1.2;{d==0 ? "–" : d==1 ? "X" : d==2 ? "XX" : d==3 ? "XXX" : d==4 ? "XL" : d==5 ? "L" : d==6 ? "LX" : d==7 ? "LXX" : d==8 ? "LXXX" : "XC"} # ouro; grosso | texto 8;1.2;{u==0 ? "–" : u==1 ? "I" : u==2 ? "II" : u==3 ? "III" : u==4 ? "IV" : u==5 ? "V" : u==6 ? "VI" : u==7 ? "VII" : u==8 ? "VIII" : "IX"} # azul; grosso | fala Cada cor é uma casa: milhares, centenas, dezenas e unidades. O traço é uma casa vazia.
? Que número é CDXLIX?
- CD = 400, XL = 40, IX = 9. :: 400+40+9
* 449
! 400+40+9 = 449

## Outras bases
O computador conta de 2 em 2, o relógio de 60 em 60. Em base $b$, cada casa vale $b$ vezes a anterior.
$ (243)_5=2\cdot25+4\cdot5+3=73
%= bases | 73 | 8
? Escreva 100 na base 5.
- Divida por 5 e guarde os restos. :: 100=4\cdot25+0\cdot5+0
* $(400)_5$
! 4*25 = 100

## Arredondamento e estimativa
Olhe o algarismo seguinte: de 5 para cima, sobe. Estimar antes de calcular evita erro grosso.
$ 3,14159\approx3,14\qquad2,718\approx2,72
% x 3;4 | y -1;1.4 | razao 3.2 | eixos nao | mover x;3.46;3;4;0.001;Número | mover d;1;0;2;1;Casas decimais | seg 3;0;4;0 # claro; grosso | cada k;0;10 > seg 3+k/10;-0.12;3+k/10;0.12 # claro | cada k;0;10 > texto 3+k/10;-0.45;{3+k/10|1} # claro | ponto x;0 # laranja; grosso; nome {x|3} | seta round(x*10^d)/10^d;1;round(x*10^d)/10^d;0.12 # ouro; grosso | texto round(x*10^d)/10^d;1.2;{round(x*10^d)/10^d|2} # ouro; grosso | fala Com {d|0} casas, {x|3} vira {round(x*10^d)/10^d|2}. O erro é {abs(x-round(x*10^d)/10^d)|3}.
? Arredonde 7,8649 para duas casas.
- A terceira casa é 4. :: 4<5
* 7,86
! round(7.8649*100)/100 = 7.86
`;
