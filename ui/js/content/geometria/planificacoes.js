export default String.raw`
# Planificações e áreas de sólidos | basico
> Abrir a caixa para saber quanto papelão ela gasta.

## Planificação do cubo e da caixa
Um cubo aberto vira seis quadrados. Existem 11 moldes diferentes que fecham.
$ A=2(ab+bc+ac)
%% alcance 7.4 | cam 0.6;0.6 | mover t;0.6;0;1;0.01;Abrir | var a;(1-t)*pi/2 | var c;cos(a) | var s;sin(a) | poli -0.7;-0.7;0;0.7;-0.7;0;0.7;0.7;0;-0.7;0.7;0 # azul | poli 0.7;-0.7;0;0.7+1.4*c;-0.7;1.4*s;0.7+1.4*c;0.7;1.4*s;0.7;0.7;0 # laranja | poli -0.7;-0.7;0;-0.7-1.4*c;-0.7;1.4*s;-0.7-1.4*c;0.7;1.4*s;-0.7;0.7;0 # laranja | poli -0.7;0.7;0;-0.7;0.7+1.4*c;1.4*s;0.7;0.7+1.4*c;1.4*s;0.7;0.7;0 # ouro | poli -0.7;-0.7;0;-0.7;-0.7-1.4*c;1.4*s;0.7;-0.7-1.4*c;1.4*s;0.7;-0.7;0 # ouro | poli 0.7+1.4*c;-0.7;1.4*s;0.7+1.4*c+1.4*cos(2*a);-0.7;1.4*s+1.4*sin(2*a);0.7+1.4*c+1.4*cos(2*a);0.7;1.4*s+1.4*sin(2*a);0.7+1.4*c;0.7;1.4*s # verde | fala {t<0.02 ? "Caixa fechada." : t>0.98 ? "Molde aberto: uma cruz de seis quadrados." : "Abrindo…"} A área não muda ao dobrar.
? Quanto papelão gasta uma caixa de 30 × 20 × 10 cm?
- Três pares de faces. :: 2(600+200+300)
* 2.200 cm²
! 2*(600+200+300) = 2200

## Cilindro e cone
A lateral do cilindro aberta é um **retângulo**. A do cone é uma fatia de pizza, com raio igual à geratriz.
$ A_{\text{cil}}=2\pi rh,\qquad A_{\text{cone}}=\pi rg
%% alcance 8 | cam 0.5;0.35 | mover t;0.5;0;0.98;0.01;Desenrolar | var k;1/max(0.02,1-t) | sup 0.9*k*sin(u/k)+0;0.9*k*cos(u/k)-0.9*k+0.9;v;-pi;pi;-1;1;48;2 # azul | curva 0.9*k*sin(u/k);0.9*k*cos(u/k)-0.9*k+0.9;1;-pi;pi # ouro; grosso | fala {t<0.02 ? "Cilindro fechado." : t>0.95 ? "Quase um retângulo de base 2πr." : "Desenrolando."} O comprimento da borda dourada é sempre {2*pi*0.9|2}.
? Quanto rótulo gasta uma lata de raio 4 cm e altura 12 cm?
- Retângulo $2\pi r\times h$. :: 2\pi\cdot4\cdot12
* 301,6 cm²
! 2*pi*4*12 = 301.6

## Quanto cresce
Dobrar o tamanho multiplica a área por 4 e o volume por 8. Por isso elefante precisa de perna grossa e formiga carrega 50 vezes o seu peso.
$ A\propto k^2,\qquad V\propto k^3
%% alcance 9 | cam 0.7;0.35 | mover k;2;0.5;2.6;0.05;Escala | caixa -2;0;0.5;1;1;1 # azul | caixa 1.2;0;k/2;k;k;k # laranja | chao 3 | fala Lado {k|2} vezes, área {k^2|2} vezes, volume {k^3|2} vezes.
? Uma maquete na escala 1:50 pesa 2 kg. Quanto pesaria a obra do mesmo material?
- Volume com o cubo. :: 2\cdot50^3
* 250 toneladas
! 2*50^3/1000 = 250
`;
