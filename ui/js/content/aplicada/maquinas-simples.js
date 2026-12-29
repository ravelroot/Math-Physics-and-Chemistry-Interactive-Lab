export default String.raw`
# Máquinas simples | basico
> Trocar força por caminho desde o Egito.

## Alavanca
Braço comprido, força pequena. O trabalho é o mesmo: quem faz menos força anda mais.
$ F_1d_1=F_2d_2,\qquad VM=\frac{d_1}{d_2}
% x -5;5 | y -1.6;3 | eq | eixos nao | mover d;3.6;0.8;4.2;0.1;Braço da força;m | tempo t;0;6.2832;4 | var a;0.16+0.14*sin(t) | poli -0.4;-1.2;0.4;-1.2;0;0 # ouro; cheio | seg -1.2*cos(a);1.2*sin(a);d*cos(a);-d*sin(a) # claro; grosso | ret -1.2*cos(a);1.2*sin(a)+0.45;0.8;0.8 # laranja; cheio; nome 300 kg | seta d*cos(a);1.6-d*sin(a);d*cos(a);0.1-d*sin(a) # azul; grosso; nome {300*1.2/d|0} kgf | fala Vantagem {d/1.2|2}. Para erguer 10 cm, a mão desce {10*d/1.2|0} cm.
? Braço de 1,5 m para a força e 0,3 m para a carga de 600 N. Qual a força?
- Iguale os torques. :: \frac{600\cdot0,3}{1,5}
* 120 N
! 600*0.3/1.5 = 120

## Polias
Uma polia fixa só muda a direção. Cada polia móvel divide a força por dois. É a talha da oficina.
$ F=\frac{P}{n}
% x -4;4 | y -4;2.6 | eq | eixos nao | mover n;2;1;4;1;Cordas segurando a carga | tempo t;0;6.2832;4 | var y;-1.8+0.6*sin(t) | seg -2.6;2.2;2.6;2.2 # claro; grosso | cada k;0;3 > seg -0.45*(n-1)+0.9*k;2.2-(k%2==0 ? 0.6 : 0.6);-0.45*(n-1)+0.9*k;y+0.4 # ouro; grosso; se k<n | circ 0;1.6;0.45 # azul; cheio | circ 0;y;0.45 # azul; cheio; se n>1 | seg 0;y;0;y-0.7 # claro | ret 0;y-1.2;1.4;0.9 # laranja; cheio; nome 100 kg | seta 2.4;1.6;2.4;-0.3-0.3*sin(t) # rosa; grosso; nome {100/n|0} kgf | seg 0.45;1.7;2.4;1.6 # ouro; grosso | fala Com {n|0} trechos de corda, cada um segura {100/n|1} kg. Para subir 1 m, puxam-se {n|0} m.
? Uma talha de 6 cordas ergue 900 kg. Qual a força, sem atrito?
- Divida. :: \frac{900}{6}
* 150 kgf
! 900/6 = 150

## Plano inclinado, cunha e parafuso
Rampa comprida, força pequena. O parafuso é uma rampa enrolada: uma chave comum prende com toneladas.
$ F=P\,\operatorname{sen}\theta,\qquad F_{\text{parafuso}}=\frac{2\pi R}{p}F
%% alcance 6 | cam 0.6;0.25 | mover p;0.45;0.2;0.9;0.01;Passo da rosca | tempo t;0;6.2832;3 | prisma 36;0.7;3.4;0.7;-1.7 # claro | tubo 0.8*cos(u+t);0.8*sin(u+t);p*u/tau-1.7;0;tau*3.2/p;0.09;300 # azul | prisma 6;1.3;0.5;1.3;1.55;0 # laranja | fala Uma volta avança {p*10|1} mm. Com chave de 20 cm, a força se multiplica por {2*pi*200/(p*10)|0}, sem contar o atrito.
? Um macaco de rosca tem passo 5 mm e alavanca de 40 cm. Qual a vantagem ideal?
- Volta sobre passo. :: \frac{2\pi\cdot400}{5}
* 503
! 2*pi*400/5 = 502.7
`;
