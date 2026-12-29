export default String.raw`
# Medidas e conversão de unidades | basico
> Medir é comparar com um padrão. Converter é trocar de padrão sem mudar o tamanho da coisa.

## Comprimento, área e volume
Cada passo entre mm, cm, dm, m, dam, hm e km vale 10. Em área, cada passo vale $10^2=100$. Em volume, $10^3=1000$.
Por isso 1 m² tem 10.000 cm², e não 100.
$ 1\ \text{m}=10^2\ \text{cm}
$ 1\ \text{m}^2=10^4\ \text{cm}^2
$ 1\ \text{m}^3=10^6\ \text{cm}^3=1000\ \text{L}
%% alcance 6.4 | cam 0.6;0.5 | mover n;3;1;5;1;Divisões por lado | cada i;1;n > cada j;1;n > cada k;1;n > caixa (i-0.5)*2/n-1;(j-0.5)*2/n-1;(k-0.5)*2/n-1;1.84/n;1.84/n;1.84/n # azul | fala Cortando cada lado em {n|0}, a face fica com {n^2|0} quadrados e o cubo com {n^3|0} cubinhos. Com 10 cortes são 100 e 1.000.
? Quantos litros cabem numa caixa d'água de 1,2 m por 1 m por 0,8 m?
- Calcule o volume. :: 1,2\cdot 1\cdot 0,8=0,96\ \text{m}^3
- Cada metro cúbico tem 1.000 litros. :: 960\ \text{L}
* 960 litros
! 1.2*1*0.8*1000 = 960

## Conversão em cadeia
Multiplique por frações que valem 1, como $\frac{1000\ \text{m}}{1\ \text{km}}$. As unidades se cancelam como números, e o que sobra é a unidade certa.
De km/h para m/s, divida por 3,6. De m/s para km/h, multiplique por 3,6.
$ 72\ \frac{\text{km}}{\text{h}}\cdot\frac{1000\ \text{m}}{1\ \text{km}}\cdot\frac{1\ \text{h}}{3600\ \text{s}}=20\ \frac{\text{m}}{\text{s}}
% x 0;130 | y 0;40 | eixos km/h;m/s | mover v;72;0;130;1;Velocidade;km/h | curva x/3.6;0;130 # azul | seg v;0;v;v/3.6 # ouro; tracejado | seg 0;v/3.6;v;v/3.6 # ouro; tracejado | ponto v;v/3.6 # ouro; nome {v/3.6|2} m/s | fala {v|0} km/h são {v/3.6|2} m/s: em cada segundo o carro anda {v/3.6|1} metros.
= Conversor de velocidade | in v;100;0;300000;Velocidade;km/h | out Em m/s ; v/3.6 ; m/s | out Em milhas por hora ; v/1.609344 ; mph | out Em nós ; v/1.852 ; nós
? Converta 15 m/s para km/h.
- Multiplique por 3,6. :: 15\cdot 3,6=54
* 54 km/h
! 15*3.6 = 54

## Prefixos do Sistema Internacional
Os prefixos encurtam as potências de 10. Quilo é mil, mega é milhão, giga é bilhão. Mili é milésimo, micro é milionésimo, nano é bilionésimo.
$ 1\ \text{km}=10^3\ \text{m},\quad 1\ \mu\text{m}=10^{-6}\ \text{m},\quad 1\ \text{nm}=10^{-9}\ \text{m}
% x -13;13 | y -1;1.4 | razao 3.4 | eixos reta | mover n;3;-12;12;3;Expoente | cada k;-4;4 > ponto 3*k;0 # azul | ponto n;0 # ouro; grosso | texto n;0.55;{n==12 ? "tera (T)" : n==9 ? "giga (G)" : n==6 ? "mega (M)" : n==3 ? "quilo (k)" : n==0 ? "unidade" : n==-3 ? "mili (m)" : n==-6 ? "micro (µ)" : n==-9 ? "nano (n)" : "pico (p)"} # ouro; grosso | fala 10 elevado a {n|0}. {n>=6 ? "Usado em energia, frequência e memória." : n==3 ? "Quilômetro, quilograma, quilowatt." : n==0 ? "Metro, grama, watt." : n==-3 ? "Milímetro, mililitro, miliampere." : n==-6 ? "Tamanho de uma célula ou bactéria." : "Tamanho de moléculas e de transistores."}
? Um chip tem transistores de 5 nm. Quantos cabem lado a lado em 1 mm?
- Escreva em metros. :: \frac{10^{-3}}{5\cdot10^{-9}}
- Divida. :: 2\cdot10^{5}
* 200 mil
! 1e-3/5e-9 = 200000

## Tempo e ângulo em base 60
Hora e grau se dividem em 60 minutos, e cada minuto em 60 segundos. Por isso 1,5 h são 1 h 30 min, e não 1 h 50 min.
Para converter a parte decimal em minutos, multiplique por 60.
$ 1\ \text{h}=60\ \text{min}=3600\ \text{s}
% x -2.6;2.6 | y -1.2;1.2 | eq | eixos nao | mover h;2.25;0;12;0.05;Horas em decimal;h | circ 0;0;1 # claro | cada k;1;12 > texto 0.86*sind(30*k);0.86*cosd(30*k)-0.03;{k|0} # claro | seta 0;0;0.5*sind(30*h);0.5*cosd(30*h) # azul; grosso | seta 0;0;0.76*sind(360*h);0.76*cosd(360*h) # laranja | fala {h|2} h são {floor(h+0.0001)|0} h {round((h-floor(h+0.0001))*60)|0} min.
? Um processo leva 2,4 horas. Quanto é em horas e minutos?
- Separe a parte inteira. :: 2\ \text{h}
- Multiplique a parte decimal por 60. :: 0,4\cdot 60=24
* 2 h 24 min
! 0.4*60 = 24
`;
