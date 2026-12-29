export default String.raw`
# Usinagem e CNC | intermediario
> Tirar material com precisão de um fio de cabelo.

## Velocidade de corte e avanço
A ferramenta tem uma velocidade certa para cada material. Rápido demais queima, devagar demais demora.
$ n=\frac{1000\,v_c}{\pi D},\qquad v_f=f_z\,z\,n
% x 0;50 | y 0;6200 | eixos Diâmetro (mm);Rotação (rpm) | mover d;12;3;49;1;Diâmetro;mm | escolha v;100;Material;30=Inox,100=Aço,200=Latão,400=Alumínio | curva min(9000,1000*v/(pi*x)) # azul; grosso | ponto d;min(6200,1000*v/(pi*d)) # ouro; grosso; nome {1000*v/(pi*d)|0} rpm | fala Corte a {v|0} m/min com fresa de {d|0} mm. Ferramenta menor gira mais rápido para a mesma velocidade na borda.
= Parâmetros de fresamento | in v;100;1;2000;Velocidade de corte;m/min | in D;12;0.1;500;Diâmetro da fresa;mm | in z;4;1;20;Dentes;;inteiro | in f;0.05;0.001;2;Avanço por dente;mm | in p;2;0.01;100;Profundidade;mm | in w;6;0.01;500;Largura;mm | out Rotação ; 1000*v/(pi*D) ; rpm ; 0 | out Avanço da mesa ; f*z*1000*v/(pi*D) ; mm/min ; 0 | out Material removido ; p*w*f*z*1000*v/(pi*D)/1000 ; cm³/min ; 2
? Fresa de 10 mm em aço a 120 m/min. Qual a rotação?
- Aplique. :: \frac{120.000}{\pi\cdot10}
* 3.820 rpm
! 120000/(pi*10) = 3820

## Código G
A máquina lê linhas simples: G0 vai rápido, G1 corta reto, G2 e G3 cortam em arco. X, Y e Z dizem para onde.
$ \text{G1 X40 Y20 F300}
%= gcode
? Quanto tempo leva G1 X60 a partir de X0 com F300?
- mm sobre mm/min. :: \frac{60}{300}\ \text{min}
* 12 s
! 60/300*60 = 12

## Torno e fresadora
No **torno** a peça gira e a ferramenta fica: eixos e parafusos. Na **fresadora** a ferramenta gira e a peça fica: blocos, moldes e furos. Com 5 eixos, faz-se até pás de turbina.
$ t=\frac{L}{f\,n}
%% alcance 7.6 | cam 0.9;0.3 | tempo t;0;1;6 | var c;-1.9+3.8*t | sup v;(v<c ? 0.72 : 1.05)*cos(u+t*60);(v<c ? 0.72 : 1.05)*sin(u+t*60);0;tau;-2;2;36;40 # claro | caixa -2.3;0;0;0.6;2.6;2.6 # cinza | poli c;0.7;0;c+0.35;1.7;0.2;c-0.35;1.7;0.2 # ouro | poli c;0.7;0;c+0.35;1.7;-0.2;c-0.35;1.7;-0.2 # ouro | caixa c;2.1;0;0.8;0.8;0.5 # laranja | fala A peça gira e a ferramenta anda ao longo dela, deixando o diâmetro menor. Já foram {100*t|0}% do passe.
? Tornear 200 mm com avanço 0,2 mm por volta a 800 rpm. Quanto tempo?
- Aplique. :: \frac{200}{0,2\cdot800}
* 1,25 min
! 200/(0.2*800) = 1.25
`;
