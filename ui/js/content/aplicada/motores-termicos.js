export default String.raw`
# Motores térmicos e refrigeração | avancado
> Calor vira movimento, e movimento leva calor embora.

## Ciclo Otto
Admite, comprime, explode, expulsa. É o motor do carro a gasolina e etanol. Mais compressão, mais rendimento.
$ \eta=1-\frac{1}{r^{\gamma-1}}
% x -0.6;11 | y -0.6;6 | eixos nao | tempo t;0;4;6 | var y;1.6+1.2*cos(t*pi) | seg 0;0.4;0;5 # claro; grosso | seg 2.6;0.4;2.6;5 # claro; grosso | seg 0;5;0.7;5 # claro; grosso | seg 1.9;5;2.6;5 # claro; grosso | ret 1.3;(y+1.3+5)/2;2.5;5-y-1.3 # cheio; luz 0.5; cor t<1 ? "azul" : t<2 ? "verde" : t<3 ? "laranja" : "cinza" | ret 1.3;y+0.8;2.5;1 # ouro; cheio | seg 1.3;y+0.3;1.3+0.5*sin(t*pi);-0.1 # claro; grosso | seta 0.4;5.9;0.7;5.1 # azul; grosso; se t<1 | seta 2;5.1;2.4;5.9 # cinza; grosso; se t>=3 | circ 1.3;4.85;0.35 # rosa; cheio; se t>=2&&t<2.25 | param 4.4+u*0.9;0.4+(1/u^1.35)*0.95*1.2;1;6 # verde | param 4.4+u*0.9;0.4+4.6/u^1.35;1;6 # laranja | texto 7.2;5.2;{t<1 ? "admissão" : t<2 ? "compressão" : t<3 ? "expansão" : "escape"} # branco; grosso | ponto t<1 ? 5.3+4.5*t : t<2 ? 9.8-4.5*(t-1) : t<3 ? 5.3+4.5*(t-2) : 9.8-4.5*(t-3);t<1 ? 0.5 : t<2 ? 0.4+1.14/((9.8-4.5*(t-1)-4.4)/0.9)^1.35 : t<3 ? 0.4+4.6/((5.3+4.5*(t-2)-4.4)/0.9)^1.35 : 0.5 # ouro; grosso | fala {t<1 ? "Desce e puxa ar com combustível." : t<2 ? "Sobe e aperta a mistura." : t<3 ? "A faísca explode e empurra: só este tempo faz força." : "Sobe e expulsa a fumaça."}
? Qual o rendimento ideal com taxa 10 e $\gamma=1,4$?
- Aplique. :: 1-10^{-0,4}
* 60%
! 1-10^-0.4 = 0.6019

## Diesel, turbina e vapor
O diesel comprime tanto que nem precisa de faísca. A turbina queima sem parar. Usinas fervem água e giram pás com o vapor.
$ \eta_{\text{Brayton}}=1-r_p^{(1-\gamma)/\gamma}
% x 1;24 | y 0;0.8 | eixos Taxa de compressão;Rendimento ideal | mover r;10;2;23;0.5;Taxa de compressão | curva 1-x^-0.4 # azul; grosso; nome Otto | curva 1-x^-0.4*(2.2^1.4-1)/(1.4*1.2) # laranja; grosso; nome Diesel | curva 1-x^(-0.4/1.4) # verde; grosso; nome turbina (razão de pressão) | ponto r;1-r^-0.4 # ouro; grosso; nome {100*(1-r^-0.4)|0}% | fala O Diesel rende menos na mesma taxa, mas trabalha com taxas de 16 a 22, onde o Otto já teria explodido antes da hora.
? Uma turbina com razão de pressão 16. Qual o rendimento ideal?
- Aplique. :: 1-16^{-0,2857}
* 54,7%
! 1-16^(-0.4/1.4) = 0.547

## Refrigeração e ar-condicionado
Não se fabrica frio: tira-se calor de dentro e joga-se fora. Um fluido evapora lá dentro e condensa cá fora. Com 1 kWh, move-se 3 ou 4 de calor.
$ \text{COP}=\frac{Q_f}{W}\le\frac{T_f}{T_q-T_f}
% x -5;5 | y -2.6;2.6 | eixos nao | mover d;25;8;50;1;Diferença de temperatura;°C | tempo t;0;1;3 | ret 0;1.7;5;0.9 # laranja; cheio; nome condensa: solta calor | ret 0;-1.7;5;0.9 # azul; cheio; nome evapora: puxa calor | circ -3.7;0;0.7 # ouro; cheio; nome compressor | poli 3.2;0.5;4.2;0.5;3.7;0;4.2;-0.5;3.2;-0.5;3.7;0 # claro; cheio | seg -3.7;0.7;-3.7;1.7 # claro | seg -3.7;1.7;-2.5;1.7 # claro | seg 2.5;1.7;3.7;1.7 # claro | seg 3.7;1.7;3.7;0.5 # claro | seg 3.7;-0.5;3.7;-1.7 # claro | seg 3.7;-1.7;2.5;-1.7 # claro | seg -2.5;-1.7;-3.7;-1.7 # claro | seg -3.7;-1.7;-3.7;-0.7 # claro | cada k;0;7 > ponto ((k/8+t)%1)<0.35 ? -3.7+7.4*((k/8+t)%1)/0.35 : ((k/8+t)%1)<0.5 ? 3.7 : ((k/8+t)%1)<0.85 ? 3.7-7.4*(((k/8+t)%1)-0.5)/0.35 : -3.7;((k/8+t)%1)<0.35 ? 1.7 : ((k/8+t)%1)<0.5 ? 1.7-3.4*(((k/8+t)%1)-0.35)/0.15 : ((k/8+t)%1)<0.85 ? -1.7 : -1.7+3.4*(((k/8+t)%1)-0.85)/0.15 # branco | texto 0;0.1;{0.4*293/d|1} de calor # ouro; grosso | texto 0;-0.55;para cada 1 de energia elétrica # claro | fala Limite de Carnot com {d|0} °C de diferença: {293/d|1}. Aparelhos reais chegam a perto de 40% disso, {0.4*293/d|1}.
? Um ar-condicionado de 9.000 BTU/h (2,64 kW) gasta 0,8 kW. Qual o COP?
- Divida. :: \frac{2,64}{0,8}
* 3,3
! 2.64/0.8 = 3.3
`;
