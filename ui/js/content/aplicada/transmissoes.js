export default String.raw`
# Engrenagens e transmissões | intermediario
> Levar rotação de um lugar a outro mudando força e velocidade.

## Engrenagens
A pequena gira rápido, a grande gira forte. A razão é a dos dentes. Vizinhas giram em sentidos contrários.
$ \frac{\omega_1}{\omega_2}=\frac{z_2}{z_1}=\frac{\tau_2}{\tau_1}
% x -4.6;4.6 | y -2.6;2.6 | eq | eixos nao | mover a;12;8;24;1;Dentes da motora | mover b;24;8;30;1;Dentes da movida | tempo t;0;6.2832;8 | var m;0.13*36/(a+b) | var ra;a*m/2*1.6 | var rb;b*m/2*1.6 | roda -rb;0;ra;a;t*(b>=1 ? 1 : 1)*2 # azul; cheio | roda ra;0;rb;b;-t*2*a/b+pi/b+pi # laranja; cheio | ponto -rb;0 # branco | ponto ra;0 # branco | fala Relação {b/a|2} para 1. A movida gira a {100*a/b|0}% da velocidade, com {b/a|2} vezes o torque.
? Motora de 15 dentes a 1.200 rpm e movida de 45. Qual a rotação de saída?
- Razão dos dentes. :: 1200\cdot\frac{15}{45}
* 400 rpm
! 1200*15/45 = 400

## Correias e correntes
Ligam eixos distantes. A correia escorrega se sobrecarregada, o que protege. A corrente não escorrega, como na bicicleta.
$ v=\omega_1r_1=\omega_2r_2,\qquad\frac{T_1}{T_2}=e^{\mu\beta}
% x -5;5 | y -2.2;2.2 | eq | eixos nao | mover r;0.7;0.4;1.6;0.05;Raio da polia motora | mover R;1.5;0.5;1.7;0.05;Raio da polia movida | tempo t;0;6.2832;5 | var a;asin((R-r)/5) | circ -2.5;0;r # azul; cheio | circ 2.5;0;R # laranja; cheio | seg -2.5-r*sin(a);r*cos(a);2.5-R*sin(a);R*cos(a) # ouro; grosso | seg -2.5-r*sin(a);-r*cos(a);2.5-R*sin(a);-R*cos(a) # ouro; grosso | seg -2.5;0;-2.5+r*cos(t*2);r*sin(t*2) # branco; grosso | seg 2.5;0;2.5+R*cos(t*2*r/R);R*sin(t*2*r/R) # branco; grosso | cada k;0;7 > ponto -2.5-r*sin(a)+5*((k/8+t*2*r/5)%1);r*cos(a)+(R-r)*cos(a)*((k/8+t*2*r/5)%1) # branco; fino | fala A movida gira {r/R|2} vezes a velocidade da motora. A correia anda na mesma velocidade nas duas.
? Polia de 10 cm a 1.800 rpm move outra de 30 cm. Qual a rotação?
- Inverso dos diâmetros. :: 1800\cdot\frac{10}{30}
* 600 rpm
! 1800*10/30 = 600

## Trens de engrenagens e planetárias
Várias reduções seguidas se multiplicam. A **planetária** põe engrenagens girando em volta de outra: câmbio automático e parafusadeira.
$ i=\prod\frac{z_{\text{movida}}}{z_{\text{motora}}},\qquad i_{\text{plan}}=1+\frac{z_{\text{anel}}}{z_{\text{sol}}}
% x -3;3 | y -2.7;2.7 | eq | eixos nao | tempo t;0;6.2832;9 | circ 0;0;2.5 # cinza; grosso | cada k;0;47 > seg 2.5*cos(tau*k/48);2.5*sin(tau*k/48);2.36*cos(tau*k/48);2.36*sin(tau*k/48) # cinza | roda 0;0;0.8;16;t*4 # azul; cheio | cada k;0;2 > roda 1.6*cos(t+k*tau/3);1.6*sin(t+k*tau/3);0.8;16;-2*t+pi/16+k*tau/3*3 # laranja; cheio | poli 1.6*cos(t);1.6*sin(t);1.6*cos(t+tau/3);1.6*sin(t+tau/3);1.6*cos(t+2*tau/3);1.6*sin(t+2*tau/3) # ouro; grosso | fala Anel parado com 48 dentes e sol com 16: o suporte dourado gira 4 vezes mais devagar que o sol azul.
? Redutor com estágios 3:1, 4:1 e 5:1. Qual a redução total?
- Multiplique. :: 3\cdot4\cdot5
* 60:1
! 3*4*5 = 60
`;
