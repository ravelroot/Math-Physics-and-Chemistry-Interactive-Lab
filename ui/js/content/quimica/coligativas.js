export default String.raw`
# Propriedades coligativas | intermediario
> O que muda quando há partículas dissolvidas, não importa quais.

## Pressão de vapor
Moléculas escapam da superfície do líquido. Com soluto, menos escapam. O líquido ferve quando essa pressão iguala a do ar.
$ P=x_{\text{solvente}}\,P^\circ
% x 0;120 | y 0;1.6 | eixos Temperatura (°C);Pressão de vapor (atm) | mover h;0;0;8.8;0.1;Altitude;km | var p;exp(-h/8) | curva exp(13.7-5120/(x+273.15)) # azul; grosso; nome água | curva 0.85*exp(13.7-5120/(x+273.15)) # laranja; nome com soluto | horiz p # cinza; tracejado; nome ar | ponto 5120/(13.7-ln(p))-273.15;p # ouro; grosso; nome {5120/(13.7-ln(p))-273.15|1} °C | fala {h<0.1 ? "No nível do mar a água ferve perto de 100 °C." : "Mais alto, ar mais leve: a água ferve em temperatura menor e o feijão demora mais."}
? Com 1 mol de açúcar em 9 mol de água, quanto cai a pressão de vapor?
- Fração do solvente. :: \frac{9}{10}=0,9
* 10%
! 1-9/10 = 0.1

## Ponto de fervura e de congelamento
Soluto aumenta a temperatura de fervura e abaixa a de congelamento. É por isso que se joga sal na neve e aditivo no radiador.
$ \Delta T_e=iK_em,\qquad\Delta T_c=iK_cm
% x 0;6 | y -24;8 | eixos Sal na água (mol/kg);Variação (°C) | mover m;2;0;5.5;0.05;Sal;mol/kg | escolha i;2;Soluto;1=Açúcar,2=NaCl,3=CaCl₂ | curva i*0.512*x # laranja; grosso; nome fervura | curva -i*1.86*x # azul; grosso; nome congelamento | ponto m;i*0.512*m # ouro; grosso; nome {100+i*0.512*m|1} °C | ponto m;max(-24,-i*1.86*m) # ouro; grosso; nome {-i*1.86*m|1} °C | fala O NaCl se parte em 2 íons e vale por dois. O CaCl₂ vale por três. Só conta o número de partículas.
? A que temperatura congela uma solução de 1 mol/kg de NaCl?
- $i=2$. :: 2\cdot1,86\cdot1
* −3,72 °C
! -2*1.86*1 = -3.72

## Osmose
Numa membrana que só deixa passar água, ela vai do lado diluído para o concentrado. É assim que a raiz bebe água. Apertando ao contrário, tira-se sal do mar: **osmose reversa**.
$ \Pi=iCRT
% x -5;5 | y -0.6;5 | eixos nao | mover c;0.6;0;1.2;0.02;Sal do lado direito;mol/L | tempo t;0;1;4 | var d;1.4*c*(1-exp(-3*t)) | ret -2.2;(2.4-d/1.2)/2;4.2;2.4-d/1.2 # azul; cheio; luz 0.35 | ret 2.2;(2.4+d/1.2)/2;4.2;2.4+d/1.2 # azul; cheio; luz 0.35 | seg 0;0;0;4.6 # ouro; tracejado | cada k;0;11 > ponto 0.5+((k*0.37)%1)*3.6;0.2+((k*0.61)%1)*2.1 # laranja; se k<c*12 | cada k;0;4 > seta -0.8+1.5*((t*4+k*0.2)%1);0.4+k*0.42;-0.4+1.5*((t*4+k*0.2)%1);0.4+k*0.42 # branco; fino; se c>0.02&&t<0.9 | fala A água passa para o lado salgado até a coluna compensar. A pressão osmótica seria de {2*c*0.08206*298|1} atm.
? Qual a pressão osmótica do soro fisiológico (0,154 mol/L de NaCl) a 310 K?
- Aplique com $i=2$. :: 2\cdot0,154\cdot0,08206\cdot310
* 7,8 atm
! 2*0.154*0.08206*310 = 7.835
`;
