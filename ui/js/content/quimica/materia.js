export default String.raw`
# Matéria e separação | basico
> Do que as coisas são feitas e como separar o que está misturado.

## Estados físicos e mudanças
No sólido as partículas só vibram no lugar. No líquido escorregam umas pelas outras. No gás voam soltas. O calor solta, o frio prende.
~ O ferro de passar usa vapor porque a água ocupa 1.700 vezes mais espaço como gás.
$ \text{sólido}\ \rightleftharpoons\ \text{líquido}\ \rightleftharpoons\ \text{gás}
% x -6;6 | y -3;3 | eq | eixos nao | mover T;20;-40;140;1;Temperatura da água;°C | tempo t;0;6.2832;1.6 | ret 0;0;11;5.6 # cinza | cada i;-4;4 > cada j;-2;2 > ponto T<0 ? i*0.7+0.05*sin(9*t+i*3+j)*(1+T/60) : T<100 ? i*0.95+0.35*sin(t+i*2.1+j*1.3) : 5*sin(i*2.3+j*4.1+t+0.3*i);T<0 ? j*0.7-1+0.05*cos(8*t+i+j*2)*(1+T/60) : T<100 ? -1.6+j*0.52+0.28*cos(2*t+i*1.7+j) : 2.5*cos(i*3.7+j*1.9+t) # cor T<0 ? "branco" : T<100 ? "azul" : "laranja" | fala {T<0 ? "Sólido: cada partícula vibra no seu lugar." : T<100 ? "Líquido: juntas, mas trocando de lugar." : "Gás: soltas e rápidas, ocupam todo o espaço."}
? A 25 °C, o ferro (funde a 1538 °C) e o nitrogênio (ferve a −196 °C) estão em que estado?
- Compare com as temperaturas de mudança. :: 25<1538,\quad25>-196
* Ferro sólido, nitrogênio gasoso

## Densidade
É a massa em cada unidade de volume. O menos denso flutua no mais denso.
$ d=\frac mV
% x -1;9 | y -0.4;5 | eixos nao | mover d;0.7;0.1;2;0.01;Densidade do bloco;g/cm³ | ret 4;1.7;7.4;3.4 # azul; cheio; luz 0.4 | ret 4;d<1 ? 3.4+0.75-1.5*d : 0.75;1.5;1.5 # laranja; cheio; nome {d|2} | seg 0.3;3.4;7.7;3.4 # azul; grosso | fala {d<1 ? "Flutua, com " + num(100*d,0) + "% do volume debaixo d'água." : "Afunda: tem " + num(d,2) + " g/cm³, mais que a água."}
= Densidade | in m;50;0;1000000;Massa;g | in V;20;0.001;1000000;Volume;cm³ | out Densidade ; m/V ; g/cm³ ; 3 ; {m/V<1 ? "Flutua" : "Afunda"} na água.
? Uma pedra de 60 g ocupa 24 mL. Qual a densidade?
- Divida. :: \frac{60}{24}
* 2,5 g/mL
! 60/24 = 2.5

## Substâncias puras e misturas
**Substância pura** tem fórmula fixa e ferve a uma temperatura exata. **Mistura homogênea** parece uma coisa só, como ar e aço. **Heterogênea** mostra as partes, como granito e água com óleo.
$ T_{\text{ebulição}}\ \text{fixa}\iff\text{substância pura}
% x 0;20 | y -30;140 | eixos Tempo (min);Temperatura (°C) | tempo t;0;20;7 | escolha s;0;Amostra;0=Água pura,1=Água com sal | curva x<3 ? -20+20*x/3 : x<7 ? (s==1 ? -8+2*(x-3) : 0) : x<12 ? 20*(x-7) : x<17 ? 100+(s==1 ? 3+1.8*(x-12) : 0) : 100+(s==1 ? 12 : 0)+8*(x-17);0;t+0.01 # azul; grosso | horiz 0 # cinza; tracejado | horiz 100 # cinza; tracejado | ponto t;t<3 ? -20+20*t/3 : t<7 ? (s==1 ? -8+2*(t-3) : 0) : t<12 ? 20*(t-7) : t<17 ? 100+(s==1 ? 3+1.8*(t-12) : 0) : 100+(s==1 ? 12 : 0)+8*(t-17) # ouro; grosso | fala {s==0 ? "Na substância pura, a temperatura para enquanto muda de estado: dois patamares." : "Na mistura, a temperatura continua subindo durante a mudança."}
? Um líquido ferve entre 78 °C e 85 °C. É puro?
- Não há temperatura fixa. :: 78\ne85
* Não, é mistura

## Separação de misturas
Cada método usa uma diferença: tamanho (filtrar), densidade (decantar, centrifugar), temperatura de fervura (destilar), afinidade (cromatografia), ímã (magnetismo).
~ O petróleo vira gás, gasolina, diesel e asfalto numa torre de destilação.
$ T_{\text{gasolina}}<T_{\text{querosene}}<T_{\text{diesel}}<T_{\text{asfalto}}
% x -1;11 | y -0.4;6.4 | eixos nao | mover T;80;25;400;5;Temperatura do forno;°C | tempo t;0;1;1.6 | ret 4;3;2.4;5.6 # cinza; grosso | cada k;0;4 > seg 2.9;0.9+k*1.05;5.1;0.9+k*1.05 # escuro | var n;T<40 ? 1 : T<180 ? 2 : T<270 ? 3 : T<360 ? 4 : 5 | cada k;1;4 > ponto 3.2+0.45*k;0.7+((t+k*0.25)%1)*5 # ouro; se T>30 | seta 5.2;5.4;7;5.4 # azul; grosso; se n>=1; nome gás | seta 5.2;4.3;7;4.3 # ouro; grosso; se n>=2; nome gasolina | seta 5.2;3.2;7;3.2 # laranja; grosso; se n>=3; nome querosene | seta 5.2;2.1;7;2.1 # rosa; grosso; se n>=4; nome diesel | seta 5.2;0.7;7;0.7 # claro; grosso; nome asfalto | fala {T|0} °C: quem ferve abaixo disso sobe como vapor. Cada fração condensa numa altura da torre.
? Como separar sal de areia?
- Só o sal se dissolve em água. :: \text{dissolver}\to\text{filtrar}\to\text{evaporar}
* Dissolver, filtrar e evaporar a água
`;
