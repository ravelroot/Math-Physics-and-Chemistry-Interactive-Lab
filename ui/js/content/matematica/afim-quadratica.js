export default String.raw`
# Função afim e função quadrática | intermediario
> A reta e a parábola, as duas curvas que mais aparecem em problemas reais.

## Função afim
O número $a$ é a **inclinação**: quanto $y$ sobe quando $x$ anda 1. O número $b$ é onde a reta corta o eixo vertical.
~ Uma corrida com bandeirada de 6 reais e 2,50 por km custa $C(d)=2,50d+6$.
$ f(x)=ax+b
$ a=\frac{y_2-y_1}{x_2-x_1}
% x -5;5 | y -5;5 | mover a;1;-3;3;0.1;Inclinação a | mover b;1;-4;4;0.1;Altura b | curva a*x+b # azul | seta 0;b;1;b # laranja; nome 1 | seta 1;b;1;a+b # ouro; se abs(a)>0.05; nome {a|1} | ponto 0;b # rosa | fala Andando 1 para a direita, a reta {a>0 ? "sobe" : a<0 ? "desce" : "não muda, varia"} {abs(a)|1}. {abs(a)>0.05 ? "Ela corta o eixo x em" : "Ela é horizontal, na altura"} {abs(a)>0.05 ? -b/a : b}.
? Ache a reta que passa por $(1;\,3)$ e $(4;\,9)$.
- Calcule a inclinação. :: a=\frac{9-3}{4-1}=2
- Use um dos pontos. :: 3=2\cdot1+b\Rightarrow b=1
* $y=2x+1$
! 2*4+1 = 9

## A parábola e seus coeficientes
O sinal de $a$ decide se a parábola abre para cima ou para baixo. O $c$ é a altura em $x=0$. O $b$ empurra o vértice para o lado.
$ f(x)=ax^2+bx+c
% x -6;6 | y -8;8 | mover a;1;-3;3;0.1;Abertura a | mover b;-2;-6;6;0.1;Coeficiente b | mover c;-3;-6;6;0.1;Altura c | curva a*x^2+b*x+c # azul | ponto 0;c # rosa; nome c | ponto -b/(2*a);c-b^2/(4*a) # ouro; se abs(a)>0.05; nome vértice | vert -b/(2*a) # cinza; tracejado; se abs(a)>0.05 | fala {a>0.05 ? "Abre para cima e tem um ponto mais baixo." : a<-0.05 ? "Abre para baixo e tem um ponto mais alto." : "Com a = 0, deixa de ser parábola e vira reta."}
? Para que lado abre $y=-2x^2+4x+1$ e onde ela corta o eixo $y$?
- O sinal de $a$ é negativo. :: a=-2<0
- Em $x=0$ sobra o $c$. :: y=1
* Abre para baixo e corta em $y=1$.

## Fórmula de Bhaskara
Completar o quadrado em $ax^2+bx+c=0$ leva à fórmula geral. O que está dentro da raiz, o **discriminante**, diz quantas soluções reais existem.
$ x=\frac{-b\pm\sqrt{\Delta}}{2a},\qquad \Delta=b^2-4ac
% x -5;7 | y -7;9 | mover c;-3;-6;6;0.1;Altura c | var D;4-4*c | curva x^2-2*x+c # azul; nome x² − 2x {c|+1} | ponto 1-sqrt(max(0,D))/2;0 # ouro; se D>=0; nome {1-sqrt(max(0,D))/2|2} | ponto 1+sqrt(max(0,D))/2;0 # ouro; se D>0.01; nome {1+sqrt(max(0,D))/2|2} | fala Δ = {D|1}. {D>0.05 ? "Positivo: duas raízes reais." : D>-0.05 ? "Zero: uma raiz só, a parábola encosta no eixo." : "Negativo: nenhuma raiz real, a curva não alcança o eixo."}
= Equação do 2º grau | in a;1;-1000;1000;a | in b;-5;-1000;1000;b | in c;6;-1000;1000;c | out Discriminante ; b^2-4*a*c | out Primeira raiz ; a==0 ? "não é do 2º grau" : b^2-4*a*c<0 ? "não é real" : (-b-sqrt(b^2-4*a*c))/(2*a) | out Segunda raiz ; a==0 ? "não é do 2º grau" : b^2-4*a*c<0 ? "não é real" : (-b+sqrt(b^2-4*a*c))/(2*a) | out Vértice em x ; a==0 ? "não existe" : -b/(2*a)
? Resolva $2x^2-7x+3=0$.
- Calcule o discriminante. :: \Delta=49-24=25
- Aplique a fórmula. :: x=\frac{7\pm5}{4}
* $x=3$ ou $x=\frac12$
! 2*3^2-7*3+3 = 0
! 2*0.5^2-7*0.5+3 = 0

## Soma e produto das raízes
Se as raízes são $m$ e $n$, então $x^2-(m+n)x+mn=0$. Muitas equações se resolvem de cabeça assim.
$ x_1+x_2=-\frac ba,\qquad x_1\cdot x_2=\frac ca
% x -7;7 | y -12;12 | mover m;-1;-6;6;0.5;Raiz m | mover n;4;-6;6;0.5;Raiz n | curva (x-m)*(x-n) # azul; nome x² {-m-n|+1}x {m*n|+1} | ponto m;0 # ouro; nome {m|1} | ponto n;0 # laranja; nome {n|1} | vert (m+n)/2 # cinza; tracejado | fala Soma {m+n|1} e produto {m*n|2}. O eixo de simetria passa no meio, em {(m+n)/2|2}.
? Resolva $x^2-9x+20=0$ de cabeça.
- Soma 9 e produto 20. :: 4+5=9,\quad 4\cdot5=20
* 4 e 5
! 4^2-9*4+20 = 0

## Máximos e mínimos
O vértice é o melhor ou o pior valor possível. Ele resolve problemas de lucro máximo, área máxima e altura máxima.
$ x_v=-\frac{b}{2a},\qquad y_v=-\frac{\Delta}{4a}
% x 0;20 | y 0;110 | eixos Largura (m);Área (m²) | mover w;4;0.5;19.5;0.1;Largura;m | curva w*0+x*(20-x);0;20 # azul | ponto w;w*(20-w) # ouro; nome {w*(20-w)|1} m² | ponto 10;100 # rosa; vazio | ret w*0.2+0.6;12;w*0.4;(20-w)*1.1 # laranja; cheio | fala Com 40 m de cerca, um terreno de {w|1} por {20-w|1} m tem {w*(20-w)|1} m². O máximo é o quadrado de 10 por 10.
? Um lançamento tem altura $h(t)=20t-5t^2$. Qual a altura máxima?
- Ache o tempo do vértice. :: t_v=\frac{20}{10}=2\ \text{s}
- Substitua. :: h=40-20=20\ \text{m}
* 20 m
! 20*2-5*2^2 = 20
`;
