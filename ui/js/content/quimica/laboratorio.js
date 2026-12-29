export default String.raw`
# Laboratório: vidraria, segurança e medidas | basico
> Antes de misturar qualquer coisa, saiba o que está na sua mão.

## Vidrarias e precisão
**Béquer** só dá ideia, **proveta** mede, **pipeta** e **bureta** medem com precisão. O balão volumétrico prepara a solução certa.
$ \text{erro}:\ \text{béquer}\ 5\%>\text{proveta}\ 1\%>\text{pipeta}\ 0,1\%
% x -1;11 | y -0.8;5.4 | eixos nao | mover v;45;5;95;1;Volume;mL | poli 0.2;4.6;0.2;0;2.4;0;2.4;4.6 # claro | ret 1.3;v*0.02;2.1;v*0.04 # azul; cheio | ret 4.6;v*0.024;0.9;v*0.048 # laranja; cheio | poli 4.1;5;4.1;0;5.1;0;5.1;5 # claro | cada k;1;10 > seg 4.1;k*0.48;4.5;k*0.48 # claro | poli 6.6;0;8.9;0;8.05;2.6;8.05;5;7.45;5;7.45;2.6 # claro | poli 6.65;0.05;8.85;0.05;8.85-0.0085*min(v,92)*1.0;0.05+0.0265*min(v,92);6.65+0.0085*min(v,92);0.05+0.0265*min(v,92) # rosa; cheio | texto 1.3;-0.4;béquer # azul | texto 4.6;-0.4;proveta # laranja | texto 7.75;-0.4;erlenmeyer # rosa | fala {v|0} mL: no béquer, entre {v*0.95|1} e {v*1.05|1}. Na proveta, entre {v*0.99|1} e {v*1.01|1}. Leia sempre pelo fundo da curva do líquido.
? Para medir exatos 25,00 mL, qual usar?
- Precisão de centésimos. :: \pm0,03\ \text{mL}
* Pipeta volumétrica

## Segurança e símbolos
Óculos, avental e sapato fechado. Nunca cheire direto nem prove. Ao diluir ácido, ponha **o ácido na água**, devagar: o contrário espirra fervendo.
$ \text{ácido}\to\text{água, nunca o contrário}
% x -5;5 | y -2.4;2.6 | eixos nao | escolha o;1;Ordem;1=Ácido na água,0=Água no ácido | tempo t;0;1;3 | poli -1.8;1.4;-1.8;-2;1.8;-2;1.8;1.4 # claro | ret 0;-1.15;3.5;1.6 # cheio; cor o==1 ? "azul" : "laranja"; luz 0.5 | cada k;0;4 > ponto 0.1*sin(k*3);2.4-2.7*((t+k/5)%1) # grosso; cor o==1 ? "laranja" : "azul" | cada k;0;13 > ponto (0.3+2.6*((t+k*0.37)%1))*cos(0.5+k*0.17);-0.35+3.4*((t+k*0.37)%1)-2.6*((t+k*0.37)%1)^2+0.5*sin(k) # rosa; se o==0 | texto 3.6;0.4;{o==1 ? "calmo" : "perigo"} # cor o==1 ? "verde" : "rosa"; grosso | fala {o==1 ? "Muita água absorve o calor sem ferver." : "Pouca água ferve na hora e joga ácido para fora."}
? Diluir 10 g de ácido sulfúrico solta 9 kJ. Quanto esquentam 100 g de água?
- $Q=mc\Delta T$. :: \frac{9000}{100\cdot4,18}
* 21,5 °C
! 9000/(100*4.18) = 21.5

## Algarismos e concentração na prática
Pesar, dissolver num béquer, passar para o balão, completar até o risco e agitar. O erro final é o do instrumento pior.
$ C=\frac{m}{M\,V}
% x 0;20 | y 0;2.2 | eixos Massa pesada (g);Concentração (mol/L) | mover m;5.85;0;19.5;0.05;NaCl pesado;g | escolha V;250;Balão;100=100 mL,250=250 mL,500=500 mL | curva x/58.44/(V/1000) # azul; grosso | ponto m;m/58.44/(V/1000) # ouro; grosso; nome {m/58.44/(V/1000)|3} | fala {m|2} g de sal em {V|0} mL: {m/58.44/(V/1000)|3} mol/L.
? Quanto pesar de NaOH (40 g/mol) para 500 mL a 0,1 mol/L?
- Multiplique. :: 0,1\cdot0,5\cdot40
* 2,0 g
! 0.1*0.5*40 = 2
`;
