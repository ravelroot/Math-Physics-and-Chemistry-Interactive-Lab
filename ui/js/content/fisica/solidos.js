export default String.raw`
# Física do estado sólido | avancado
> Por que o cobre conduz, o vidro não, e o silício obedece.

## Bandas de energia
Num cristal, os níveis dos átomos se juntam em faixas. Metal: faixa meio cheia, elétrons livres. Isolante: um fosso largo. **Semicondutor**: fosso estreito, que o calor, a luz ou a impureza atravessam.
$ n\propto e^{-E_g/2k_BT}
% x -1;11 | y -1;5 | eixos nao | mover g;1.1;0;5.5;0.05;Largura do fosso;eV | tempo t;0;1;2 | ret 4;0.4;7;1.6 # azul; cheio; nome banda de valência | ret 4;1.2+g*0.5+0.8;7;1.6 # laranja; cheio; luz 0.35; nome banda de condução | cada k;0;5 > ponto 1.2+k*1.1;1.0+min(1,g<2.2 ? (g<0.2 ? 1 : (k==1||k==4) ? t : 0) : 0)*(g*0.5+0.6) # ouro | texto 9.5;1.6+g*0.25;{g|2} eV # branco; grosso | fala {g<0.15 ? "Metal: não há fosso." : g<3.2 ? "Semicondutor: alguns elétrons sobem com o calor e deixam lacunas." : "Isolante: quase ninguém sobe."} {abs(g-1.1)<0.08 ? "É o silício." : abs(g-1.42)<0.08 ? "É o arseneto de gálio." : ""}
? Que comprimento de onda máximo o silício (1,12 eV) absorve?
- Fóton com a energia do fosso. :: \frac{1240}{1,12}
* 1.107 nm, infravermelho
! 1240/1.12 = 1107

## Junção PN, diodo e célula solar
Junte silício com elétrons sobrando (N) e com falta deles (P): surge uma barreira que deixa a corrente passar num sentido só. Com luz, a mesma junção vira **célula solar**. Ao contrário, vira LED.
$ I=I_0\left(e^{V/nV_T}-1\right)
% x -1.2;0.9 | y -3;22 | eixos Tensão (V);Corrente (mA) | mover V;0.6;-1.1;0.75;0.01;Tensão aplicada;V | mover L;0;0;2.5;0.1;Luz incidente | curva min(40,0.0000005*(exp(x/0.042)-1)-L) # azul; grosso | ponto V;min(21,0.0000005*(exp(V/0.042)-1)-L) # ouro; grosso | fala {V<0 ? "Ao contrário: quase nada passa." : V<0.6 ? "Abaixo de 0,6 V ainda não abre." : "Passou de 0,6 V: conduz."} {L>0.05 ? "Com luz, a curva desce e a junção entrega energia." : ""}
? Um LED de 2 V e 20 mA vai ligado em 5 V. Que resistor usar?
- Sobra 3 V no resistor. :: \frac{3}{0,02}
* 150 Ω
! 3/0.02 = 150

## Transistor
Um sinal pequeno na porta controla uma corrente grande no canal. Como chave, faz lógica. Como torneira, amplifica. Um chip de hoje tem dezenas de bilhões deles.
$ I_D=\frac k2(V_{GS}-V_T)^2
% x -1;11 | y -1;5.2 | eixos nao | mover V;2;0;5;0.05;Tensão na porta;V | tempo t;0;1;1.2 | var c;clamp((V-0.7)/2,0,1) | ret 5;0.6;9;1.8 # cinza; cheio | ret 1.8;1.1;2;0.8 # azul; cheio; nome N | ret 8.2;1.1;2;0.8 # azul; cheio; nome N | ret 5;1.75;4.4;0.2 # branco; cheio | ret 5;2.3;4.4;0.7 # ouro; cheio; nome porta {V|2} V | ret 5;1.5-0.2*c;4.4;0.4*c+0.01 # verde; cheio; luz 0.7 | cada k;0;8 > ponto 1.4+((k+t)%9)*0.85;1.35 # ouro; fino; se c>0.02 | fala {V<0.7 ? "Abaixo do limiar: canal fechado, bit 0." : "Canal aberto: a corrente passa, bit 1."}
? Um transistor em 1 V conduz 2 mA. Sendo $V_T=0,5$ V, quanto conduz em 2 V, na saturação?
- Razão dos quadrados. :: 2\cdot\left(\frac{1,5}{0,5}\right)^2
* 18 mA
! 2*(1.5/0.5)^2 = 18

## Supercondutividade
Abaixo de uma temperatura crítica, alguns materiais perdem **toda** a resistência e expulsam o campo magnético. Um ímã flutua sobre eles. Movem os aparelhos de ressonância magnética e trens que levitam.
$ R=0\quad\text{para }T<T_c
% x 0;12 | y -0.1;1.3 | eixos Temperatura (K);Resistência | mover T;6;0.5;11.5;0.05;Temperatura;K | curva x<4.15 ? 0 : 0.35+0.03*x # azul; grosso; nome mercúrio | curva 0.2+0.002*x^2 # cinza; tracejado; nome cobre | vert 4.15 # ouro; tracejado; nome 4,15 K | ponto T;T<4.15 ? 0 : 0.35+0.03*T # laranja; grosso | fala {T<4.15 ? "Supercondutor: a corrente circula para sempre sem gastar energia." : "Resistência normal. Esfrie abaixo de 4,15 K."}
? Quanta potência dissipa um cabo supercondutor com 1.000 A?
- $P=Ri^2$ com $R=0$. :: 0
* Nenhuma
`;
