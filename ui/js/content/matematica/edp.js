export default String.raw`
# Equações diferenciais parciais e funções especiais | avancado
> Calor, ondas e campos: três equações para quase toda a física.

## Equação do calor
O calor espalha e alisa. Pontas somem rápido, ondas largas demoram.
$ \frac{\partial u}{\partial t}=\alpha\frac{\partial^2u}{\partial x^2}
% x 0;1 | y -0.1;1.2 | eixos Barra;Temperatura | tempo t;0;0.12;6 | curva sum(k,1,40,2/(k*pi)*(cos(k*pi*0.35)-cos(k*pi*0.65))*sin(k*pi*x)*exp(-(k*pi)^2*0.00002)) # cinza; tracejado; nome começo | curva sum(k,1,30,2/(k*pi)*(cos(k*pi*0.35)-cos(k*pi*0.65))*sin(k*pi*x)*exp(-(k*pi)^2*(t+0.00002))) # laranja; grosso; nome agora | fala Cada onda da série morre no seu ritmo: a de ordem k some k² vezes mais rápido.
? Quantas vezes mais rápido some a terceira harmônica em relação à primeira?
- Expoente com $k^2$. :: 3^2
* 9
! 3^2 = 9

## Equação da onda
Uma forma anda sem se desfazer, para os dois lados. Presa nas pontas, vira nota musical.
$ \frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2},\qquad u=f(x-ct)+g(x+ct)
% x -6;6 | y -0.2;1.2 | eixos Posição;Altura | tempo t;0;5;5 | curva 0.5*exp(-3*(x-t)^2)+0.5*exp(-3*(x+t)^2) # azul; grosso | curva 0.5*exp(-3*(x-t)^2) # laranja; tracejado | curva 0.5*exp(-3*(x+t)^2) # ouro; tracejado | fala O morro se divide em dois, cada um com metade da altura, um para cada lado.
? Numa corda com $c=50$ m/s, quanto anda a onda em 0,2 s?
- Distância. :: 50\cdot0,2
* 10 m
! 50*0.2 = 10

## Equação de Laplace
Campo em repouso: cada ponto vale a **média** dos vizinhos. Dá a forma de uma película de sabão e o campo elétrico no vazio.
$ \nabla^2u=0
%% alcance 6.6 | cam 0.8;0.5 | mover n;2;1;5;1;Ondas na borda | mover a;0.8;0.1;1.4;0.05;Altura da borda | sup v*2*cos(u);v*2*sin(u);a*v^n*cos(n*u);0;tau;0;1;64;20 # azul | curva 2*cos(u);2*sin(u);a*cos(n*u);0;tau # ouro; grosso | fala A borda dourada é dada. Por dentro, a superfície não tem morros nem buracos: o máximo está sempre na borda.
? Numa placa em equilíbrio, os quatro vizinhos de um ponto têm 10, 20, 30 e 40 °C. Quanto tem o ponto?
- Média. :: \frac{100}{4}
* 25 °C
! (10+20+30+40)/4 = 25

## Funções especiais
Tambor redondo usa **Bessel**. Esferas e átomos usam **Legendre**. O fatorial entre inteiros é a função **gama**.
$ J_0(x)=\sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\left(\frac x2\right)^{2k},\qquad\Gamma(n)=(n-1)!
%% alcance 6.4 | cam 0.8;0.45 | mover m;2;1;3;1;Modo do tambor | tempo t;0;6.2832;2.4 | var k;m==1 ? 2.4048 : m==2 ? 5.5201 : 8.6537 | sup v*2*cos(u);v*2*sin(u);0.9*cos(t)*sum(j,0,18,(-1)^j/fact(j)^2*(k*v/2)^(2*j));0;tau;0;1;48;26 # azul | fala Modo {m|0}: a pele do tambor se move em {m|0} faixas. As frequências não são múltiplas umas das outras, por isso o tambor não soa como corda.
? Quanto vale $\Gamma(5)$?
- Fatorial de 4. :: 4!
* 24
! gamma(5) = 24
`;
