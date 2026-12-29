export default String.raw`
# Gases | intermediario
> Moléculas soltas, batendo nas paredes bilhões de vezes por segundo.

## Leis dos gases
Aperte o gás e a pressão sobe. Esquente e ele empurra mais. Boyle, Charles e Gay-Lussac cabem numa equação só.
$ PV=nRT,\qquad R=0,08206\ \frac{\text{atm L}}{\text{mol K}}
%= gas
= Gás ideal | in P;1;0;10000;Pressão;atm | in n;1;0;100000;Quantidade;mol | in T;298;1;10000;Temperatura;K | out Volume ; n*0.08206*T/P ; L ; 3 | out Volume a 0 °C e 1 atm ; n*22.414 ; L ; 3
? Que volume ocupam 2 mol de gás a 27 °C e 1 atm?
- Isole $V$. :: \frac{2\cdot0,08206\cdot300}{1}
* 49,2 L
! 2*0.08206*300 = 49.24

## Transformação geral
Para a mesma quantidade de gás, a conta $\frac{PV}{T}$ nunca muda. A temperatura vai sempre em **kelvin**.
$ \frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}
% x 0;10 | y 0;6 | eixos Volume (L);Pressão (atm) | mover V;4;1;9.5;0.05;Volume;L | mover T;300;150;600;5;Temperatura;K | cada k;1;4 > curva 8*(k*150/300)/x;0.6;10 # escuro | curva 8*(T/300)/x;0.6;10 # azul; grosso | ponto V;min(6,8*T/300/V) # ouro; grosso; nome {8*T/300/V|2} atm | area min(6,8*(T/300)/x);4;V # laranja | fala P·V dividido por T vale {8*T/300/T*1000|2} · 10⁻³ em qualquer ponto. A área é o trabalho do gás desde 4 L.
? Um pneu a 2 atm e 300 K esquenta para 360 K sem mudar de volume. Qual a pressão?
- Proporção. :: 2\cdot\frac{360}{300}
* 2,4 atm
! 2*360/300 = 2.4

## Misturas e pressão parcial
Cada gás empurra como se estivesse sozinho. O oxigênio é 21% do ar, então responde por 0,21 atm.
$ P_i=x_i\,P,\qquad P=\sum P_i
% x 0;9 | y 0;1.15 | eixos Altitude (km);Pressão (atm) | mover h;2.6;0;8.8;0.1;Altitude;km | curva exp(-x/8) # azul; grosso; nome total | curva 0.21*exp(-x/8) # rosa; grosso; nome oxigênio | horiz 0.21*exp(-5.5/8) # cinza; tracejado | ponto h;exp(-h/8) # ouro; grosso | ponto h;0.21*exp(-h/8) # ouro; grosso; nome {0.21*exp(-h/8)|3} | fala {h<2.4 ? "Respiração normal." : h<5.5 ? "Falta ar: o corpo acelera e produz mais glóbulos vermelhos." : h<8 ? "Acima de 5.500 m ninguém vive para sempre." : "Zona da morte: quase todos precisam de cilindro."}
? Num cilindro a 200 atm há 32% de O₂. Qual sua pressão parcial?
- Fração vezes o total. :: 0,32\cdot200
* 64 atm
! 0.32*200 = 64

## Gases reais e efusão
Em alta pressão as moléculas ocupam espaço e se atraem: a equação ideal falha. E gases leves escapam mais rápido por um furinho.
$ \left(P+\frac{an^2}{V^2}\right)(V-nb)=nRT,\qquad\frac{v_1}{v_2}=\sqrt{\frac{M_2}{M_1}}
% x 0.05;0.6 | y 0;140 | eixos Volume (L/mol);Pressão (atm) | mover T;304;240;420;2;Temperatura do CO₂;K | curva min(200,0.08206*T/x);0.05;0.6 # cinza; tracejado; nome ideal | curva max(-20,min(200,0.08206*T/(x-0.0427)-3.592/x^2));0.052;0.6 # azul; grosso; nome real | ponto 0.128;72.9 # ouro; nome ponto crítico | fala {T<304 ? "Abaixo de 304 K a curva faz uma onda: ali o gás vira líquido." : "Acima de 304 K o CO₂ nunca vira líquido, por mais que se aperte: é um fluido supercrítico."}
? Quantas vezes o hélio (4) escapa mais rápido que o metano (16)?
- Graham. :: \sqrt{\frac{16}{4}}
* 2 vezes
! sqrt(16/4) = 2
`;
