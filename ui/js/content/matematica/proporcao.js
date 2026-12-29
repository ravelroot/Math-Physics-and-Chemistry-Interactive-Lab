export default String.raw`
# Razão, proporção e regra de três | basico
> Comparar por divisão. É a ferramenta mais usada fora da escola.

## Razão e escala
Razão é o resultado de dividir uma quantidade por outra. Um mapa na escala 1:50.000 encolhe tudo 50 mil vezes: 1 cm no papel são 500 m no chão.
$ r=\frac{a}{b}
$ E=\frac{\text{medida no desenho}}{\text{medida real}}
% x -0.5;12 | y -0.4;5.6 | eq | eixos nao | mover k;0.5;0.2;1;0.05;Escala | ret 3;2.6;5;4.4 # azul; cheio; luz 0.4 | poli 0.9;4.8;5.1;4.8;3;5.5 # azul; cheio; luz 0.6 | ret 9;0.4+2.2*k;5*k;4.4*k # ouro; cheio; luz 0.4 | poli 9-2.1*k;0.4+4.4*k;9+2.1*k;0.4+4.4*k;9;0.4+5.1*k # ouro; cheio; luz 0.6 | texto 9;5.2;{100*k|0}% do tamanho # ouro | fala Na escala {k|2}, todas as medidas são multiplicadas por {k|2}. A forma não muda. A área cai para {k*k|3}.
? Num mapa 1:200.000, duas cidades estão a 7 cm. Qual a distância real?
- Multiplique pela escala. :: 7\cdot 200.000=1.400.000\ \text{cm}
- Converta para km, dividindo por 100.000. :: 14\ \text{km}
* 14 km
! 7*200000/100000 = 14

## Grandezas diretamente proporcionais
Se uma dobra, a outra dobra. A **divisão** entre elas não muda, e o gráfico é uma reta que passa pela origem.
$ \frac{y}{x}=k\quad\Rightarrow\quad y=kx
% x 0;10 | y 0;40 | eixos Quilos;Preço | mover k;4;1;8;0.5;Preço por quilo;R$ | mover q;5;0;10;0.5;Quantidade;kg | curva k*x;0;10 # azul | seg q;0;q;k*q # ouro; tracejado | seg 0;k*q;q;k*q # ouro; tracejado | ponto q;min(40,k*q) # ouro; nome R$ {k*q|2} | fala {q|1} kg custam R$ {k*q|2}. O preço dividido pelos quilos dá sempre {k|2}.
? Se 3 kg de arroz custam 21 reais, quanto custam 8 kg?
- Ache o preço de 1 kg. :: 21:3=7
- Multiplique. :: 7\cdot 8=56
* 56 reais
! 21/3*8 = 56

## Grandezas inversamente proporcionais
Se uma dobra, a outra cai pela metade. Agora é a **multiplicação** que não muda, e o gráfico é uma hipérbole.
~ Com o dobro da velocidade, a viagem leva metade do tempo.
$ x\cdot y=k\quad\Rightarrow\quad y=\frac{k}{x}
% x 0;130 | y 0;13 | eixos Velocidade (km/h);Tempo (h) | mover v;60;20;120;1;Velocidade;km/h | curva 240/x;18;130 # azul | ret v/2;120/v;v;240/v # ouro; cheio; luz 0.25 | ponto v;240/v # ouro; nome {240/v|2} h | fala A {v|0} km/h, os 240 km levam {240/v|2} h. A área do retângulo é sempre 240.
? Seis pintores pintam um muro em 10 dias. Em quantos dias 4 pintores fariam o mesmo?
- O trabalho total é fixo. :: 6\cdot 10=60\ \text{dias de pintor}
- Divida pelos 4 pintores. :: 60:4=15
* 15 dias
! 6*10/4 = 15

## Regra de três composta
Com três ou mais grandezas, compare cada uma com a que você procura, uma por vez. As diretas entram na mesma ordem. As inversas entram viradas.
$ \frac{x}{x_0}=\frac{a}{a_0}\cdot\frac{b_0}{b}
@ a | grandeza direta: mais produção, mais dias
@ b | grandeza inversa: mais máquinas, menos dias
% x 0;12.6 | y 0;26 | eixos Máquinas;Dias | mover m;5;3;12;1;Máquinas | mover p;1200;400;2400;100;Peças pedidas | curva p*3/(100*x);0.6;12.6 # azul | ponto m;p*3/(100*m) # ouro; nome {p*3/(100*m)|1} dias | fala Com {m|0} máquinas, {p|0} peças saem em {p*3/(100*m)|1} dias. Mais peças sobem a curva, mais máquinas andam para a direita.
? Oito máquinas fazem 1.600 peças em 6 dias. Quantos dias 12 máquinas levam para 2.400 peças?
- Peças são diretas: multiplique por $\frac{2400}{1600}$. :: 6\cdot\frac{2400}{1600}=9
- Máquinas são inversas: multiplique por $\frac{8}{12}$. :: 9\cdot\frac{8}{12}=6
* 6 dias
! 6*2400/1600*8/12 = 6

## Divisão proporcional
Para repartir um valor em partes proporcionais a 2, 3 e 5, corte em 10 fatias iguais e entregue 2, 3 e 5 delas.
$ \frac{a}{p}=\frac{b}{q}=\frac{c}{r}=\frac{\text{total}}{p+q+r}
% x -3;3 | y -1.15;1.15 | eq | eixos nao | mover a;2;1;9;1;Parte de Ana | mover b;3;1;9;1;Parte de Beto | mover c;5;1;9;1;Parte de Carla | var s;a+b+c | fatia 0;0;1;0;tau*a/s # azul; nome {100*a/s|1}% | fatia 0;0;1;tau*a/s;tau*(a+b)/s # laranja; nome {100*b/s|1}% | fatia 0;0;1;tau*(a+b)/s;tau # rosa; nome {100*c/s|1}% | fala De um total de R$ 6.000: Ana recebe {6000*a/s|2}, Beto {6000*b/s|2} e Carla {6000*c/s|2}.
? Divida 900 reais em partes proporcionais a 2, 3 e 4.
- Some as partes. :: 2+3+4=9
- Cada parte vale $900:9$. :: 100
- Multiplique. :: 200,\ 300,\ 400
* 200, 300 e 400 reais
! 900/9*4 = 400
`;
