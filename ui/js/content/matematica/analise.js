export default String.raw`
# Análise real e complexa | avancado
> O cálculo com todos os porquês. E o que muda quando x pode ser um número complexo.

## Definição rigorosa de limite
Para cada tolerância $\varepsilon$ na saída, existe uma tolerância $\delta$ na entrada que a garante. É um desafio que a função precisa vencer sempre.
$ \forall\varepsilon>0\ \exists\delta>0:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon
% x 0;4 | y 0;6 | mover s;1;0.1;1.8;0.02;Tolerância na saída ε | var d;s/2.4 | ret 2;3;4;2*s # laranja; cheio; luz 0.25 | ret 2;3;2*d;6 # azul; cheio; luz 0.3 | curva 2*x-1 # branco | ponto 2;3 # ouro; grosso | horiz 3+s # laranja; tracejado | horiz 3-s # laranja; tracejado | vert 2-d # azul; tracejado | vert 2+d # azul; tracejado | fala Para ficar a menos de {s|2} de 3, basta x ficar a menos de {d|3} de 2. Sempre dá para achar uma faixa azul.
? Para $f(x)=2x-1$ e $a=2$, que $\delta$ serve para $\varepsilon=0,1$?
- $|f(x)-3|=2|x-2|$. :: 2\delta\le0,1
* $\delta=0,05$
! 2*0.05 = 0.1

## Continuidade e teorema do valor intermediário
Uma função contínua não pula. Se é negativa num ponto e positiva em outro, passa por zero no meio do caminho. O método da bisseção usa isso para caçar raízes.
$ f(a)\cdot f(b)<0\Rightarrow\exists c\in(a;b):f(c)=0
% x -0.5;4.5 | y -4;6 | mover n;1;0;8;1;Cortes ao meio | var c;root(z,0.5,4,z^3/6-z-0.5) | var w;3.5/2^n | var a;0.5+floor((c-0.5)/w)*w | curva x^3/6-x-0.5 # azul | ret a+w/2;1;w;10 # ouro; cheio; luz 0.3 | ponto a;a^3/6-a-0.5 # rosa | ponto a+w;(a+w)^3/6-(a+w)-0.5 # verde | fala Depois de {n|0} cortes, a raiz está entre {a|4} e {a+w|4}. A faixa tem {w|4} de largura.
? Mostre que $x^3+x-1$ tem raiz entre 0 e 1.
- Calcule nas pontas. :: f(0)=-1,\quad f(1)=1
- A função é contínua e troca de sinal. :: f(c)=0
* Existe raiz entre 0 e 1

## Funções complexas e transformações conformes
Uma função complexa leva pontos do plano para pontos do plano. Se for derivável, preserva ângulos em miniatura: quadradinhos viram quadradinhos tortos, mas com cantos retos.
$ w=f(z),\qquad \frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\ \frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}
% x -5;5 | y -2.8;2.8 | eq | tempo s;0;2;7 | var k;s<1 ? s : 2-s | cada j;-5;5 > param u*(1-k)+k*(u^2-(j*0.3)^2);j*0.3*(1-k)+k*2*u*j*0.3;-1.6;1.6 # azul; fino | cada j;-5;5 > param j*0.3*(1-k)+k*((j*0.3)^2-u^2);u*(1-k)+k*2*j*0.3*u;-1.6;1.6 # laranja; fino | fala A malha quadrada vira parábolas ao elevar cada ponto ao quadrado. Os cruzamentos continuam em ângulo reto, menos na origem.
? A função $f(z)=z^2$ satisfaz Cauchy-Riemann?
- Separe as partes. :: u=x^2-y^2,\quad v=2xy
- Compare as derivadas. :: u_x=2x=v_y,\quad u_y=-2y=-v_x
* Sim

## Integral de contorno e resíduos
A integral em volta de um caminho fechado só depende dos pontos ruins, os **polos**, que ficaram dentro. Isso resolve integrais reais impossíveis por outros meios.
$ \oint_C f(z)\,dz=2\pi i\sum\operatorname{Res}(f)
% x -4;4 | y -2.2;2.2 | eq | eixos Real;Imaginário | mover r;1.2;0.3;2.1;0.02;Raio do contorno | tempo t;0;6.2832;6 | circ 0;0;r # azul | seta r*cos(t);r*sin(t);r*cos(t)-0.5*sin(t);r*sin(t)+0.5*cos(t) # ouro; grosso | ponto 0;1 # rosa; grosso; nome i | ponto 0;-1 # rosa; grosso; nome −i | ponto 0.6;0 # laranja; grosso; nome 0,6 | fala O contorno tem raio {r|2}. {r<0.6 ? "Nenhum polo dentro: a integral é zero." : r<1 ? "Um polo dentro contribui." : "Os três polos estão dentro e todos contribuem."}
? Calcule $\oint\frac{dz}{z}$ em volta da origem.
- O resíduo em $z=0$ é 1. :: 2\pi i\cdot1
* $2\pi i$
`;
