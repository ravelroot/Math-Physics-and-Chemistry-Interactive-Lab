export default String.raw`
# Matrizes, determinantes e sistemas lineares | intermediario
> Uma tabela de números que sabe girar, esticar e resolver sistemas inteiros de uma vez.

## Operações com matrizes
Somam-se posição com posição. A multiplicação é diferente: **linha vezes coluna**. Cada elemento do resultado cruza uma linha da primeira com uma coluna da segunda.
A ordem importa: em geral $AB\ne BA$.
$ c_{ij}=\sum_k a_{ik}\,b_{kj}
%= matriz | 1,2;3,4 | 5,6;7,8
? Calcule $\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix}$.
- Primeira linha. :: 2\cdot4+1\cdot5=13
- Segunda linha. :: 0\cdot4+3\cdot5=15
* $\begin{pmatrix}13\\15\end{pmatrix}$
! 2*4+1*5 = 13

## Determinante
O determinante de uma matriz 2 por 2 é a **área** do paralelogramo formado pelas colunas. Se der zero, as colunas estão na mesma direção e tudo foi achatado numa linha.
$ \det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc
% x -4;8 | y -1;5 | eq | mover a;3;-3;5;0.1;a | mover c;1;-1;4;0.1;c | mover b;1;-3;5;0.1;b | mover d;3;-1;4;0.1;d | poli 0;0;a;c;a+b;c+d;b;d # azul; cheio | seta 0;0;a;c # laranja; grosso; nome (a; c) | seta 0;0;b;d # ouro; grosso; nome (b; d) | fala Área com sinal: {a|1} × {d|1} − {b|1} × {c|1} = {a*d-b*c|2}. {abs(a*d-b*c)<0.15 ? "Achatou: a matriz não tem inversa." : a*d-b*c<0 ? "O sinal negativo indica que a ordem dos vetores inverteu." : ""}
? Calcule $\begin{vmatrix}4&2\\3&5\end{vmatrix}$.
- Multiplique em cruz e subtraia. :: 4\cdot5-2\cdot3=14
* 14
! 4*5-2*3 = 14

## Matriz inversa
A inversa desfaz a transformação. Ela só existe se o determinante for diferente de zero.
$ A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
$ A\,A^{-1}=I
% x -5;5 | y -3;3 | eq | tempo s;0;2;7 | var k;s<1 ? s : 2-s | var a;1+k | var b;0.5*k | var c;0.3*k | var d;1+0.2*k | malha 1;0;0;1 # escuro | malha a;b;c;d # azul | seta 0;0;a;c # laranja; grosso | seta 0;0;b;d # ouro; grosso | fala {s<1 ? "A matriz A deforma a malha." : "A inversa traz tudo de volta para o lugar."}
? Ache a inversa de $\begin{pmatrix}2&1\\5&3\end{pmatrix}$.
- Determinante. :: 6-5=1
- Troque a diagonal e mude o sinal das outras. :: \begin{pmatrix}3&-1\\-5&2\end{pmatrix}
* $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$
! 2*3+1*(-5) = 1

## Escalonamento de Gauss
Somar a uma equação um múltiplo de outra não muda a solução. Faça isso até o sistema virar uma escada, e resolva de baixo para cima.
$ \left[\begin{array}{ccc|c}1&1&1&6\\0&1&2&8\\0&0&1&3\end{array}\right]
% x 0;10 | y 0;6 | eixos nao | atos p;2.6;O sistema tem três equações.;Linha 2 menos linha 1: some o x.;Linha 3 menos 2 vezes a linha 1: some o x.;Linha 3 mais linha 2: some o y.;Agora é só subir: z = 3, y = 2, x = 1. | texto 5;5;x + y + z = 6 # azul; grosso | texto 5;3.9;{p<1 ? "x + 2y + 3z = 14" : "y + 2z = 8"} # laranja; grosso | texto 5;2.8;{p<2 ? "2x + y + z = 7" : p<3 ? "−y − z = −5" : "z = 3"} # rosa; grosso | texto 5;1.2;x = 1, y = 2, z = 3 # ouro; grosso; se p>=4
? Resolva $x+y+z=6$, $x+2y+3z=14$, $2x+y+z=7$.
- Terceira menos primeira dá direto o $x$. :: x=7-6=1
- As outras ficam com duas letras. :: y+z=5,\quad 2y+3z=13
- Resolva. :: z=3,\ y=2
* $x=1,\ y=2,\ z=3$
! 1+2*2+3*3 = 14
`;
