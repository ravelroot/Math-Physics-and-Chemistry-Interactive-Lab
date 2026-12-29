export default String.raw`
# Estática e torque | basico
> Por que a porta abre pela ponta, e por que a ponte não cai.

## Torque
Torque é a capacidade de girar: força vezes distância até o eixo. O dobro da distância pede metade da força. É por isso que a maçaneta fica longe da dobradiça.
$ \tau=F\,d\,\operatorname{sen}\theta
% x -2;8 | y -2.4;2.6 | eq | eixos nao | mover d;3;0.5;5.5;0.1;Distância até o eixo;m | mover t;90;10;170;1;Ângulo da força;° | seg 0;0;6;0 # claro; grosso | ponto 0;0 # ouro; grosso; nome eixo | seta d;0;d+1.8*cosd(t);1.8*sind(t) # laranja; grosso; nome 20 N | arco 0;0;0.8;0;1.8*sind(t)*d/5.5+0.1 # azul; grosso | fala Torque: 20 × {d|1} × sen {t|0}° = {20*d*sind(t)|1} N·m. {abs(t-90)<2 ? "A 90° o torque é máximo." : ""}
? Uma chave de 30 cm recebe 40 N na ponta, em ângulo reto. Qual o torque?
- Multiplique. :: 40\cdot0,30
* 12 N·m
! 40*0.3 = 12

## Equilíbrio de corpos extensos
Para nada se mover, a soma das forças é zero. Para nada girar, a soma dos torques também. A gangorra equilibra quando peso vezes distância empata.
$ \sum\vec F=0,\qquad\sum\tau=0
% x -6;6 | y -1.6;3 | eq | eixos nao | mover m;40;20;80;1;Massa da esquerda;kg | mover d;3;1;4.5;0.1;Distância da esquerda;m | var T;m*d-60*2 | var a;clamp(T/500,-0.22,0.22) | seg -5*cos(a);-5*sin(a);5*cos(a);5*sin(a) # claro; grosso | poli -0.5;-1.2;0.5;-1.2;0;0 # ouro; cheio | var ra;0.14+0.05*sqrt(m) | circ -d*cos(a);-d*sin(a)+ra;ra # azul; cheio; nome {m|0} kg | circ 2*cos(a);2*sin(a)+0.53;0.53 # laranja; cheio; nome 60 kg | fala Esquerda: {m|0} × {d|1} = {m*d|0}. Direita: 60 × 2 = 120. {abs(T)<2 ? "Equilíbrio." : T>0 ? "Desce para a esquerda." : "Desce para a direita."}
? Um pai de 80 kg senta a 1,5 m do centro. A que distância a filha de 30 kg deve sentar?
- Iguale os torques. :: 80\cdot1,5=30d
* 4 m
! 80*1.5/30 = 4

## Vigas, treliças e apoios
Uma carga no meio da ponte se divide igual entre os apoios. Quanto mais perto de um deles, mais esse apoio carrega.
$ R_A=P\,\frac{L-x}{L},\qquad R_B=P\,\frac xL
% x -1;11 | y -1.8;4 | eq | eixos nao | mover x;3;0;10;0.1;Posição do caminhão;m | seg 0;0;10;0 # claro; grosso | poli -0.4;-0.8;0.4;-0.8;0;0 # cinza; cheio | poli 9.6;-0.8;10.4;-0.8;10;0 # cinza; cheio | ret clamp(x,0.6,9.4);0.5;1.2;0.7 # azul; cheio | seta x;0.1;x;-1.4 # laranja; grosso; nome 100 kN | seta 0;0.2;0;0.2+3*(10-x)/10 # verde; grosso; nome {100*(10-x)/10|0} | seta 10;0.2;10;0.2+3*x/10 # verde; grosso; nome {10*x|0} | fala Apoio esquerdo {10*(10-x)|0} kN, direito {10*x|0} kN. A soma é sempre 100 kN.
? Numa viga de 6 m apoiada nas pontas, há 900 N a 2 m da esquerda. Quanto suporta o apoio direito?
- Torque em relação ao esquerdo. :: R_B=\frac{900\cdot2}{6}
* 300 N
! 900*2/6 = 300
`;
