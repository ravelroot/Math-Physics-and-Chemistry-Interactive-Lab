export default String.raw`
# Acústica | intermediario
> A física da música, do eco e do ultrassom.

## Timbre e harmônicos
Violão e flauta tocam a mesma nota e soam diferente: a mistura de **harmônicos** é a assinatura do instrumento.
$ y=\sum a_n\operatorname{sen}(2\pi nft)
% x 0;2 | y -2;2 | eixos Tempo (ciclos);Pressão | mover a;0.5;0;1;0.01;2º harmônico | mover b;0.3;0;1;0.01;3º harmônico | mover c;0.1;0;1;0.01;5º harmônico | tempo t;0;1;2 | curva sin(tau*(x-t))+a*sin(tau*2*(x-t))+b*sin(tau*3*(x-t))+c*sin(tau*5*(x-t)) # azul; grosso | curva sin(tau*(x-t)) # cinza; tracejado | fala A nota é a mesma. {a+b+c<0.1 ? "Som puro, de diapasão." : b>a ? "Mais ímpares: som oco, de clarinete." : "Muitos harmônicos: som cheio, de corda."}
? O lá tem 440 Hz. Qual a frequência do 3º harmônico?
- Multiplique. :: 3\cdot440
* 1.320 Hz
! 3*440 = 1320

## Escala musical
Uma oitava dobra a frequência e se divide em 12 passos iguais. Notas que combinam têm razões simples, como 3:2.
$ f_n=440\cdot2^{n/12}
% x -0.6;12.6 | y 400;920 | eixos nao | mover n;7;0;12;1;Semitons acima do lá | barras 440*2^(n/12);0;12 # azul | ret n;440*2^(n/12)/2+200;0.9;440*2^(n/12)-400 # ouro; cheio | texto n;440*2^(n/12)+22;{440*2^(n/12)|0} Hz # ouro; grosso | fala {n==0 ? "Lá" : n==1 ? "Lá sustenido" : n==2 ? "Si" : n==3 ? "Dó" : n==4 ? "Dó sustenido" : n==5 ? "Ré" : n==6 ? "Ré sustenido" : n==7 ? "Mi" : n==8 ? "Fá" : n==9 ? "Fá sustenido" : n==10 ? "Sol" : n==11 ? "Sol sustenido" : "Lá, uma oitava acima"}: razão {2^(n/12)|3}. {n==7 ? "Quase 3:2, a quinta, a combinação mais agradável." : ""}
? Quantas vezes um semitom aumenta a frequência?
- Raiz 12 de 2. :: 2^{1/12}
* 1,0595
! 2^(1/12) = 1.0595

## Tubos: flauta e garrafa
Tubo aberto dos dois lados tem todos os harmônicos. Fechado de um lado, só os ímpares, e toca uma oitava mais grave.
$ f_n=\frac{nv}{2L}\ (\text{aberto}),\qquad f_n=\frac{(2n-1)v}{4L}\ (\text{fechado})
% x -0.4;4.6 | y -1.2;1.4 | eixos nao | escolha k;0;Tubo;0=Aberto,1=Fechado | mover n;1;1;4;1;Harmônico | tempo t;0;6.2832;2 | seg 0;0.8;4;0.8 # claro; grosso | seg 0;-0.8;4;-0.8 # claro; grosso | seg 4;-0.8;4;0.8 # claro; grosso; se k==1 | curva 0.7*cos((k==1 ? (2*n-1)*pi/8 : n*pi/4)*x)*cos(t);0;4 # azul; grosso | curva 0.7*cos((k==1 ? (2*n-1)*pi/8 : n*pi/4)*x);0;4 # escuro | curva -0.7*cos((k==1 ? (2*n-1)*pi/8 : n*pi/4)*x);0;4 # escuro | fala Num tubo de 50 cm: {k==1 ? (2*n-1)*340/2 : n*340|0} Hz. Na ponta aberta o ar se move livre, na fechada fica parado.
? Que nota (Hz) dá um tubo fechado de 25 cm? ($v=340$)
- Fundamental. :: \frac{340}{4\cdot0,25}
* 340 Hz
! 340/(4*0.25) = 340

## Eco, sonar e ultrassom
O som bate e volta. O tempo diz a distância. Morcegos, navios e exames de bebê usam o mesmo truque.
$ d=\frac{vt}{2}
% x -0.6;10.6 | y -1.6;2 | eixos nao | mover d;6;2;9.5;0.1;Distância;m | tempo t;0;2;3 | ret 0;0;0.5;1.2 # azul; cheio | ret d+0.25;0;0.4;2.6 # claro; cheio | cada k;0;4 > arco t<1 ? 0 : d;0;max(0.05,(t<1 ? t : t-1)*d-k*0.28);t<1 ? -0.4 : pi-0.4;t<1 ? 0.4 : pi+0.4 # ouro; grosso; se (t<1 ? t : t-1)*d>k*0.28 | fala Ida e volta de {2*d|1} m: {2*d/340*1000|1} milissegundos no ar. {2*d<34 ? "Perto demais para ouvir eco, que precisa de 0,1 s." : ""}
? O sonar recebe o eco em 0,4 s na água (1.500 m/s). Qual a profundidade?
- Metade do caminho. :: \frac{1500\cdot0,4}{2}
* 300 m
! 1500*0.4/2 = 300
`;
