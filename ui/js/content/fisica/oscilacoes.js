export default String.raw`
# Oscilações | intermediario
> Vai e volta: molas, pêndulos, pontes e circuitos.

## Movimento harmônico simples
Quanto mais longe do centro, mais forte o puxão de volta. O resultado é um seno no tempo: a sombra de um movimento circular.
$ x=A\cos(\omega t+\varphi),\qquad T=2\pi\sqrt{\frac mk}
% x -1;11 | y -2.2;2.6 | eixos nao | mover m;1;0.2;4;0.1;Massa;kg | mover k;10;2;40;1;Mola;N/m | tempo t;0;6;6 | var w;sqrt(k/m) | seg 0.2;2.4;2.2;2.4 # claro; grosso | mola 1.2;2.4;1.2;0.35+1.1*cos(w*t) # azul | ret 1.2;1.1*cos(w*t);0.9;0.6 # laranja; cheio; nome {m|1} kg | curva 1.1*cos(w*(t-(x-3)*0.5));3;11 # ouro | ponto 3;1.1*cos(w*t) # ouro; grosso | seg 1.7;1.1*cos(w*t);3;1.1*cos(w*t) # cinza; tracejado | fala Período {tau/w|2} s, ou {w/tau|2} oscilações por segundo. A amplitude não muda o período.
? Uma mola de 200 N/m sustenta 0,5 kg. Qual o período?
- Aplique. :: 2\pi\sqrt{\frac{0,5}{200}}
* 0,31 s
! 2*pi*sqrt(0.5/200) = 0.314

## Pêndulo simples
O período depende só do comprimento e da gravidade, nunca da massa. Vale para ângulos pequenos. Para grandes, demora um pouco mais.
$ T=2\pi\sqrt{\frac Lg}
% x -4;4 | y -3.6;0.6 | eq | eixos nao | mover L;1;0.3;3;0.05;Comprimento;m | mover a;20;5;60;1;Ângulo inicial;° | tempo t;0;8;8 | var th;a*pi/180*cos(sqrt(9.8/L)*t) | seg -1;0.2;1;0.2 # claro; grosso | seg 0;0.2;L*1.1*sin(th);0.2-L*1.1*cos(th) # claro | circ L*1.1*sin(th);0.2-L*1.1*cos(th);0.2 # laranja; cheio; luz 0.9 | arco 0;0.2;L*1.1;-pi/2-a*pi/180;-pi/2+a*pi/180 # cinza | fala Período {tau*sqrt(L/9.8)|3} s para {L|2} m. Na Lua, o mesmo pêndulo levaria {tau*sqrt(L/1.62)|3} s.
? Que comprimento tem um pêndulo de período 2 s? ($g=9,8$)
- Isole $L$. :: L=\frac{gT^2}{4\pi^2}
* 0,993 m
! 9.8*4/(4*pi^2) = 0.993

## Amortecimento e ressonância
Todo sistema tem uma frequência natural. Empurrado no ritmo certo, a amplitude cresce muito, mesmo com empurrões pequenos. É a **ressonância**: afina rádio, quebra taça e derruba ponte.
$ A(\omega)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+(\gamma\omega)^2}}
% x 0;3 | y 0;8 | eixos Frequência do empurrão / natural;Amplitude | mover g;0.2;0.13;1.5;0.01;Amortecimento | mover w;1;0.1;2.9;0.02;Frequência do empurrão | curva 1/sqrt((1-x^2)^2+(g*x)^2) # azul; grosso | ponto w;1/sqrt((1-w^2)^2+(g*w)^2) # ouro; grosso; nome {1/sqrt((1-w^2)^2+(g*w)^2)|2} | vert 1 # cinza; tracejado | fala {abs(w-1)<0.08 ? g>0.8 ? "No ritmo natural, mas com tanto atrito o pico some." : "No ritmo natural: ressonância." : w<1 ? "Devagar: o sistema acompanha o empurrão." : "Rápido demais: mal se mexe."} A amplitude é {1/sqrt((1-w^2)^2+(g*w)^2)|2} vezes a estática.
? Por que soldados quebram o passo ao cruzar uma ponte?
- Para não coincidir com $\omega_0$. :: \omega\ne\omega_0
* Para evitar a ressonância

## Osciladores acoplados e modos normais
Dois pêndulos ligados por uma mola passam a energia de um para o outro. Todo movimento deles é soma de dois modos simples: juntos e opostos.
$ \omega_1=\sqrt{\frac gL},\qquad\omega_2=\sqrt{\frac gL+\frac{2k}{m}}
% x -4;4 | y -3;1 | eq | eixos nao | mover k;0.5;0;2;0.05;Força da mola | escolha n;0;Começo;0=Só um puxado,1=Juntos,2=Opostos | tempo t;0;30;24 | var w1;3 | var w2;sqrt(9+2*k) | var a;0.45*(n==1 ? cos(w1*t) : n==2 ? cos(w2*t) : (cos(w1*t)+cos(w2*t))/2) | var b;0.45*(n==1 ? cos(w1*t) : n==2 ? -cos(w2*t) : (cos(w1*t)-cos(w2*t))/2) | seg -2.4;0.5;2.4;0.5 # claro; grosso | seg -1.2;0.5;-1.2+2.6*sin(a);0.5-2.6*cos(a) # claro | seg 1.2;0.5;1.2+2.6*sin(b);0.5-2.6*cos(b) # claro | mola -1.2+1.6*sin(a);0.5-1.6*cos(a);1.2+1.6*sin(b);0.5-1.6*cos(b) # azul | circ -1.2+2.6*sin(a);0.5-2.6*cos(a);0.2 # laranja; cheio; luz 0.9 | circ 1.2+2.6*sin(b);0.5-2.6*cos(b);0.2 # ouro; cheio; luz 0.9 | fala {n==0 ? "A energia passa de um para o outro e volta." : n==1 ? "Juntos: a mola não estica, frequência da gravidade." : "Opostos: a mola ajuda, e a frequência é maior."}
? Dois modos têm 3,0 e 3,2 rad/s. De quanto em quanto tempo a energia volta ao primeiro pêndulo?
- Período do batimento. :: \frac{2\pi}{3,2-3,0}
* 31,4 s
! 2*pi/0.2 = 31.4
`;
