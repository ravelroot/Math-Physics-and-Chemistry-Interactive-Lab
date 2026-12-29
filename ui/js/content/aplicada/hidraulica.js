export default String.raw`
# Hidráulica e pneumática | intermediario
> Líquido para força, ar para velocidade.

## Cilindros
A pressão empurra o pistão. Óleo a 200 bar numa área do tamanho da palma da mão ergue um caminhão.
$ F=pA,\qquad v=\frac QA
% x -1;11 | y -1.6;3.4 | eixos nao | mover p;160;20;300;5;Pressão;bar | mover d;80;30;150;5;Diâmetro;mm | tempo t;0;6.2832;5 | var x;3+2*(0.5-0.5*cos(t)) | var h;d/75 | seg 0;1+h/2;6;1+h/2 # claro; grosso | seg 0;1-h/2;6;1-h/2 # claro; grosso | seg 0;1-h/2;0;1+h/2 # claro; grosso | ret x/2-0.1;1;x-0.2;h*0.92 # laranja; cheio; luz 0.35+p/600 | ret x;1;0.4;h*0.95 # ouro; cheio | ret x+2.2;1;4;h*0.3 # cinza; cheio | seta 0.5;-1.2;0.5;1-h/2 # laranja; grosso; nome óleo | texto 8.8;2.9;{p*0.1*pi*d^2/4/9810|1} t # branco; grosso | fala {p|0} bar em {d|0} mm empurra com {p*0.1*pi*d^2/4/1000|0} kN. Dobrar o diâmetro quadruplica a força.
= Cilindro hidráulico | in p;160;0;1000;Pressão;bar | in D;80;1;2000;Diâmetro do pistão;mm | in d;45;0;1999;Diâmetro da haste;mm | in Q;30;0;10000;Vazão;L/min | out Força avançando ; p*0.1*pi*D^2/4/1000 ; kN ; 2 | out Força recuando ; p*0.1*pi*(D^2-d^2)/4/1000 ; kN ; 2 | out Velocidade avançando ; Q/6/(pi*D^2/4/100)*100/100 ; dm/s ; 3
? Cilindro de 100 mm a 100 bar. Qual a força?
- 100 bar são 10 N/mm². :: 10\cdot\pi\cdot50^2
* 78,5 kN
! 10*pi*50^2/1000 = 78.54

## Válvulas e circuitos
A **direcional** escolhe o lado, a **de alívio** protege, a **reguladora** controla a velocidade. Os símbolos são padronizados no mundo todo.
$ Q=C_v\sqrt{\frac{\Delta p}{\rho}}
% x -5;5 | y -3;3 | eixos nao | escolha s;1;Posição da válvula;1=Avança,0=Parada,-1=Recua | tempo t;0;1;2.4 | ret 0;-0.6;3.6;1 # azul | seg -0.6;-1.1;-0.6;-0.1 # azul | seg 0.6;-1.1;0.6;-0.1 # azul | seta -1.4;-1;-1.4;-0.2 # azul | seta -0.9;-0.2;-0.9;-1 # azul | seta 0.8;-1;1.4;-0.2 # azul | seta 1.5;-1;0.9;-0.2 # azul | ret 0;1.9;4.4;1 # claro | var x;s==1 ? -1.4+2.8*t : s==-1 ? 1.4-2.8*t : 0 | ret x;1.9;0.25;1 # ouro; cheio | seg x;1.9;x+2.6;1.9 # claro; grosso | seg -0.6-0.9*0;-0.1;-1.9;1.4 # cor s==1 ? "laranja" : s==-1 ? "azul" : "escuro"; grosso | seg 0.6;-0.1;1.9;1.4 # cor s==-1 ? "laranja" : s==1 ? "azul" : "escuro"; grosso | circ -0.6;-2.3;0.45 # laranja; cheio; nome bomba | seg -0.6;-1.85;-0.6;-1.1 # laranja; grosso | seg 0.6;-1.1;0.6;-2.3 # azul; grosso | ret 0.6;-2.5;1;0.4 # azul; cheio; nome tanque | fala {s==1 ? "O óleo entra pela esquerda e o pistão avança." : s==-1 ? "Trocou as linhas: o pistão volta." : "Tudo fechado: o pistão fica travado."}
? Uma vazão passa por um orifício com 4 bar de queda. Quanto passa com 16 bar?
- Raiz da razão. :: \sqrt{\frac{16}{4}}
* O dobro
! sqrt(16/4) = 2

## Bombas e turbinas
A bomba centrífuga joga água para fora girando. A turbina faz o contrário. Itaipu tem 20 turbinas de 700 MW.
$ P=\rho gQH\,\eta
% x 0;100 | y 0;60 | eixos Vazão (m³/h);Altura (m) | mover n;100;60;110;1;Rotação da bomba;% | mover k;0.004;0.001;0.012;0.0005;Resistência do cano | curva 50*(n/100)^2-0.0045*x^2 # azul; grosso; nome bomba | curva 10+k*x^2 # laranja; grosso; nome cano | var q;sqrt(max(0,(50*(n/100)^2-10)/(0.0045+k))) | ponto q;10+k*q^2 # ouro; grosso; nome {q|0} m³/h | fala Trabalha no cruzamento: {q|0} m³/h a {10+k*q^2|0} m. Potência hidráulica de {9.81*q/3600*(10+k*q^2)|2} kW.
? Uma turbina recebe 500 m³/s com queda de 100 m e rende 92%. Qual a potência? ($g=9,8$)
- Aplique. :: 1000\cdot9,8\cdot500\cdot100\cdot0,92
* 451 MW
! 1000*9.8*500*100*0.92/1e6 = 450.8
`;
