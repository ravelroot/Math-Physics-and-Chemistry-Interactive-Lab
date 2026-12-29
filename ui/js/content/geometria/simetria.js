export default String.raw`
# Grupos de simetria | avancado
> Azulejos, cristais e a matemática dos padrões.

## Simetrias de uma figura
Quais movimentos deixam a figura igual? Um quadrado tem 8: quatro giros e quatro espelhos. Juntos formam um **grupo**.
$ |D_n|=2n
% x -2.4;2.4 | y -2;2 | eq | eixos nao | mover n;4;3;8;1;Lados | mover k;1;0;7;1;Giros | regular 0;0;1.5;n;pi/2 # cinza; tracejado | tempo t;0;1;2.6;vez | regular 0;0;1.5;n;pi/2+tau*min(k,n-1)/n*t # azul; grosso | cada j;0;7 > seg 1.9*cos(pi/2+j*pi/n);1.9*sin(pi/2+j*pi/n);-1.9*cos(pi/2+j*pi/n);-1.9*sin(pi/2+j*pi/n) # escuro; tracejado; se j<n | cada j;0;7 > texto 1.2*cos(pi/2+tau*min(k,n-1)/n*t+tau*j/n);1.2*sin(pi/2+tau*min(k,n-1)/n*t+tau*j/n);{j+1|0} # ouro; grosso; se j<n | fala Girar {360*min(k,n-1)/n|0}° leva a figura nela mesma. São {n|0} giros e {n|0} espelhos: {2*n|0} simetrias.
? Quantas simetrias tem um hexágono regular?
- $2n$. :: 2\cdot6
* 12
! 2*6 = 12

## Frisos
Padrões que se repetem numa faixa. Só existem **7 tipos**, não importa a criatividade do artista.
$ \text{translação}+\text{giro, espelho ou deslizamento}
% x -6;6 | y -1.6;1.6 | eq | eixos nao | mover f;1;1;7;1;Tipo de friso | tempo t;0;2;3 | cada k;-4;3 > poli k*2+t;0.15;k*2+t+0.9;0.15;k*2+t;0.9 # azul; cheio | cada k;-4;3 > poli k*2+t+1;-0.15;k*2+t+1.9;-0.15;k*2+t+1;-0.9 # laranja; cheio; se f==2 | cada k;-4;3 > poli k*2+t;-0.15;k*2+t+0.9;-0.15;k*2+t;-0.9 # laranja; cheio; se f==3||f==7 | cada k;-4;3 > poli k*2+t;0.15;k*2+t-0.9;0.15;k*2+t;0.9 # ouro; cheio; se f==4||f==6||f==7 | cada k;-4;3 > poli k*2+t;-0.15;k*2+t-0.9;-0.15;k*2+t;-0.9 # verde; cheio; se f==5||f==7 | cada k;-4;3 > poli k*2+t+1;-0.15;k*2+t+1.9;-0.15;k*2+t+1;-0.9 # laranja; cheio; se f==6 | cada k;-4;3 > poli k*2+t+1;-0.15;k*2+t+0.1;-0.15;k*2+t+1;-0.9 # verde; cheio; se f==6 | fala {f==1 ? "Só translação." : f==2 ? "Translação com deslizamento e reflexão." : f==3 ? "Espelho horizontal." : f==4 ? "Espelho vertical." : f==5 ? "Meia volta." : f==6 ? "Espelho vertical e deslizamento." : "Todas as simetrias."}
? As pegadas de alguém andando formam um friso de que tipo?
- Esquerda e direita alternadas. :: \text{deslizar e refletir}
* Reflexão com deslizamento

## Papéis de parede e cristais
No plano há **17** padrões possíveis, e os artistas de Alhambra usaram quase todos. No espaço são 230, e todo cristal é um deles.
$ \text{rotações possíveis: }2,3,4,6
%= mosaico
? Por que não há cristal com simetria de ordem 5?
- Pentágonos não preenchem o plano. :: \frac{360}{108}\notin\mathbb Z
* Porque o padrão não se repetiria sem buracos
! 360/108 = 3.333
`;
