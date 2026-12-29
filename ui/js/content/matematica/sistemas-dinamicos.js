export default String.raw`
# Sistemas dinâmicos e cálculo das variações | avancado
> Para onde as coisas vão, e qual o melhor caminho.

## Pontos fixos e estabilidade
Onde nada muda há um ponto fixo. **Estável**: volta se empurrar. **Instável**: foge. É como bolinha no vale ou no topo.
$ \dot x=f(x),\quad f(x^*)=0,\quad f'(x^*)<0\ \text{estável}
% x -3;3 | y -3;3 | eixos x;Velocidade | mover r;1;-2;3;0.1;Parâmetro r | curva r*x-x^3 # azul; grosso | ponto 0;0 # cheio; grosso; cor r>0 ? "rosa" : "verde" | ponto sqrt(max(0,r));0 # verde; grosso; se r>0 | ponto -sqrt(max(0,r));0 # verde; grosso; se r>0 | cada k;-8;8 > seta k*0.35;0;k*0.35+0.22*sign(r*k*0.35-(k*0.35)^3);0 # ouro; fino; se abs(r*k*0.35-(k*0.35)^3)>0.05 | fala {r>0 ? "O centro ficou instável (rosa) e nasceram dois pontos estáveis (verdes): é uma bifurcação." : "Só um ponto fixo, estável. Tudo volta ao centro."}
? Os pontos fixos de $\dot x=x(2-x)$: qual é estável?
- $f'(x)=2-2x$. :: f'(2)=-2<0
* $x=2$
! 2-2*2 = -2

## Predador e presa
Muitos coelhos alimentam raposas, muitas raposas acabam com os coelhos, e o ciclo recomeça.
$ \dot x=ax-bxy,\qquad\dot y=-cy+dxy
% x 0;8 | y 0;6 | eixos Coelhos;Raposas | mover a;1.2;0.4;2;0.05;Nascimento dos coelhos | tempo T;0.1;14;9 | ponto 2;a # rosa; nome equilíbrio | edo x,y;4;1.2;a*x-x*y;-y+0.5*x*y;14;x;y # escuro | edo x,y;4;1.2;a*x-x*y;-y+0.5*x*y;T;x;y # ouro; grosso; cheio | fala O ponto dá voltas em torno do equilíbrio (2 e {a|2}). As populações sobem e descem defasadas.
? No modelo $\dot x=2x-xy$, $\dot y=-y+0,5xy$, qual o equilíbrio?
- Zere as duas. :: y=2,\ x=2
* $(2;2)$
! 1/0.5 = 2

## Cálculo das variações
Não se busca o melhor número, e sim a melhor **curva**. A mais rápida para descer não é a reta: é a cicloide.
$ \frac{\partial L}{\partial y}-\frac{d}{dx}\frac{\partial L}{\partial y'}=0
% x -0.2;3.4 | y -2.2;0.4 | eq | eixos nao | tempo t;0;1;3.6 | param u-sin(u);cos(u)-1;0;pi # ouro; grosso | param u*pi;-2*u;0;1 # azul; grosso | ponto t*pi*1.0-sin(t*pi);cos(t*pi)-1 # ouro; grosso; nome cicloide | var s;min(1,(t*0.844)^2) | ponto s*pi;-2*s # azul; grosso; nome reta | fala A cicloide faz um caminho mais longo e chega antes, porque ganha velocidade cedo. A reta leva {1/0.844|2} vezes o tempo.
? Quanto tempo leva a descida na cicloide de raio 1 m, até o ponto mais baixo? ($g=9,8$)
- Fórmula da braquistócrona. :: \pi\sqrt{\frac{1}{9,8}}
* 1,0 s
! pi*sqrt(1/9.8) = 1.0035
`;
