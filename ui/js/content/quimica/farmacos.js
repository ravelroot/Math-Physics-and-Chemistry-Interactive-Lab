export default String.raw`
# Remédios, alimentos e o dia a dia | intermediario
> A química que você toma, come e usa no banho.

## Como um remédio age
A molécula encaixa num alvo do corpo, como chave na fechadura. Pouco não faz efeito, muito faz mal: há uma **janela** segura.
$ E=\frac{E_{\max}[D]}{EC_{50}+[D]}
% x -3;3 | y 0;1.12 | eixos Dose (log);Fração das pessoas | mover j;1.6;0.3;2.6;0.05;Distância até a dose tóxica | mover d;0.4;-2.8;2.8;0.05;Dose | curva 1/(1+10^(-1.6*(x+0.8))) # verde; grosso; nome efeito | curva 1/(1+10^(-1.6*(x+0.8-j))) # rosa; grosso; nome toxicidade | vert d # ouro; tracejado | fala Efeito em {100/(1+10^(-1.6*(d+0.8)))|0}% e toxicidade em {100/(1+10^(-1.6*(d+0.8-j)))|0}% das pessoas. {j<0.8 ? "Janela estreita: exige exame de sangue." : "Janela larga: mais seguro."} Figura conceitual, não serve para calcular doses.
? A dose tóxica mediana é 500 e a eficaz é 25. Qual o índice terapêutico?
- Razão. :: \frac{500}{25}
* 20
! 500/25 = 20

## Tempo no corpo
O corpo elimina metade a cada meia-vida. Doses repetidas se acumulam até um patamar, em cerca de 5 meias-vidas.
$ C=C_0\left(\frac12\right)^{t/t_{1/2}}
% x 0;48 | y 0;2.6 | eixos Horas;Quantidade no corpo (doses) | mover h;6;2;20;0.5;Meia-vida;h | mover i;8;4;24;1;Intervalo entre doses;h | curva sum(k,0,floor(x/i),0.5^((x-k*i)/h)) # azul; grosso | horiz 1/(1-0.5^(i/h)) # laranja; tracejado; nome pico final | fala Tomando a cada {i|0} h, o pico estabiliza em {1/(1-0.5^(i/h))|2} doses. Ilustração do acúmulo: horários e doses são os da receita.
? Meia-vida de 4 h. Que fração sobra depois de 12 h?
- Três meias-vidas. :: \frac{1}{2^3}
* 12,5%
! 0.5^(12/4) = 0.125

## Alimentos e cozinha
A crosta do pão é a reação de **Maillard**, entre açúcar e proteína, acima de 140 °C. Fermento solta CO₂. Limão evita que a maçã escureça.
$ 2\text{NaHCO}_3\to\text{Na}_2\text{CO}_3+\text H_2\text O+\text{CO}_2
% x 0;60 | y 0;240 | eixos Minutos no forno;Temperatura (°C) | mover F;200;120;230;5;Forno;°C | curva F-(F-25)*exp(-x/9) # laranja; grosso; nome casca | curva 98-73*exp(-(x/22)^2) # azul; grosso; nome miolo | horiz 140 # ouro; tracejado; nome começa a dourar | fala {F<142 ? "Não chega a dourar." : "A casca passa de 140 °C em " + num(9*ln((F-25)/(F-140)),0) + " min e doura."} O miolo não passa de 100 °C, porque tem água.
? Quanto gás (mol) soltam 8,4 g de bicarbonato (84 g/mol) no calor?
- 2 dão 1. :: \frac{0,1}{2}
* 0,05 mol
! 8.4/84/2 = 0.05

## Sabões, cosméticos e plásticos
Sabão faz espuma e leva gordura. Protetor solar absorve ou reflete ultravioleta. Fator 30 deixa passar $\frac1{30}$.
$ \text{bloqueio}=1-\frac{1}{FPS}
% x 1;100 | y 0;105 | eixos Fator de proteção;UVB bloqueado (%) | mover f;30;2;99;1;FPS | curva 100*(1-1/x) # azul; grosso | ponto f;100*(1-1/f) # ouro; grosso; nome {100*(1-1/f)|1}% | fala Do 30 para o 60 o ganho é pequeno: de 96,7% para 98,3%. Reaplicar a cada 2 horas importa mais.
? Quanto o FPS 50 deixa passar?
- Inverso. :: \frac{1}{50}
* 2%
! 1/50 = 0.02
`;
