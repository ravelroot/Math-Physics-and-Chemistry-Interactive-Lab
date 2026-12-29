export default String.raw`
# Reações orgânicas | intermediario
> Trocar, somar, tirar e montar pedaços.

## Substituição, adição e eliminação
**Substituição** troca um átomo (alcanos). **Adição** abre a dupla (alcenos). **Eliminação** cria a dupla.
$ \text{CH}_2=\text{CH}_2+\text H_2\to\text{CH}_3\text{–CH}_3
% x -5;5 | y -2.2;2.4 | eq | eixos nao | tempo t;0;1;3.6;vez | var a;min(1,1.4*t) | seg -0.8;0.0;0.8;0.0 # claro; grosso | seg -0.8;0.22;0.8;0.22 # laranja; grosso; luz 1-a | circ -0.9;0;0.42 # cinza; cheio; nome C | circ 0.9;0;0.42 # cinza; cheio; nome C | cada k;0;1 > circ (k*2-1)*1.9;0.9;0.26 # branco; cheio; luz 0.5; nome H | cada k;0;1 > circ (k*2-1)*1.9;-0.9;0.26 # branco; cheio; luz 0.5; nome H | cada k;0;1 > circ (k*2-1)*(0.3+0.6*a);2.0-0.7*a;0.26 # ouro; cheio; nome H | cada k;0;1 > seg (k*2-1)*1.1;0.3;(k*2-1)*1.75;0.75 # claro | cada k;0;1 > seg (k*2-1)*1.1;-0.3;(k*2-1)*1.75;-0.75 # claro | cada k;0;1 > seg (k*2-1)*0.9;0.4;(k*2-1)*0.9;1.05 # ouro; luz a | fala {a<0.95 ? "O hidrogênio se aproxima da dupla, com níquel de catalisador." : "A dupla virou simples e cada carbono ganhou um H: etano."}
? O que se forma de propeno com HCl (regra de Markovnikov)?
- O H vai para o carbono com mais H. :: \text{CH}_3\text{–CHCl–CH}_3
* 2-cloropropano

## Oxidação e fermentação
Álcool oxida para aldeído e depois ácido: é o vinho virando vinagre. Levedura faz o contrário do açúcar: álcool e gás, que cresce o pão.
$ \text C_6\text H_{12}\text O_6\to2\text C_2\text H_5\text{OH}+2\text{CO}_2
% x 0;10 | y 0;190 | eixos Dias;Quantidade (g) | mover k;0.6;0.1;1.5;0.05;Atividade da levedura | mover t;3;0;9.8;0.1;Dia | curva 180*exp(-k*x) # rosa; grosso; nome açúcar | curva 92*(1-exp(-k*x)) # azul; grosso; nome álcool | curva 88*(1-exp(-k*x)) # laranja; grosso; nome CO₂ | ponto t;92*(1-exp(-k*t)) # ouro; grosso | fala De 180 g de glicose saem no máximo 92 g de etanol e 88 g de gás. No dia {t|1} já são {92*(1-exp(-k*t))|0} g de álcool.
? Quanto etanol se faz com 1 kg de glicose?
- 180 g dão 92 g. :: \frac{1000\cdot92}{180}
* 511 g
! 1000*92/180 = 511

## Saponificação e biodiesel
Gordura com soda dá **sabão** e glicerina. Gordura com metanol dá **biodiesel**. O sabão tem cabeça que gosta de água e cauda que gosta de óleo.
$ \text{gordura}+3\text{NaOH}\to3\,\text{sabão}+\text{glicerina}
% x -4;4 | y -2.6;2.6 | eq | eixos nao | tempo t;0;1;4;vez | var a;min(1,1.2*t) | circ 0;0;0.95 # ouro; cheio; nome óleo | cada k;0;15 > circ (3.4-1.6*a)*cos(k*pi/8);(3.4-1.6*a)*0.95*sin(k*pi/8);0.15 # azul; cheio | cada k;0;15 > seg (3.25-1.6*a)*cos(k*pi/8);(3.25-1.6*a)*0.95*sin(k*pi/8);(2.4-1.6*a)*cos(k*pi/8);(2.4-1.6*a)*0.95*sin(k*pi/8) # laranja; grosso | fala {a<0.95 ? "As caudas laranja entram no óleo, as cabeças azuis ficam na água." : "Micela: o óleo ficou preso dentro e a água leva tudo embora."}
? Quantos mols de NaOH saponificam 2 mol de triglicerídeo?
- Três por molécula. :: 2\cdot3
* 6 mol
! 2*3 = 6
`;
