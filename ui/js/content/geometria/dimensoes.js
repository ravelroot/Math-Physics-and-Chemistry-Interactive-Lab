export default String.raw`
# Quarta dimensão, geometria algébrica e discreta | avancado
> Além do que dá para ver: politopos, curvas dadas por equações e empacotamentos.

## Hipercubo e politopos
Arraste um ponto e sai um segmento. Arraste o segmento e sai um quadrado, depois um cubo. Arraste o cubo na quarta direção e sai o **tesserato**, com 16 vértices. O que vemos é a sombra dele em três dimensões.
$ V_n=2^n,\qquad A_n=n\,2^{n-1}
%% alcance 6.4 | cam 0.5;0.3 | tempo t;0;6.2832;9 | cada i;0;15 > cada j;0;3 > seg (((i%2)*2-1)*cos(t)-(floor(i/8)*2-1)*sin(t))*2.4/(3-((i%2)*2-1)*sin(t)-(floor(i/8)*2-1)*cos(t));(floor(i/2)%2*2-1)*2.4/(3-((i%2)*2-1)*sin(t)-(floor(i/8)*2-1)*cos(t));(floor(i/4)%2*2-1)*2.4/(3-((i%2)*2-1)*sin(t)-(floor(i/8)*2-1)*cos(t));((((i+2^j)%2)*2-1)*cos(t)-(floor((i+2^j)/8)*2-1)*sin(t))*2.4/(3-(((i+2^j)%2)*2-1)*sin(t)-(floor((i+2^j)/8)*2-1)*cos(t));(floor((i+2^j)/2)%2*2-1)*2.4/(3-(((i+2^j)%2)*2-1)*sin(t)-(floor((i+2^j)/8)*2-1)*cos(t));(floor((i+2^j)/4)%2*2-1)*2.4/(3-(((i+2^j)%2)*2-1)*sin(t)-(floor((i+2^j)/8)*2-1)*cos(t)) # azul; se floor(i/2^j)%2==0 | fala O tesserato gira num plano que inclui a quarta dimensão. O cubo de dentro sai e vira o de fora, sem que nada se quebre.
? Quantas arestas tem o hipercubo de dimensão 4?
- Use a fórmula. :: 4\cdot2^3
* 32
! 4*2^3 = 32

## Curvas algébricas e curvas elípticas
A geometria algébrica estuda as formas dadas por polinômios. Nas curvas elípticas dá para **somar pontos** com régua: ligue dois, ache o terceiro cruzamento e espelhe.
~ Essa soma protege mensagens, cartões e criptomoedas.
$ y^2=x^3+ax+b
% x -4;4 | y -4;4 | mover a;-2;-3;1;0.1;Coeficiente a | mover b;2;0.5;4;0.1;Coeficiente b | implicita y^2-x^3-a*x-b # azul | var x1;-1 | var y1;sqrt(max(0.01,-1-a+b)) | var x2;0.6 | var y2;sqrt(max(0.01,0.216+0.6*a+b)) | var m;(y2-y1)/(x2-x1) | var x3;m^2-x1-x2 | var y3;y1+m*(x3-x1) | curva y1+m*(x-x1) # cinza; tracejado | ponto x1;y1 # laranja; grosso; nome P | ponto x2;y2 # laranja; grosso; nome Q | ponto x3;y3 # rosa | seg x3;y3;x3;-y3 # cinza; tracejado | ponto x3;-y3 # ouro; grosso; nome P + Q | fala P + Q = ({x3|2}; {-y3|2}). O resultado cai de novo na curva.
? Na curva $y^2=x^3-x+1$, o ponto $(1;\,1)$ pertence a ela?
- Substitua. :: 1=1-1+1
* Sim
! 1^3-1+1 = 1

## Geometria discreta: empacotamentos e Voronoi
Qual o jeito mais apertado de empilhar laranjas? O do feirante: 74% do espaço. A prova levou quase 400 anos.
O diagrama de **Voronoi** divide o plano por vizinhança: cada região pertence ao ponto mais próximo.
$ \eta=\frac{\pi}{3\sqrt2}\approx0,7405
% x -4;4 | y -2.2;2.2 | eq | eixos nao | puxe a;1;b;0.6 | tempo t;0;6.2832;8 | var cx;-2+0.6*cos(t) | var cy;0.9*sin(t) | mapa min(hypot(x-a,y-b),hypot(x-cx,y-cy)+0,hypot(x-2.6,y+1.1),hypot(x+0.4,y+1.3),hypot(x+3,y-1.5),hypot(x-0.2,y-1.7));0;2.2 | ponto a;b # branco; grosso | ponto cx;cy # branco; grosso | ponto 2.6;-1.1 # branco | ponto -0.4;-1.3 # branco | ponto -3;1.5 # branco | ponto 0.2;1.7 # branco | fala A cor mostra a distância até o ponto mais próximo. As divisas entre as regiões ficam a meio caminho de dois pontos.
? Que fração do plano cobrem círculos iguais no arranjo hexagonal?
- Compare círculo e hexágono. :: \frac{\pi}{2\sqrt3}
* 90,7%
! pi/(2*sqrt(3)) = 0.9069

## Geometria sintética, computacional e fecho convexo
Um conjunto é **convexo** se o segmento entre dois pontos quaisquer fica dentro dele. O fecho convexo é o elástico esticado em volta dos pontos. Ele acelera colisões em jogos e rotas de robôs.
$ \lambda A+(1-\lambda)B\in S,\quad0\le\lambda\le1
% x -4;4 | y -2.2;2.2 | eq | eixos nao | atos p;2.2;Alguns pontos espalhados.;Comece pelo mais baixo.;Vire sempre para a esquerda, como quem estica um elástico.;Continue até voltar ao começo.;Fechou: só os pontos de fora importam. | cada k;0;8 > ponto 2.6*cos(-1.57+k*0.698)*(1-0.12*(k%2));1.75*sin(-1.57+k*0.698)*(1-0.06*(k%2)) # azul | cada k;0;11 > ponto 1.5*sin(k*2.4)*sqrt(k/11);0.95*cos(k*2.4)*sqrt(k/11) # azul | ponto 0;-1.75 # laranja; grosso; se p>=1 | cada j;0;floor(clamp(p-1,0,3)*3)-1 > seg 2.6*cos(-1.57+j*0.698)*(1-0.12*(j%2));1.75*sin(-1.57+j*0.698)*(1-0.06*(j%2));2.6*cos(-1.57+((j+1)%9)*0.698)*(1-0.12*(((j+1)%9)%2));1.75*sin(-1.57+((j+1)%9)*0.698)*(1-0.06*(((j+1)%9)%2)) # ouro; grosso
? A união de dois conjuntos convexos é sempre convexa?
- Pense em dois discos separados. :: \text{o segmento entre eles sai do conjunto}
* Não
`;
