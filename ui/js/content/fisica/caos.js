export default String.raw`
# Caos e sistemas não lineares | avancado
> Regras exatas, futuro imprevisível.

## Sensibilidade às condições iniciais
Num sistema caótico, uma diferença minúscula no começo cresce exponencialmente. É por isso que a previsão do tempo falha depois de duas semanas: o **efeito borboleta**.
$ |\delta(t)|\approx|\delta_0|\,e^{\lambda t}
% x 0;26 | y -22;24 | eixos Tempo;Posição x | mover d;0.01;0.001;0.5;0.001;Diferença no começo | edo x,y,z;1;1;20;10*(y-x);x*(28-z)-y;x*y-2.667*z;26;t;x # azul; nome começo em 1 | edo x,y,z;1+d;1;20;10*(y-x);x*(28-z)-y;x*y-2.667*z;26;t;x # laranja; nome começo em {1+d|3} | fala As duas curvas andam juntas por um tempo e depois se separam por completo. A diferença inicial era de {d|3}.
? Um erro de $10^{-6}$ cresce com $\lambda=1$ por dia. Quando chega a 1?
- Isole o tempo. :: t=\ln10^6
* 13,8 dias
! ln(1e6) = 13.8

## Mapa logístico e bifurcações
Uma conta de escola repetida gera caos. Aumentando $r$, a população passa de um valor fixo para alternar entre 2, depois 4, 8, e então perde o ritmo.
$ x_{n+1}=r\,x_n(1-x_n)
% x 0;60 | y 0;1.05 | eixos Geração;População | mover r;2.8;1;4;0.01;Taxa r | pontos iter(v,0.3,n,r*v*(1-v));0;60 # azul; fino | curva r<3 ? 1-1/r : 0/0 # ouro; tracejado | fala {r<1.02 ? "A população some." : r<3 ? "A população se estabiliza em " + num(1-1/r,3) + "." : r<3.45 ? "Alterna entre dois valores." : r<3.57 ? "Alterna entre quatro ou mais valores." : "Caos: nunca se repete."}
? Qual o ponto fixo para $r=2,5$?
- Resolva $x=rx(1-x)$. :: x=1-\frac1r
* 0,6
! 1-1/2.5 = 0.6

## Atratores estranhos
A trajetória de Lorenz nunca se repete e nunca foge: fica presa numa figura de asas de borboleta com dimensão fractal, perto de 2,06.
$ \dot x=\sigma(y-x),\ \dot y=x(\rho-z)-y,\ \dot z=xy-\beta z
% x -24;24 | y -2;52 | eixos Posição x;Posição z | mover r;28;10;40;0.5;Parâmetro ρ | tempo T;0.1;32;14 | edo x,y,z;1;1;20;10*(y-x);x*(r-z)-y;x*y-2.667*z;T;x;z # azul; cheio | fala {r<24 ? "A trajetória acaba parando num ponto." : "Dá voltas em um lado, pula para o outro, e nunca repete."}
? Quantas variáveis, no mínimo, um sistema contínuo precisa para ser caótico?
- No plano as curvas não podem se cruzar. :: n\ge3
* 3
`;
