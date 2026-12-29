export default String.raw`
# CAD, impressão 3D e digitalização | intermediario
> Do desenho na tela ao objeto na mão.

## Fatiar um modelo
A impressora entende camadas. O programa corta o modelo em fatias finas e gera o caminho do bico. Camada fina fica bonita e demora.
$ n=\frac{H}{h},\qquad t\approx n\cdot t_{\text{camada}}
%% alcance 6.4 | cam 0.6;0.35 | mover h;0.25;0.08;0.6;0.01;Altura da camada | tempo t;0;1;6 | cada k;0;40 > prisma 28;1.4*sqrt(max(0.01,1-((k+0.5)*h/2.8-0.35)^2/0.45));h*0.92;1.4*sqrt(max(0.01,1-((k+0.5)*h/2.8-0.35)^2/0.45));k*h-1.4 # azul; se (k+0.5)*h<=2.8*t+0.001&&(k+1)*h<=2.81 | chao 2;-1.55 | fala {floor(2.8/h)|0} camadas. {h>0.4 ? "Degraus grossos, rápido." : h<0.15 ? "Lisa, mas demora." : "Meio termo."}
? Uma peça de 60 mm com camada de 0,2 mm, 40 s cada. Quanto tempo?
- 300 camadas. :: 300\cdot40=12.000\ \text s
* 3 h 20 min
! 60/0.2*40/3600 = 3.333

## Preenchimento e material
Por dentro não é maciço: uma grade segura as paredes. O **favo** é o que mais resiste por grama.
$ m=\rho\,[V_{\text{casca}}+p\,V_{\text{dentro}}]
% x -4;4 | y -2.4;2.4 | eq | eixos nao | mover p;20;5;80;1;Preenchimento;% | var s;0.95/sqrt(p/14) | ret 0;0;6.6;4 # azul; grosso | cada i;-24;24 > seg max(-3.2,i*s-1.9);max(-1.9,-3.2-i*s);min(3.2,i*s+1.9);min(1.9,3.2-i*s) # laranja; se i*s-1.9<3.2&&i*s+1.9>-3.2 | cada i;-24;24 > seg max(-3.2,i*s-1.9);min(1.9,3.2+i*s);min(3.2,i*s+1.9);max(-1.9,i*s-3.2) # laranja; se i*s-1.9<3.2&&i*s+1.9>-3.2 | fala {p|0}% cheia: gasta perto de {15+0.85*p|0}% do plástico da peça maciça. {p<15 ? "Bom para enfeite." : p<40 ? "Bom para uso comum." : "Para peças que levam carga."}
? Peça de 50 cm³ por dentro com 20%, casca de 12 cm³, PLA 1,24 g/cm³. Qual a massa?
- Some os volumes. :: 1,24\cdot(12+10)
* 27,3 g
! 1.24*(12+0.2*50) = 27.28

## Tolerâncias e encaixes
Nada sai com a medida exata. O desenho diz o erro permitido. Eixo 0,1 mm menor gira solto, maior entra à força.
$ \text{folga}=D_{\text{furo}}-d_{\text{eixo}}
% x -4;4 | y -2.2;2.2 | eq | eixos nao | mover f;0.2;-0.2;0.6;0.01;Folga;mm | tempo t;0;6.2832;3 | circ -1.6;0;1.5 # azul; grosso | circ -1.6+max(0,f)*0.35*cos(t);max(0,f)*0.35*sin(t);1.5-f*0.35 # cheio; cor f<0 ? "rosa" : "laranja" | texto 2;0.5;{f<-0.02 ? "aperto" : f<0.05 ? "justo" : f<0.3 ? "deslizante" : "solto"} # branco; grosso | fala {f<-0.02 ? "O eixo é maior: entra na prensa ou com calor." : f<0.05 ? "Encaixe à mão, com cuidado." : f<0.3 ? "Gira livre. Bom para impressão 3D: 0,2 mm." : "Balança."} A folga está ampliada na figura.
? Furo de 20,00 a 20,02 e eixo de 19,97 a 19,99. Qual a folga máxima?
- Maior furo, menor eixo. :: 20,02-19,97
* 0,05 mm
! 20.02-19.97 = 0.05

## Digitalização 3D
Câmeras e lasers medem a distância de milhões de pontos por triangulação e refazem a peça na tela. É a **engenharia reversa**.
$ z=\frac{b\,f}{d}
% x -4.6;4.6 | y -0.6;5 | eq | eixos nao | mover z;3;1.4;4.4;0.05;Distância | mover b;2;0.8;3;0.05;Separação das câmeras | ret -b/2;0;0.5;0.35 # azul; cheio | ret b/2;0;0.5;0.35 # azul; cheio | seg -b/2;0;0;z # ouro | seg b/2;0;0;z # ouro | ponto 0;z # laranja; grosso; nome ponto da peça | seg -b/2-0.5;0.6;-b/2+0.5;0.6 # claro | seg b/2-0.5;0.6;b/2+0.5;0.6 # claro | ponto -b/2+b/2*0.6/z;0.6 # rosa | ponto b/2-b/2*0.6/z;0.6 # rosa | fala Diferença entre as duas imagens: {b*0.6/z|3}. Quanto mais longe, menor a diferença e maior o erro.
? Câmeras a 10 cm, focal 800 pixels, diferença de 40 pixels. Qual a distância?
- Aplique. :: \frac{0,1\cdot800}{40}
* 2 m
! 0.1*800/40 = 2
`;
