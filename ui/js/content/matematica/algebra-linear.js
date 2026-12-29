export default String.raw`
# Álgebra linear | avancado
> O estudo dos espaços e das transformações que preservam linhas retas. É a língua da computação gráfica e da inteligência artificial.

## Espaço vetorial, base e dimensão
Uma **base** é um conjunto mínimo de vetores com que se alcança qualquer ponto por combinação. O número de vetores da base é a **dimensão**.
Se dois vetores estão na mesma direção, um deles não acrescenta nada: são dependentes.
$ \vec w=\alpha\vec u+\beta\vec v
% x -6;6 | y -3.4;3.4 | eq | mover a;1.5;-2;2;0.1;Quanto de u | mover b;1;-2;2;0.1;Quanto de v | malha 2;-0.6;0.5;1.4 # escuro | seta 0;0;2*a;0.5*a # azul; grosso; nome {a|1} u | seta 2*a;0.5*a;2*a-0.6*b;0.5*a+1.4*b # laranja; grosso; nome {b|1} v | seta 0;0;2*a-0.6*b;0.5*a+1.4*b # ouro; grosso | fala Com {a|1} de u e {b|1} de v chega-se a ({2*a-0.6*b|2}; {0.5*a+1.4*b|2}). Variando os dois números, alcança-se o plano inteiro.
? Escreva $(7,\,4)$ como combinação de $(1,\,1)$ e $(2,\,1)$.
- Monte o sistema. :: a+2b=7,\quad a+b=4
- Resolva. :: b=3,\ a=1
* $1\cdot(1,1)+3\cdot(2,1)$
! 1+2*3 = 7

## Transformações lineares
Uma transformação linear leva a malha para outra malha: as linhas continuam retas, paralelas e igualmente espaçadas. As **colunas da matriz** mostram para onde vão os vetores da base.
$ T(\vec x)=A\vec x,\quad T(\alpha\vec u+\beta\vec v)=\alpha T(\vec u)+\beta T(\vec v)
% x -6;6 | y -3.4;3.4 | eq | escolha k;1;Transformação;1=Rotação,2=Cisalhamento,3=Escala,4=Reflexão,5=Projeção | tempo s;0;1;4;vez | var A;k==1 ? cos(s*pi/3) : k==2 ? 1 : k==3 ? 1+0.8*s : k==4 ? 1-2*s : 1 | var B;k==1 ? -sin(s*pi/3) : k==2 ? 1.2*s : 0 | var C;k==1 ? sin(s*pi/3) : 0 | var D;k==1 ? cos(s*pi/3) : k==3 ? 1-0.5*s : k==5 ? 1-s : 1 | malha 1;0;0;1 # escuro | malha A;B;C;D # azul | poli 0;0;2*A;2*C;2*A+B;2*C+D;A+B;C+D;A+2*B;C+2*D;2*B;2*D # ouro; cheio | seta 0;0;A;C # laranja; grosso | seta 0;0;B;D # rosa; grosso | fala Matriz: primeira coluna ({A|2}; {C|2}), segunda coluna ({B|2}; {D|2}). O determinante é {A*D-B*C|2}, o fator de área.
? Que matriz gira o plano 90° no sentido anti-horário?
- Veja para onde vão $(1,0)$ e $(0,1)$. :: (1,0)\to(0,1),\quad(0,1)\to(-1,0)
- Ponha nas colunas. :: \begin{pmatrix}0&-1\\1&0\end{pmatrix}
* $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$

## Produto interno, norma e projeção
O produto interno mede o quanto dois vetores concordam. Zero significa ângulo reto. A projeção é a sombra de um sobre o outro.
$ \vec u\cdot\vec v=u_1v_1+u_2v_2=|\vec u||\vec v|\cos\theta
$ \operatorname{proj}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{\vec v\cdot\vec v}\,\vec v
% x -5;7 | y -2.4;4 | eq | mover t;50;0;180;1;Ângulo entre eles;° | seta 0;0;5;0 # laranja; grosso; nome v | seta 0;0;3.4*cosd(t);3.4*sind(t) # azul; grosso; nome u | seg 3.4*cosd(t);3.4*sind(t);3.4*cosd(t);0 # cinza; tracejado | seta 0;-0.25;3.4*cosd(t);-0.25 # ouro; grosso | texto 1.7*cosd(t);-0.8;sombra {3.4*cosd(t)|2} # ouro | fala u · v = {5*3.4*cosd(t)|2}. {abs(t-90)<1 ? "Perpendiculares: produto zero." : t<90 ? "Positivo: apontam para o mesmo lado." : "Negativo: apontam para lados opostos."}
? Os vetores $(3,\,-2)$ e $(4,\,6)$ são perpendiculares?
- Calcule o produto interno. :: 12-12=0
* Sim
! 3*4+(-2)*6 = 0

## Autovalores e autovetores
Quase todo vetor muda de direção ao ser transformado. Os **autovetores** não: só esticam. O quanto esticam é o autovalor.
~ O Google nasceu de um autovetor: a importância de cada página é a componente do autovetor principal da matriz de links.
$ A\vec v=\lambda\vec v
$ \det(A-\lambda I)=0
% x -6;6 | y -3.4;3.4 | eq | mover t;20;0;180;1;Direção de v;° | malha 2;1;1;2 # escuro | seg -6;-6;6;6 # cinza; tracejado | seg -6;6;6;-6 # cinza; tracejado | seta 0;0;cosd(t);sind(t) # azul; grosso; nome v | seta 0;0;2*cosd(t)+sind(t);cosd(t)+2*sind(t) # laranja; grosso; nome Av | fala {abs(t-45)<1.5 ? "Autovetor: Av está na mesma direção de v e é 3 vezes maior." : abs(t-135)<1.5 ? "Autovetor: Av é igual a v, autovalor 1." : "Av aponta para outra direção. Gire v até os dois se alinharem, em 45° ou 135°."}
? Ache os autovalores de $\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
- Equação característica. :: (2-\lambda)^2-1=0
- Resolva. :: 2-\lambda=\pm1
* 1 e 3
! (2-3)^2-1 = 0

## Diagonalização e decomposição SVD
Na base dos autovetores, a matriz vira só escala, e potências ficam fáceis: $A^n=PD^nP^{-1}$. A **SVD** vai além: toda matriz é uma rotação, uma escala e outra rotação.
Cortar as menores escalas comprime imagens e limpa dados.
$ A=PDP^{-1},\qquad A=U\Sigma V^T
% x -5;5 | y -2.8;2.8 | eq | atos p;2.6;O círculo antes da transformação.;Primeira rotação, V transposta.;Escala, Sigma: vira uma elipse.;Segunda rotação, U: o resultado final. | var r1;pi/4*clamp(p,0,1) | var e;clamp(p-1,0,1) | var r2;pi/4*clamp(p-2,0,1) | circ 0;0;1 # escuro | elipse 0;0;1+1.4*e;1-0.45*e;r2 # azul; cheio | seta 0;0;(1+1.4*e)*cos(r2);(1+1.4*e)*sin(r2) # laranja; grosso; nome {1+1.4*e|2} | seta 0;0;-(1-0.45*e)*sin(r2);(1-0.45*e)*cos(r2) # ouro; grosso; nome {1-0.45*e|2} | seg 0;0;0.8*cos(pi/4-r1);0.8*sin(pi/4-r1) # cinza; tracejado; se p<2
? Calcule $A^{10}$ aplicada ao autovetor de autovalor 3.
- Cada aplicação multiplica por 3. :: A^{10}\vec v=3^{10}\vec v
* $59.049\,\vec v$
! 3^10 = 59049
`;
