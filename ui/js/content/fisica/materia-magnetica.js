export default String.raw`
# Magnetismo da matéria, plasma e fases | avancado
> Ímãs, bússolas, auroras e mudanças de estado.

## Ferro, para e diamagnetismo
Cada átomo é um ímã minúsculo. No **ferro** eles se alinham sozinhos em blocos. No alumínio, só com ajuda. Água e cobre até repelem um pouco.
$ \vec B=\mu_0(\vec H+\vec M)
% x -4;4 | y -2.2;2.2 | eq | eixos nao | mover H;0;0;1;0.01;Campo de fora | mover T;0.2;0;1.2;0.02;Temperatura (vezes a de Curie) | cada i;-6;6 > cada j;-3;3 > seta i*0.58-0.2*cos((1-min(1,H*0.85+(T<1 ? 0.25*(1-T) : 0)))*(T>=1 ? 3*sin(i*12.9+j*78.2) : 3*sin(floor((i+6)/4)*5.1+floor((j+3)/3)*7.7)));j*0.6-0.2*sin((1-min(1,H*0.85+(T<1 ? 0.25*(1-T) : 0)))*(T>=1 ? 3*sin(i*12.9+j*78.2) : 3*sin(floor((i+6)/4)*5.1+floor((j+3)/3)*7.7)));i*0.58+0.2*cos((1-min(1,H*0.85+(T<1 ? 0.25*(1-T) : 0)))*(T>=1 ? 3*sin(i*12.9+j*78.2) : 3*sin(floor((i+6)/4)*5.1+floor((j+3)/3)*7.7)));j*0.6+0.2*sin((1-min(1,H*0.85+(T<1 ? 0.25*(1-T) : 0)))*(T>=1 ? 3*sin(i*12.9+j*78.2) : 3*sin(floor((i+6)/4)*5.1+floor((j+3)/3)*7.7))) # cor T>=1 ? "laranja" : "azul" | fala {T>=1 ? "Acima da temperatura de Curie, o calor bagunça tudo e o ímã perde a força." : H>0.7 ? "Todos alinhados: ímã forte." : "Blocos com direções diferentes: o prego ainda não atrai."}
? Por que aquecer um ímã a 800 °C o estraga?
- O ferro perde a ordem a 770 °C. :: T>T_C
* Porque passa da temperatura de Curie

## Histerese
O ferro lembra. Tirado o campo, sobra magnetismo. Um laço largo é bom ímã, um laço fino é bom transformador.
$ W=\oint H\,dB
% x -3;3 | y -1.3;1.3 | eixos Campo aplicado;Magnetização | mover c;0.8;0.05;1.6;0.05;Campo que desmagnetiza | tempo t;0;6.2832;4 | curva tanh(1.6*(x+c)) # azul; grosso; nome diminuindo | curva tanh(1.6*(x-c)) # laranja; grosso; nome aumentando | ponto 2.8*cos(t);sin(t)>0 ? tanh(1.6*(2.8*cos(t)+c)) : tanh(1.6*(2.8*cos(t)-c)) # ouro; grosso | fala {c<0.3 ? "Laço fino: gasta pouca energia por volta. Serve para transformador." : "Laço largo: guarda o magnetismo. Serve para ímã e disco rígido."}
? Um núcleo perde 200 J/m³ por ciclo. Quanto dissipa a 60 Hz em 0,01 m³?
- Multiplique. :: 200\cdot60\cdot0,01
* 120 W
! 200*60*0.01 = 120

## Transições de fase
Água ferve de repente, ferro perde a força aos poucos. Perto do **ponto crítico**, coisas muito diferentes obedecem às mesmas potências.
$ M\propto(T_c-T)^\beta
% x 0;1.6 | y 0;1.12 | eixos Temperatura / crítica;Ordem | mover b;0.33;0.12;0.5;0.01;Expoente β | mover T;0.7;0.02;1.55;0.01;Temperatura | curva x<1 ? (1-x)^b*(1+0*x) : 0 # azul; grosso | vert 1 # ouro; tracejado; nome crítica | ponto T;T<1 ? (1-T)^b : 0 # laranja; grosso | fala {T<1 ? "Fase ordenada." : "Fase desordenada."} {abs(b-0.125)<0.012 ? "β = 1/8: ímã plano, resolvido por Onsager." : abs(b-0.33)<0.02 ? "β perto de 0,33: ímãs reais e também o ponto crítico da água." : abs(b-0.5)<0.012 ? "β = 1/2: teoria de campo médio." : ""}
? Com $\beta=\frac12$, quanto vale a ordem em $T=0,75T_c$ (relativa a $T=0$)?
- Aplique. :: \sqrt{0,25}
* 0,5
! sqrt(1-0.75) = 0.5

## Plasma e fusão controlada
O quarto estado: gás tão quente que perde os elétrons. 99% da matéria visível é plasma. No **tokamak**, ímãs seguram 150 milhões de graus sem encostar na parede.
$ n\,T\,\tau>3\cdot10^{21}\ \text{keV s/m}^3
%% alcance 7.6 | cam 0.7;0.55 | mover q;3;1;8;0.5;Voltas da espiral | tempo t;0;6.2832;4 | sup (1.8+0.75*cos(v))*cos(u);(1.8+0.75*cos(v))*sin(u);0.75*sin(v);0;tau;0;tau;40;16 # azul; luz 0.22 | sup (1.8+0.3*cos(v))*cos(u);(1.8+0.3*cos(v))*sin(u);0.3*sin(v);0;tau;0;tau;40;10 # rosa; luz 0.7 | curva (1.8+0.62*cos(q*u))*cos(u);(1.8+0.62*cos(q*u))*sin(u);0.62*sin(q*u);0;tau;240 # ouro; grosso | bola (1.8+0.62*cos(q*t))*cos(t);(1.8+0.62*cos(q*t))*sin(t);0.62*sin(q*t);0.1 # branco | fala As partículas seguem a linha dourada do campo magnético e dão a volta sem tocar a parede.
? Por que é preciso tanta temperatura para a fusão?
- Os núcleos se repelem. :: F\propto\frac{1}{r^2}
* Para os núcleos vencerem a repulsão elétrica
`;
