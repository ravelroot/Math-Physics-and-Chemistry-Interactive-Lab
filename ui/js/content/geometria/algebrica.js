export default String.raw`
# Geometria algébrica | avancado
> Quando polinômios desenham formas.

## Variedades
O conjunto de zeros de um polinômio é uma **variedade**: retas, cônicas, cúbicas e formas em qualquer dimensão. Álgebra e desenho são dois lados da mesma moeda.
$ V(f)=\{(x,y):f(x,y)=0\}
% x -3;3 | y -2.2;2.2 | eq | eixos | mover a;-1;-2;2;0.05;Coeficiente a | mover b;0.4;-1.5;1.5;0.05;Coeficiente b | implicita y^2-x^3-a*x-b # azul; grosso | fala y² = x³ {a|+2}x {b|+2}. Discriminante {-16*(4*a^3+27*b^2)|1}: {4*a^3+27*b^2>0.01 ? "um pedaço só." : 4*a^3+27*b^2<-0.01 ? "dois pedaços." : "tem uma singularidade."}
? A curva $y^2=x^3$ tem uma ponta. Onde?
- Derivadas parciais nulas. :: 2y=0,\ 3x^2=0
* Na origem

## Teorema de Bézout
Uma curva de grau $m$ e outra de grau $n$ se cortam em **exatamente** $mn$ pontos, contando complexos, tangências e o infinito.
$ |C\cap D|=m\cdot n
% x -3;3 | y -2.2;2.2 | eq | eixos nao | mover k;0.3;-2.4;2.4;0.02;Mover a parábola | circ 0;0;1.5 # azul; grosso | curva x^2+k-1 # laranja; grosso | var p;(-1+sqrt(max(0,1-4*(k-1-2.25))))/2 | var q;(-1-sqrt(max(0,1-4*(k-1-2.25))))/2 | ponto sqrt(max(0,p-k+1));p # ouro; grosso; se 1-4*(k-3.25)>0&&p>k-1.001 | ponto -sqrt(max(0,p-k+1));p # ouro; grosso; se 1-4*(k-3.25)>0&&p>k-1.001 | ponto sqrt(max(0,q-k+1));q # ouro; grosso; se 1-4*(k-3.25)>0&&q>k-1.001 | ponto -sqrt(max(0,q-k+1));q # ouro; grosso; se 1-4*(k-3.25)>0&&q>k-1.001 | fala Grau 2 com grau 2: sempre 4 encontros. Aqui aparecem {(p>k-1.001 ? 2 : 0)+(q>k-1.001 ? 2 : 0)|0} reais. Os outros são complexos.
? Em quantos pontos se cortam uma cúbica e uma reta?
- Produto dos graus. :: 3\cdot1
* 3, contando complexos e multiplicidade
! 3*1 = 3

## Bases de Gröbner e aplicações
São o "escalonamento" dos polinômios: resolvem sistemas não lineares passo a passo. Robôs e criptografia usam.
$ \{x^2+y^2=1,\ xy=k\}\to\{y^4-y^2+k^2=0,\dots\}
% x -2.4;2.4 | y -1.7;1.7 | eq | eixos limpo | mover k;0.3;-0.7;0.7;0.01;Valor de xy | circ 0;0;1 # azul; grosso | implicita x*y-k # laranja; grosso | var d;1-4*k^2 | var u;sqrt(max(0,(1+sqrt(max(0,d)))/2)) | var v;sqrt(max(0,(1-sqrt(max(0,d)))/2)) | ponto u;k/u # ouro; grosso; se d>=0 | ponto -u;-k/u # ouro; grosso; se d>=0 | ponto sign(k)*v;abs(k)/max(0.001,v) # ouro; grosso; se d>=0&&abs(k)>0.01 | ponto -sign(k)*v;-abs(k)/max(0.001,v) # ouro; grosso; se d>=0&&abs(k)>0.01 | fala {d<0 ? "Sem solução real: abs(xy) passou de meio." : abs(d)<0.03 ? "As curvas se tangenciam." : "Quatro soluções. Eliminar x deixa uma equação só em y."}
? Resolva $x^2+y^2=1$, $xy=0$.
- Um dos dois é zero. :: (\pm1;0),\ (0;\pm1)
* Quatro soluções
! 2*2 = 4
`;
