export default String.raw`
# Espectroscopia avançada | avancado
> Ouvir as moléculas uma por uma.

## Espectrometria de massas
Quebre a molécula, acelere os pedaços e curve num ímã: os leves viram mais. O resultado é uma impressão digital.
$ \frac mz=\frac{B^2r^2}{2V}
% x 10;80 | y 0;112 | eixos Massa / carga;Intensidade (%) | escolha m;1;Substância;1=Etanol,2=Acetona | mover v;31;12;79;1;Pico | seg 46;0;46;m==1 ? 22 : 0 # azul; grosso | seg 45;0;45;m==1 ? 52 : 0 # azul; grosso | seg 31;0;31;m==1 ? 100 : 0 # azul; grosso | seg 29;0;29;m==1 ? 30 : 0 # azul; grosso | seg 27;0;27;m==1 ? 22 : 8 # azul; grosso | seg 58;0;58;m==2 ? 30 : 0 # azul; grosso | seg 43;0;43;m==2 ? 100 : 8 # azul; grosso | seg 15;0;15;m==2 ? 24 : 7 # azul; grosso | vert v # ouro; tracejado | fala {m==1 ? (v==46 ? "46: a molécula inteira." : v==31 ? "31: CH₂OH⁺, o pedaço mais comum." : v==45 ? "45: perdeu um hidrogênio." : "Etanol, 46 g/mol.") : (v==58 ? "58: a molécula inteira." : v==43 ? "43: CH₃CO⁺, perdeu um metil." : v==15 ? "15: CH₃⁺." : "Acetona, 58 g/mol.")}
? O pico molecular é 72 e há outro em 57. O que saiu?
- Diferença. :: 72-57=15
* Um CH₃
! 72-57 = 15

## Ressonância magnética nuclear
Cada hidrogênio responde numa posição conforme os vizinhos. O sinal se divide em $n+1$ picos.
$ \text{picos}=n+1
% x -0.4;5 | y 0;3.4 | eixos Deslocamento (ppm);Sinal | mover B;0.06;0.03;0.16;0.005;Separação | tempo t;0;1;3 | curva sum(k,0,2,comb(2,k)*exp(-((x-1.2-(k-1)*B)/0.018)^2))*0.75+sum(k,0,3,comb(3,k)*exp(-((x-3.7-(k-1.5)*B)/0.018)^2))*0.25+exp(-((x-2.6)/0.02)^2)*0.5 # azul | ponto 0.2+4.6*t;0.05 # ouro | texto 1.2;2.4;CH₃ # laranja; grosso | texto 2.6;1.2;OH # rosa; grosso | texto 3.7;1.6;CH₂ # verde; grosso | fala Etanol. O CH₃ tem 2 vizinhos e vira 3 picos. O CH₂ tem 3 e vira 4. A área conta os hidrogênios: 3, 2 e 1.
? Quantos picos tem o CH do propan-2-ol (vizinho a dois CH₃)?
- Seis vizinhos. :: 6+1
* 7
! 6+1 = 7

## Ultravioleta, visível e raio X
Moléculas com duplas alternadas absorvem luz visível e têm cor. Cenoura, tomate e corantes têm mais de dez duplas em fila.
$ \lambda_{\max}\ \text{cresce com o número de duplas}
% x 200;700 | y 0;1.15 | eixos Comprimento de onda (nm);Absorção | mover n;8;1;12;1;Duplas alternadas | espectro 380;750;0;0.06 | curva exp(-((x-(134*sqrt(n)+31))/38)^2) # laranja; grosso | vert 134*sqrt(n)+31 # ouro; tracejado; nome {134*sqrt(n)+31|0} nm | fala {134*sqrt(n)+31<370 ? "Absorve só ultravioleta: incolor." : n<=9 ? "Absorve violeta: parece amarelo." : "Absorve azul e verde: parece laranja ou vermelho."}
? O licopeno absorve em 470 nm. Que cor o tomate mostra?
- Tira o azul. :: \text{complementar}
* Vermelho-alaranjado
`;
