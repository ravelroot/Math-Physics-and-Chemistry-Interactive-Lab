export default String.raw`
# Resistência dos materiais | avancado
> Quanto uma peça aguenta antes de ceder.

## Tensão e deformação
Puxe uma barra: ela estica um pouco e volta. Passou do limite, fica torta. Mais, quebra. O **módulo de Young** é a rigidez.
$ \sigma=\frac FA,\qquad\varepsilon=\frac{\Delta L}{L},\qquad\sigma=E\varepsilon
% x 0;22 | y 0;520 | eixos Deformação (%);Tensão (MPa) | mover e;1.2;0;21;0.05;Deformação;% | curva x<0.12 ? 2050*x : x<1.8 ? 248 : 248+185*sin(min(pi/2*1.35,(x-1.8)/11.5*pi/2)) # azul; grosso | ponto e;e<0.12 ? 2050*e : e<1.8 ? 248 : 248+185*sin(min(pi/2*1.35,(e-1.8)/11.5*pi/2)) # ouro; grosso | fala {e<0.12 ? "Região elástica: soltou, voltou." : e<1.8 ? "Escoamento: estica sem precisar de mais força." : e<13.3 ? "Encruamento: fica mais duro enquanto deforma." : "Estricção: afina num ponto e vai romper."} Aço comum.
= Tração em barra | in F;20000;0;1000000000;Força;N | in d;16;0.1;5000;Diâmetro;mm | in L;2;0.001;1000;Comprimento;m | in E;200;0.01;1500;Módulo de Young;GPa | in S;250;1;5000;Tensão de escoamento;MPa | out Tensão ; F/(pi*d^2/4) ; MPa ; 2 | out Alongamento ; F*L*1000/(pi*d^2/4*E*1000) ; mm ; 4 | out Coeficiente de segurança ; S/(F/(pi*d^2/4)) ;; 2 ; {F/(pi*d^2/4)<S ? "Trabalha no regime elástico" : "Passou do escoamento: deforma de vez"}.
? Barra de 100 mm² puxada por 15 kN. Qual a tensão?
- Divida. :: \frac{15.000}{100}
* 150 MPa
! 15000/100 = 150

## Flexão de vigas
Uma viga com peso no meio é apertada em cima e esticada embaixo. A altura conta ao cubo: por isso a tábua se põe em pé. O perfil I põe material onde precisa.
$ \sigma=\frac{My}{I},\qquad I=\frac{bh^3}{12},\qquad\delta=\frac{FL^3}{48EI}
% x -5;5 | y -3.4;2 | eixos nao | mover F;5;0;10;0.1;Carga;kN | mover h;10;6;20;0.5;Altura da viga;cm | var d;min(1.6,F*0.16*(10/h)^3) | param u;-d*(1-abs(u/4)^2*(1.5-0.5*abs(u/4)));-4;4 # azul; grosso | param u;-d*(1-abs(u/4)^2*(1.5-0.5*abs(u/4)))+h*0.05;-4;4 # azul; grosso | poli -4.4;-0.9;-3.6;-0.9;-4;0 # ouro; cheio | poli 3.6;-0.9;4.4;-0.9;4;0 # ouro; cheio | seta 0;1.9;0;h*0.05-d+0.05 # laranja; grosso; nome {F|1} kN | seg -4;-3;0;-3+F*0.11 # rosa | seg 0;-3+F*0.11;4;-3 # rosa | seg -4;-3;4;-3 # escuro | texto 0;-3.25;momento # rosa | fala Dobrar a altura divide a flecha por 8. Flecha relativa: {F*0.16*(10/h)^3|2}, exagerada no desenho.
? Viga de 5 × 20 cm em pé contra deitada. Quantas vezes é mais rígida?
- $I\propto bh^3$. :: \frac{5\cdot20^3}{20\cdot5^3}
* 16 vezes
! 5*20^3/(20*5^3) = 16

## Torção e flambagem
Eixos torcem, e a borda sofre mais: por isso tubos funcionam tão bem. Colunas finas não quebram, **entortam** de repente.
$ \tau=\frac{Tr}{J},\qquad P_{cr}=\frac{\pi^2EI}{(KL)^2}
% x -3;8 | y -0.4;5 | eixos nao | mover P;60;0;140;1;Carga;% da crítica | mover K;1;0.5;2;0.5;Apoio (0,5 presa, 1 solta, 2 mastro) | tempo t;0;1;3 | var c;P*K^2 | var a;c>100 ? min(1.4,0.22*sqrt(c-100)) : 0.02 | param a*sin(pi*u)+0.03*sin(tau*3*t)*sin(pi*u);4*u;0;1 # azul; grosso | seg -1;0;1;0 # claro; grosso | seta 0;4.9;0;4.05 # laranja; grosso | texto 5;3.2;{c|0}% # branco; grosso | texto 5;2.4;{c>100 ? "flambou" : "firme"} # cor c>100 ? "rosa" : "verde"; grosso | fala A mesma coluna com o dobro do comprimento livre aguenta um quarto da carga.
? Uma coluna aguenta 80 kN. E se o comprimento cair à metade?
- Inverso do quadrado. :: 80\cdot4
* 320 kN
! 80*2^2 = 320

## Fadiga
Dobre um clipe vinte vezes e ele quebra, mesmo com força pequena. Aviões e pontes são inspecionados por isso.
$ N=C\,\sigma^{-m}
% x 3;8 | y 0;520 | eixos Ciclos (potência de 10);Tensão que aguenta (MPa) | mover s;260;60;480;5;Tensão repetida;MPa | curva max(170,900-122*x) # azul; grosso; nome aço | curva 700-90*x # laranja; grosso; nome alumínio | horiz s # ouro; tracejado | fala {s<170 ? "Abaixo do limite de fadiga do aço: dura para sempre. O alumínio não tem esse limite." : "O aço rompe perto de " + num(10^((900-s)/122),0) + " ciclos."}
? Uma peça gira a 1.500 rpm. Em quantas horas chega a 1 milhão de ciclos?
- Ciclos por hora. :: \frac{10^6}{1500\cdot60}
* 11,1 h
! 1e6/(1500*60) = 11.11
`;
