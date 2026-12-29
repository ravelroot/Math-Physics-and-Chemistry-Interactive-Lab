export default String.raw`
# Medida, Hilbert e análise funcional | avancado
> Vetores com infinitas coordenadas.

## Integral de Lebesgue
Riemann corta em pé, por fatias de $x$. Lebesgue corta deitado, por alturas, e pergunta **quanto** da reta tem aquela altura. Funciona com funções muito mais estranhas.
$ \int f\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt
% x 0;6.4 | y 0;2.6 | eixos | mover n;6;2;24;1;Camadas | curva 1.2+sin(x)+0.2*sin(3*x) # azul; grosso | cada k;0;23 > cada i;0;31 > ret (i+0.5)*0.2;(k+0.5)*2.4/n;0.2;2.4/n*0.92 # laranja; cheio; se k<n&&1.2+sin((i+0.5)*0.2)+0.2*sin(3*(i+0.5)*0.2)>(k+0.5)*2.4/n | fala {n|0} camadas deitadas. Cada uma mede o pedaço da reta onde a função passa daquela altura.
? Qual a medida dos racionais em $[0;1]$?
- São contáveis. :: \mu(\mathbb Q)=0
* Zero

## Normas e espaços de Banach
Há muitos jeitos de medir tamanho. No táxi soma-se os quarteirões, em linha reta usa-se Pitágoras.
$ \lVert x\rVert_p=\left(\sum|x_i|^p\right)^{1/p}
% x -1.6;1.6 | y -1.4;1.4 | eq | eixos limpo | mover p;2;0.6;8;0.1;Expoente p | param sign(cos(u))*abs(cos(u))^(2/p);sign(sin(u))*abs(sin(u))^(2/p);0;tau # azul; grosso | circ 0;0;1 # escuro; tracejado | fala Bola de raio 1 na norma {p|1}. {abs(p-1)<0.06 ? "Táxi: um losango." : abs(p-2)<0.06 ? "Euclidiana: um círculo." : p<1 ? "Abaixo de 1 deixa de ser norma: a forma afunda." : p>6 ? "Quase o quadrado da norma do máximo." : ""}
? Qual a norma 1 e a norma 2 de $(3;-4)$?
- Soma e raiz. :: 3+4,\ \sqrt{9+16}
* 7 e 5
! sqrt(9+16) = 5

## Espaços de Hilbert
Funções também são vetores, com produto escalar feito por integral. Senos são os "eixos". A mecânica quântica mora aqui.
$ \langle f,g\rangle=\int f\bar g\,dx,\qquad f=\sum\langle f,e_n\rangle e_n
% x 0;6.2832 | y -1.6;1.6 | eixos limpo | mover m;1;1;5;1;Seno m | mover n;2;1;5;1;Seno n | curva sin(m*x) # azul | curva sin(n*x) # laranja | curva sin(m*x)*sin(n*x) # ouro; grosso | area sin(m*x)*sin(n*x);0;6.2832 # ouro | fala Produto escalar: {round(1000*integral(x,0,2*pi,sin(m*x)*sin(n*x)))/1000|3}. {m==n ? "Iguais: dá π, o tamanho ao quadrado." : "Diferentes: as áreas se cancelam e dá zero. São perpendiculares."}
? Qual o produto escalar de $\operatorname{sen}x$ e $\cos x$ em $[0;2\pi]$?
- Integre. :: \int_0^{2\pi}\operatorname{sen}x\cos x\,dx
* 0, são ortogonais
! integral(x,0,2*pi,sin(x)*cos(x))+1 = 1
`;
