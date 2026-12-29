export default String.raw`
# Transformações 3D | intermediario
> Mover, girar e esticar qualquer objeto com uma matriz.

## Matrizes de transformação
Cada ponto do modelo passa pela mesma matriz. Girar, escalar e espelhar são matrizes 3×3.
$ R_z(\theta)=\begin{pmatrix}\cos\theta&-\operatorname{sen}\theta&0\\\operatorname{sen}\theta&\cos\theta&0\\0&0&1\end{pmatrix}
%% alcance 7.4 | cam 0.7;0.45 | mover a;30;0;360;1;Giro;° | mover s;1;0.4;1.6;0.05;Escala | eixos 2.4 | poli s*(cosd(a)-sind(a));s*(sind(a)+cosd(a));0;s*(-cosd(a)-sind(a));s*(-sind(a)+cosd(a));0;s*(-cosd(a)+sind(a));s*(-sind(a)-cosd(a));0;s*(cosd(a)+sind(a));s*(sind(a)-cosd(a));0 # azul | poli s*(cosd(a)-sind(a));s*(sind(a)+cosd(a));0;s*(-cosd(a)-sind(a));s*(-sind(a)+cosd(a));0;0;0;1.8*s # laranja | poli s*(-cosd(a)-sind(a));s*(-sind(a)+cosd(a));0;s*(-cosd(a)+sind(a));s*(-sind(a)-cosd(a));0;0;0;1.8*s # ouro | poli s*(-cosd(a)+sind(a));s*(-sind(a)-cosd(a));0;s*(cosd(a)+sind(a));s*(sind(a)-cosd(a));0;0;0;1.8*s # laranja | poli s*(cosd(a)+sind(a));s*(sind(a)-cosd(a));0;s*(cosd(a)-sind(a));s*(sind(a)+cosd(a));0;0;0;1.8*s # ouro | fala Giro de {a|0}° em torno de z e escala {s|2}. O volume muda por {s^3|3}, o determinante.
? Onde vai o ponto $(1;0;5)$ num giro de 90° em torno de z?
- Aplique a matriz. :: (0;1;5)
* $(0;1;5)$
! sind(90) = 1

## Coordenadas homogêneas
Mover não cabe numa matriz 3×3. Com um quarto número, o $w=1$, tudo vira uma matriz só, e a placa de vídeo multiplica bilhões delas por segundo.
$ \begin{pmatrix}1&0&0&t_x\\0&1&0&t_y\\0&0&1&t_z\\0&0&0&1\end{pmatrix}\begin{pmatrix}x\\y\\z\\1\end{pmatrix}
%% alcance 9 | cam 0.7;0.45 | mover x;2;-2.5;2.5;0.1;Mover em x | mover y;1;-2.5;2.5;0.1;Mover em y | mover z;0.6;0;2;0.1;Mover em z | chao 3 | caixa 0;0;0.5;1;1;1 # escuro | caixa x;y;z+0.5;1;1;1 # azul | seta 0;0;0.5;x;y;z+0.5 # ouro; grosso | fala A última coluna da matriz é ({x|1}; {y|1}; {z|1}). O cubo não gira nem estica.
? Aplique a translação $(3;-1;2)$ ao ponto $(4;4;0)$.
- Some. :: (4+3;4-1;0+2)
* $(7;3;2)$
! 4+3 = 7

## Ordem e composição
Girar e depois mover **não é** mover e depois girar. Cadeias de matrizes dão vida a braços de robô e esqueletos de personagens.
$ M=T\cdot R\cdot S\quad(\text{lê-se da direita para a esquerda})
% x -3.4;3.4 | y -1;3.4 | eq | eixos | mover a;45;0;180;1;Giro;° | seg 0;0;2;0 # escuro | poli 2-0.0;0;2.9;0;2.9;0.6;2;0.6 # escuro | poli 2;0;2+0.9*cosd(a);0.9*sind(a);2+0.9*cosd(a)-0.6*sind(a);0.9*sind(a)+0.6*cosd(a);2-0.6*sind(a);0.6*cosd(a) # azul; cheio; nome gira, depois move | poli 2*cosd(a);2*sind(a);2.9*cosd(a);2.9*sind(a);2.9*cosd(a)-0.6*sind(a);2.9*sind(a)+0.6*cosd(a);2*cosd(a)-0.6*sind(a);2*sind(a)+0.6*cosd(a) # laranja; cheio; nome move, depois gira | arco 0;0;2;0;a*pi/180 # cinza; tracejado | fala As mesmas duas matrizes em ordens diferentes dão lugares diferentes.
? Gire $(1;0)$ em 90° e depois mova $(2;0)$. Onde chega?
- Gira: $(0;1)$. Move. :: (2;1)
* $(2;1)$
! 0+2 = 2
`;
