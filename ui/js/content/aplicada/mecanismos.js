export default String.raw`
# Mecanismos | intermediario
> Transformar giro em vaivém e vaivém em giro.

## Biela e manivela
O pistão sobe e desce, o eixo gira. Está em motores, compressores e máquinas de costura.
$ x=r\cos\theta+\sqrt{\ell^2-r^2\operatorname{sen}^2\theta}
% x -2;6.4 | y -2;2 | eq | eixos nao | mover r;1;0.4;1.4;0.05;Manivela | mover l;3;2;4;0.05;Biela | tempo t;0;6.2832;3.4 | var x;r*cos(t)+sqrt(l^2-(r*sin(t))^2) | circ 0;0;r # escuro | seg l-r-0.6;0.55;l+r+0.9;0.55 # claro; grosso | seg l-r-0.6;-0.55;l+r+0.9;-0.55 # claro; grosso | seg 0;0;r*cos(t);r*sin(t) # azul; grosso | seg r*cos(t);r*sin(t);x;0 # laranja; grosso | ret x+0.35;0;0.8;1 # ouro; cheio | ponto 0;0 # branco | ponto r*cos(t);r*sin(t) # branco | ponto x;0 # branco | fala O pistão está em {x|2} e o curso é {2*r|2}. O movimento não é um seno perfeito, por causa da biela inclinada.
? Manivela de 40 mm. Qual o curso do pistão?
- Duas vezes o raio. :: 2\cdot40
* 80 mm
! 2*40 = 80

## Came e seguidor
A forma da came é o programa do movimento. Ela abre as válvulas do motor na hora certa.
$ y(\theta)=\frac h2\left(1-\cos\frac{2\pi\theta}{\beta}\right)
% x -3;7 | y -2.2;4 | eixos nao | mover h;0.9;0.2;1.3;0.05;Altura do ressalto | tempo t;0;6.2832;4 | param (1.1+(u<2.4 ? h/2*(1-cos(tau*u/2.4)) : 0))*sin(u-t);(1.1+(u<2.4 ? h/2*(1-cos(tau*u/2.4)) : 0))*cos(u-t);0;tau # azul; grosso | var s;1.1+(t<2.4 ? h/2*(1-cos(tau*t/2.4)) : 0) | seg 0;s;0;s+1.4 # laranja; grosso | ret 0;s+0.08;0.9;0.16 # laranja; cheio | ponto 0;0 # branco | seg 2.4;1.1;6.8;1.1 # escuro | param 2.4+u*0.7;1.1+(u<2.4 ? h/2*(1-cos(tau*u/2.4)) : 0);0;t+0.01 # ouro; grosso | ponto 2.4+t*0.7;s # ouro; grosso | fala O seguidor sobe {s-1.1|2}. O gráfico dourado é a altura em uma volta.
? O seguidor sobe 10 mm em meio ressalto de 120°. Onde está em 60° do ressalto?
- No meio do ressalto, a altura é máxima. :: \frac{10}{2}(1-\cos180°)
* 10 mm
! 10/2*(1-cosd(180)) = 10

## Quatro barras
Quatro hastes ligadas em anel geram movimentos incríveis: limpador de para-brisa, alicate, suspensão. A regra de **Grashof** diz se alguma dá volta inteira.
$ s+\ell\le p+q
% x -2.2;5 | y -2.2;3 | eq | eixos nao | mover b;2.8;2.2;3.6;0.05;Barra de ligação | tempo t;0;6.2832;5 | var ax;cos(t) | var ay;sin(t) | var d;hypot(3-ax,-ay) | var c;(b^2-4.84+d^2)/(2*d) | var h;sqrt(max(0,b^2-c^2)) | var px;ax+c*(3-ax)/d+h*ay/d | var py;ay-c*ay/d+h*(3-ax)/d | circ 0;0;1 # escuro | seg 0;0;3;0 # claro; grosso | seg 0;0;ax;ay # azul; grosso | seg ax;ay;px;py # laranja; grosso | seg px;py;3;0 # ouro; grosso | ponto 0;0 # branco; grosso | ponto 3;0 # branco; grosso | ponto ax;ay # branco | ponto px;py # branco | fala A azul dá voltas completas, a dourada só balança: é o limpador de para-brisa.
? Barras de 2, 5, 6 e 7. Alguma dá volta completa?
- Menor + maior contra as outras. :: 2+7\le5+6
* Sim
! 5+6-(2+7) = 2
`;
