export default String.raw`
# Medir, estimar e conferir | basico
> Físico bom acerta a ordem de grandeza antes de pegar a calculadora.

## Análise dimensional
Os dois lados de uma equação têm que ter a mesma unidade. Isso acha erros e até descobre fórmulas.
$ [F]=MLT^{-2},\quad[E]=ML^2T^{-2},\quad[p]=ML^{-1}T^{-2}
% x 0;4 | y 0;9 | eixos Comprimento do pêndulo (m);Período (s) | mover a;0.5;0;1;0.05;Expoente de L | curva 2.006*x^a # azul; grosso; nome testado | curva 2.006*sqrt(x) # ouro; tracejado; nome medido | fala T = 2π·Lᵃ·gᵇ. Só com a = 0,5 as unidades de comprimento somem e a curva bate com a medida. Agora a = {a|2}.
? A fórmula $v=\sqrt{gh}$ tem unidade de velocidade?
- $\sqrt{\frac{m}{s^2}\cdot m}$. :: \frac ms
* Sim

## Ordem de grandeza
A potência de 10 mais próxima. Um próton tem $10^{-15}$ m, você $10^0$, a Terra $10^7$, o universo $10^{26}$.
$ N=a\cdot10^n
% x -16;27 | y -1;1.6 | razao 3.2 | eixos nao | mover n;0;-15;26;1;Potência de 10 (metros) | seg -16;0;27;0 # claro; grosso | cada k;-3;5 > seg 5*k;-0.15;5*k;0.15 # claro | cada k;-3;5 > texto 5*k;-0.5;{5*k|0} # claro | ponto n;0 # ouro; grosso | texto clamp(n,-10,20);0.9;{n<=-14 ? "núcleo do átomo" : n<=-11 ? "raio X" : n<=-9 ? "átomo e molécula" : n<=-7 ? "vírus" : n<=-5 ? "célula" : n<=-3 ? "grão de areia" : n<=-1 ? "mão" : n==0 ? "pessoa" : n==1 ? "ônibus" : n==2 ? "campo de futebol" : n<=4 ? "cidade" : n<=6 ? "país" : n<=8 ? "Terra e órbita da Lua" : n<=11 ? "distância até o Sol" : n<=13 ? "Sistema Solar" : n<=17 ? "estrelas vizinhas" : n<=21 ? "Via Láctea" : "universo visível"} # branco; grosso | fala De 10⁻¹⁵ a 10²⁶ metros são 41 passos de dez.
? Quantas batidas dá um coração em 80 anos, em ordem de grandeza?
- 70 por minuto. :: 70\cdot60\cdot24\cdot365\cdot80\approx3\cdot10^9
* $10^9$
! 70*60*24*365*80 = 2.94e9

## Instrumentos: paquímetro e micrômetro
O **vernier** deixa ler décimos de milímetro a olho: procure o risco que coincide.
$ \text{leitura}=\text{escala fixa}+k\cdot0,1\ \text{mm}
% x -2;44 | y -4;5 | eixos nao | mover m;17.3;0;28;0.1;Medida;mm | seg 0;0;42;0 # claro; grosso | cada k;0;42 > seg k;0;k;k%5==0 ? 2.4 : 1.4 # claro | cada k;0;4 > texto 10*k;3.4;{10*k|0} # claro | cada k;0;10 > seg m+k*0.9;0;m+k*0.9;k%5==0 ? -2 : -1.3 # grosso; cor round((m-floor(m+0.0001))*10)==k ? "ouro" : "azul" | texto m;-3;0 # azul | texto m+9;-3;10 # azul | fala {floor(m+0.0001)|0} na escala fixa e o risco {round((m-floor(m+0.0001))*10)|0} coincide: {m|1} mm.
? A fixa marca 23 e o risco 7 coincide. Qual a medida?
- Some décimos. :: 23+0,7
* 23,7 mm
! 23+0.7 = 23.7

## Gráficos e linearização
Se os dados formam curva, mude o eixo até virar reta. A inclinação revela a constante.
$ s=\frac{g}{2}t^2\ \Rightarrow\ \text{gráfico de }s\ \text{contra}\ t^2\ \text{é reta}
% x 0;4 | y 0;20 | eixos Tempo elevado a n;Queda (m) | mover n;1;1;3;0.05;Expoente do eixo | mover g;9.8;1.6;24.8;0.1;Gravidade | cada k;0;10 > ponto (0.2*k)^n;min(20,g/2*(0.2*k)^2) # laranja; grosso | curva min(25,g/2*x^(2/n)) # azul | fala {abs(n-2)<0.03 ? "Com o tempo ao quadrado vira reta. Inclinação " + num(g/2,1) + ", metade da gravidade." : "Ainda é curva. Procure o expoente que endireita."}
? Num gráfico de $s$ por $t^2$, a inclinação é 0,8. Qual a gravidade?
- Dobro. :: 2\cdot0,8
* 1,6 m/s², a da Lua
! 2*0.8 = 1.6
`;
