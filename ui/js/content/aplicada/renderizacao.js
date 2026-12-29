export default String.raw`
# Câmera, luz e renderização | avancado
> Como números viram uma imagem na tela.

## Projeção em perspectiva
O que está longe aparece menor: basta **dividir pela distância**. Um cubo vira pontos na tela.
$ x'=f\,\frac xz,\qquad y'=f\,\frac yz
%% alcance 9 | cam 1.0;0.35 | mover z;4.4;2.6;6;0.05;Distância do objeto | mover f;1.4;0.6;2.2;0.05;Distância focal | ponto -3;0;0 # ouro; nome câmera | poli -3+f;-1.4;-1;-3+f;1.4;-1;-3+f;1.4;1;-3+f;-1.4;1 # azul; luz 0.35 | caixa -3+z;0;0;0.02;1.6;1.6 # laranja; luz 0.7 | cada k;0;3 > seg -3;0;0;-3+z;(k%3==0 ? 0.8 : -0.8);(k<2 ? 0.8 : -0.8) # ouro | poli -3+f;-0.8*f/z;-0.8*f/z;-3+f;0.8*f/z;-0.8*f/z;-3+f;0.8*f/z;0.8*f/z;-3+f;-0.8*f/z;0.8*f/z # ouro | fala O objeto de 1,6 aparece na tela com {1.6*f/z|2}. O dobro da distância, metade do tamanho.
? Um poste de 6 m a 30 m, com focal de 50 mm. Que altura tem na imagem?
- Regra de três. :: 50\cdot\frac{6}{30}
* 10 mm
! 50*6/30 = 10

## Do triângulo ao pixel
A placa de vídeo acha quais pontos da tela caem dentro de cada triângulo e pinta. Faz isso bilhões de vezes por segundo.
$ \lambda_1+\lambda_2+\lambda_3=1,\quad\lambda_i\ge0
%= raster
? Um ponto tem coordenadas $0,5$; $0,7$; $-0,2$. Está dentro do triângulo?
- Uma é negativa. :: -0,2<0
* Não

## Iluminação
A face de frente para a luz brilha mais: é o cosseno do ângulo. O reflexo brilhante depende também do olho.
$ I=k_a+k_d(\vec n\cdot\vec l)+k_s(\vec r\cdot\vec v)^n
%= brilho
? A luz chega a 60° da normal. Que fração do brilho máximo a face recebe?
- Lambert. :: \cos60°
* 50%
! cosd(60) = 0.5

## Traçado de raios
Em vez de projetar triângulos, segue-se o caminho da luz ao contrário, do olho até a lâmpada, com reflexos e sombras. Filmes fazem assim há décadas, e jogos agora também.
$ \lVert\vec o+t\vec d-\vec c\rVert^2=r^2
% x -5;5 | y -2.6;2.6 | eq | eixos nao | mover a;4;-14;14;0.2;Direção do raio;° | circ 1;0.2;1.2 # azul; cheio | circ 4;2.1;0.25 # ouro; cheio; nome luz | seg -5;-2.2;5;-2.2 # claro; grosso | ponto -4.6;0 # branco; grosso; nome olho | var b;5.6*cosd(a)+0.2*sind(a) | var q;b^2-(5.6^2+0.04-1.44) | var s;q>0 ? b-sqrt(q) : 9.6/cosd(a) | var hx;-4.6+s*cosd(a) | var hy;s*sind(a) | seg -4.6;0;hx;hy # ouro; grosso | var nx;(hx-1)/1.2 | var ny;(hy-0.2)/1.2 | var g;2*(cosd(a)*nx+sind(a)*ny) | seta hx;hy;hx+1.8*(cosd(a)-g*nx);hy+1.8*(sind(a)-g*ny) # laranja; grosso; se q>0 | seta hx;hy;hx+0.9*nx;hy+0.9*ny # verde; se q>0 | seg hx;hy;4;2.1 # cinza; tracejado; se q>0 | fala {q>0 ? "Bateu: calcula a normal (verde), o reflexo (laranja) e se a luz enxerga o ponto." : "Passou direto: pinta a cor do fundo."}
? Uma imagem Full HD com 100 raios por ponto. Quantos raios?
- Multiplique. :: 1920\cdot1080\cdot100
* 207 milhões
! 1920*1080*100/1e6 = 207.36
`;
