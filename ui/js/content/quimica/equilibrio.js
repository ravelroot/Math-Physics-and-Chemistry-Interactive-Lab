export default String.raw`
# Equilíbrio químico | intermediario
> Muitas reações vão e voltam ao mesmo tempo, e param no meio.

## Constante de equilíbrio
A ida e a volta acontecem sem parar. No equilíbrio as duas têm a mesma velocidade. $K$ grande: quase tudo vira produto.
$ K_c=\frac{[\text C]^c[\text D]^d}{[\text A]^a[\text B]^b}
% x 0;40 | y 0;1.1 | eixos Tempo;Concentração (mol/L) | mover K;2.5;0.1;10;0.1;Constante K | curva 1-K/(1+K)*(1-exp(-0.1*(1+1/K)*x*1.6)) # rosa; grosso; nome A | curva K/(1+K)*(1-exp(-0.1*(1+1/K)*x*1.6)) # azul; grosso; nome B | horiz K/(1+K) # cinza; tracejado | fala A ⇌ B: no fim, {100*K/(1+K)|0}% virou B. A razão entre as duas linhas é sempre K = {K|1}.
? No equilíbrio [N₂]=0,5, [H₂]=2 e [NH₃]=1 mol/L. Qual o $K_c$ de N₂+3H₂⇌2NH₃?
- Aplique. :: \frac{1^2}{0,5\cdot2^3}
* 0,25
! 1/(0.5*8) = 0.25

## Princípio de Le Chatelier
Mexa no equilíbrio e ele reage contra. Pôs reagente? Faz mais produto. Esquentou uma exotérmica? Volta. Apertou? Vai para o lado com menos gás.
$ \text N_2+3\text H_2\rightleftharpoons2\text{NH}_3\qquad\Delta H=-92\ \text{kJ}
% x 0;1000 | y 0;105 | eixos Pressão (atm);Amônia no equilíbrio (%) | mover T;450;350;600;5;Temperatura;°C | mover P;200;10;980;10;Pressão;atm | var c;0.3248*exp(6347/(T+273.15)-13.78) | curva 100*(2*c*x+1-sqrt(4*c*x+1))/(2*c*x);1;1000 # azul; grosso | ponto P;100*(2*c*P+1-sqrt(4*c*P+1))/(2*c*P) # ouro; grosso; nome {100*(2*c*P+1-sqrt(4*c*P+1))/(2*c*P)|0}% | fala Cálculo para gás ideal, com 1 de N₂ para 3 de H₂. Pressão alta e frio favorecem a amônia, mas no frio a reação demora: a fábrica usa perto de 450 °C e 200 atm.
? Em 2SO₂+O₂⇌2SO₃, aumentar a pressão desloca para onde?
- 3 mols de gás contra 2. :: 3\to2
* Para o SO₃

## Grau de equilíbrio e quociente
Compare o quociente $Q$ com $K$. Menor: a reação avança. Maior: recua. Igual: já está em equilíbrio.
$ \alpha=\frac{n_{\text{reagiu}}}{n_{\text{inicial}}},\qquad Q\ \text{contra}\ K
% x 0;1 | y 0;5 | eixos Quanto já reagiu;Quociente Q | mover K;1;0.05;4;0.05;Constante K | mover a;0.3;0.01;0.8;0.01;Agora | curva min(8,x/(1-x));0;0.95 # azul; grosso | horiz K # ouro; tracejado; nome K | ponto a;min(5,a/(1-a)) # laranja; grosso | seta a;min(5,a/(1-a));a+(K/(1+K)-a)*0.8;min(5,a/(1-a)) # rosa; grosso; se abs(K/(1+K)-a)>0.03 | fala Q = {a/(1-a)|2}, K = {K|2}. {a/(1-a)<K*0.95 ? "Vai para os produtos." : a/(1-a)>K*1.05 ? "Volta para os reagentes." : "Equilíbrio."}
? De 2 mol de PCl₅, sobraram 0,5 no equilíbrio. Qual o grau de dissociação?
- Reagiu 1,5. :: \frac{1,5}{2}
* 75%
! 1.5/2 = 0.75
`;
