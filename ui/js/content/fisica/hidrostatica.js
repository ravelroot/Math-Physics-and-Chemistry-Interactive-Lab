export default String.raw`
# Hidrostática | basico
> Por que o navio flutua, o prego fura e o ouvido dói no fundo da piscina.

## Pressão e densidade
Pressão é força dividida por área. A mesma força numa área pequena fura. Numa grande, sustenta.
$ p=\frac FA,\qquad\rho=\frac mV
% x 0;105 | y 0;800 | eixos Área de apoio (cm²);Pressão (kPa) | mover A;40;8;100;1;Área;cm² | curva 5880/x;5;105 # azul | ponto A;5880/A # ouro; grosso; nome {5880/A|0} kPa | fala Uma pessoa de 60 kg apoiada em {A|0} cm² faz {5880/A|0} kPa. {A<10 ? "É um salto fino: marca o piso." : A>80 ? "É um tênis: pressão baixa." : ""}
? Uma caixa de 200 N apoia-se em 0,5 m². Qual a pressão?
- Divida. :: \frac{200}{0,5}
* 400 Pa
! 200/0.5 = 400

## Pressão nos líquidos: lei de Stevin
A pressão aumenta com a profundidade e não depende da forma do recipiente. A cada 10 m de água soma-se mais uma atmosfera.
$ p=p_0+\rho gh
% x -1;11 | y -11;2.4 | eixos nao | mover h;4;0;10;0.1;Profundidade;m | ret 4.5;-5;8;10 # azul; cheio; luz 0.25 | seg 0.5;0;8.5;0 # azul; grosso | ponto 4.5;-h # ouro; grosso | cada k;0;7 > seta 4.5+(1+0.16*h)*cos(k*pi/4)*0.9;-h+(1+0.16*h)*1.1*sin(k*pi/4);4.5+0.3*cos(k*pi/4);-h+0.45*sin(k*pi/4) # laranja | texto 4.5;1.2;{(101.3+9.8*h)/101.3|2} atm # ouro; grosso | fala A {h|1} m, a pressão é {101.3+9.8*h|1} kPa e age igual para todos os lados.
? Qual a pressão a mais no casco de um submarino a 300 m? ($\rho=1030$, $g=9,8$)
- Aplique. :: 1030\cdot9,8\cdot300
* 3,03 MPa, perto de 30 atm
! 1030*9.8*300/1e6 = 3.028

## Princípio de Pascal
Um aperto num ponto do líquido chega igual a todos os outros. Com pistões de áreas diferentes, uma força pequena ergue um carro. O preço é andar mais.
$ \frac{F_1}{A_1}=\frac{F_2}{A_2},\qquad F_1d_1=F_2d_2
% x -1;11 | y -1;5.4 | eixos nao | mover r;5;2;10;0.5;Quantas vezes maior é a área | tempo t;0;1;4 | var d;1.6*t | ret 1.5;1.6-d/2;1;3.2-d # azul; cheio | ret 5;0.35;8;0.7 # azul; cheio | ret 7.3;1.4+d/r/2;3;2.1+d/r # azul; cheio | ret 1.5;3.35-d;1;0.3 # claro; cheio | ret 7.3;2.65+d/r;3;0.3 # claro; cheio | seta 1.5;4.9-d;1.5;3.6-d # laranja; grosso; nome 100 N | seta 7.3;2.9+d/r;7.3;4.2+d/r # ouro; grosso; nome {100*r|0} N | fala Área {r|1} vezes maior, força {r|1} vezes maior. O pistão pequeno desce {d*100|0} cm e o grande sobe {d*100/r|1} cm.
? Num macaco hidráulico as áreas são 5 cm² e 250 cm². Que força ergue 12.000 N?
- Proporção. :: 12.000\cdot\frac{5}{250}
* 240 N
! 12000*5/250 = 240

## Empuxo: princípio de Arquimedes
O líquido empurra para cima com força igual ao peso do líquido deslocado. Se o corpo é menos denso, flutua, e a fração que afunda é a razão das densidades.
$ E=\rho_{\text{líq}}\,V_{\text{desl}}\,g
$ \frac{V_{\text{sub}}}{V}=\frac{\rho_{\text{corpo}}}{\rho_{\text{líq}}}
% x -1;11 | y -4.4;2.6 | eixos nao | mover d;0.6;0.1;1.8;0.02;Densidade do corpo;g/cm³ | mover L;1;0.7;1.4;0.01;Densidade do líquido;g/cm³ | ret 5;-2;10;4 # azul; cheio; luz 0.25 | seg 0;0;10;0 # azul; grosso | var f;min(1,d/L) | var y;d>L ? -3.1 : 0.9-1.8*f | ret 5;y;2.6;1.8 # laranja; cheio; luz 0.8 | seta 5;y;5;y-1.1*d-0.3 # rosa; grosso; nome peso | seta 5;y;5;y+(1.1*min(d,L)+0.3) # verde; grosso; nome empuxo | fala {d>L*1.004 ? "Mais denso que o líquido: afunda." : d>L*0.996 ? "Mesma densidade: para em qualquer altura." : "Flutua, com esta parte submersa:"} {d>L*0.996 ? "" : f*100} {d>L*0.996 ? "" : "%"}
? Um iceberg tem densidade 0,92 e o mar 1,03 g/cm³. Que fração fica debaixo d'água?
- Razão das densidades. :: \frac{0,92}{1,03}
* 89%
! 0.92/1.03 = 0.893
`;
