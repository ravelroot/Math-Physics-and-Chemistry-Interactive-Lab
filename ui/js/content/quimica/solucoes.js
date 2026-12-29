export default String.raw`
# Soluções | intermediario
> Quanto está dissolvido, e quanto ainda cabe.

## Concentração
**Molaridade** é quantos mols há em cada litro. Também se usa g/L, porcentagem e ppm (miligramas por litro de água).
$ C=\frac nV,\qquad\tau=\frac{m_{\text{soluto}}}{m_{\text{solução}}}
% x -1;9 | y -0.5;5 | eixos nao | mover n;1;0;3;0.05;Soluto;mol | mover V;1;0.5;2;0.05;Volume;L | tempo t;0;6.2832;5 | ret 4;1.1*V;3.6;2.2*V # azul; cheio; luz min(0.9,0.08+0.28*n/V) | seg 2.2;0;2.2;4.8 # claro; grosso | seg 5.8;0;5.8;4.8 # claro; grosso | seg 2.2;0;5.8;0 # claro; grosso | cada k;1;round(14*n) > ponto 4+1.6*sin(k*2.4+0.3*sin(t+k));1.1*V+1.0*V*cos(k*1.7+0.3*cos(t+k)) # ouro | texto 7.6;2.5;{n/V|2} mol/L # branco; grosso | fala {n|2} mol em {V|2} L. Mais soluto concentra, mais água dilui.
= Preparo de solução | in C;0.5;0;50;Concentração desejada;mol/L | in V;0.25;0;10000;Volume;L | in M;58.44;1;5000;Massa molar;g/mol | out Massa a pesar ; C*V*M ; g ; 3 | out Quantidade ; C*V ; mol ; 4
? Quantos gramas de NaCl (58,5 g/mol) há em 200 mL a 0,5 mol/L?
- Mols. :: 0,5\cdot0,2=0,1
- Massa. :: 0,1\cdot58,5
* 5,85 g
! 0.5*0.2*58.5 = 5.85

## Diluição e mistura
Pôr água não muda a quantidade de soluto, só espalha.
$ C_1V_1=C_2V_2
% x 0;2 | y 0;6.4 | eixos Volume final (L);Concentração (mol/L) | mover V;0.5;0.1;1.95;0.01;Volume final;L | curva min(8,0.6/x);0.1;2 # azul; grosso | ponto V;0.6/V # ouro; grosso; nome {0.6/V|2} | ret V/2;0.3/V;V;0.6/V # laranja; cheio | fala 100 mL a 6 mol/L completados até {V*1000|0} mL. O retângulo tem sempre a mesma área: 0,6 mol.
? Que volume de HCl 12 mol/L faz 600 mL a 2 mol/L?
- Isole $V_1$. :: \frac{2\cdot600}{12}
* 100 mL
! 2*600/12 = 100

## Solubilidade
Cada soluto tem um limite, que muda com a temperatura. Passou do limite, vai para o fundo. Gases são o contrário: dissolvem mais no frio, e por isso o refrigerante quente espuma.
$ S(T):\ \text{gramas por }100\ \text{g de água}
% x 0;100 | y 0;250 | eixos Temperatura (°C);Solubilidade (g/100 g) | mover T;40;0;98;1;Temperatura;°C | curva 13.3+0.52*x+0.018*x^2 # azul; grosso; nome KNO₃ | curva 35.7+0.035*x # laranja; grosso; nome NaCl | curva 179+1.0*x+0.0125*x^2 # rosa; nome açúcar | ponto T;13.3+0.52*T+0.018*T^2 # ouro; grosso | ponto T;35.7+0.035*T # ouro; grosso | fala A {T|0} °C cabem {13.3+0.52*T+0.018*T^2|0} g de nitrato de potássio e {35.7+0.035*T|1} g de sal em 100 g de água.
? A 60 °C dissolvem-se 110 g de KNO₃ em 100 g de água, e a 20 °C, 32 g. Quanto cristaliza ao esfriar?
- Diferença. :: 110-32
* 78 g
! 110-32 = 78

## Titulação
Pinga-se uma solução conhecida até neutralizar a desconhecida. O pH dá um salto bem no ponto exato, e o indicador muda de cor.
$ C_aV_a=C_bV_b
% x 0;50 | y 0;14 | eixos Base adicionada (mL);pH | mover v;24;0;50;0.1;NaOH adicionado;mL | var c;(v-25)*0.1/(25+v) | curva x<24.999 ? -log((25-x)*0.1/(25+x)) : x>25.001 ? 14+log((x-25)*0.1/(25+x)) : 7 # azul; grosso | vert 25 # cinza; tracejado | ponto v;abs(v-25)<0.01 ? 7 : v<25 ? -log((25-v)*0.1/(25+v)) : 14+log((v-25)*0.1/(25+v)) # ouro; grosso | ret 45;1.6;5;2 # rosa; cheio; luz v>=25 ? 0.8 : 0.05 | fala 25 mL de HCl 0,1 mol/L. {v<24.9 ? "Ainda sobra ácido." : v<=25.05 ? "Ponto de equivalência: neutro." : "Passou: sobra base e a fenolftaleína fica rosa."}
? 20 mL de HCl gastam 25 mL de NaOH 0,1 mol/L. Qual a concentração do ácido?
- Iguale os mols. :: \frac{0,1\cdot25}{20}
* 0,125 mol/L
! 0.1*25/20 = 0.125
`;
