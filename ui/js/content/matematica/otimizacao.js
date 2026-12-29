export default String.raw`
# Otimização e pesquisa operacional | avancado
> Fazer o melhor com o que se tem: lucro, rota, estoque, estratégia.

## Programação linear
Cada restrição corta o plano com uma reta. O que sobra é um polígono, e o melhor ponto está **sempre num vértice**. O método simplex caminha de vértice em vértice.
$ \max\ Z=c_1x+c_2y\quad\text{sujeito a}\quad Ax\le b,\ x,y\ge0
% x -0.5;12 | y -0.5;9 | eixos Mesas;Cadeiras | mover c;3;1;8;0.5;Lucro por mesa | var za;c*4+2*6 | poli 0;0;8;0;4;6;0;8 # azul; cheio | seg 0;8;8;4 # laranja; tracejado | seg 2.667;8;8;0 # rosa; tracejado | var zb;8*c | var zc;16 | var m;max(za,zb,zc) | curva (m-c*x)/2 # ouro | ponto 4;6 # branco | ponto 8;0 # branco | ponto 0;8 # branco | ponto za>=zb&&za>=zc ? 4 : zb>=zc ? 8 : 0;za>=zb&&za>=zc ? 6 : zb>=zc ? 0 : 8 # ouro; grosso; nome melhor | fala Com lucro {c|1} por mesa e 2 por cadeira, o melhor é {za>=zb&&za>=zc ? "4 mesas e 6 cadeiras" : zb>=zc ? "8 mesas e nenhuma cadeira" : "só 8 cadeiras"}, com total {m|1}.
? Maximize $Z=3x+2y$ com $x+2y\le16$, $3x+2y\le24$, $x,y\ge0$.
- Vértices do polígono. :: (0;0),\ (8;0),\ (4;6),\ (0;8)
- Calcule $Z$. :: 0,\ 24,\ 24,\ 16
* 24, em toda a aresta entre $(8;0)$ e $(4;6)$
! 3*4+2*6 = 24

## Multiplicadores de Lagrange
Para otimizar preso a uma curva, procure onde a curva de nível **encosta** na restrição. Ali os dois gradientes ficam alinhados.
$ \nabla f=\lambda\nabla g
% x -5;5 | y -2.8;2.8 | eq | mover t;20;0;90;1;Posição na restrição;° | elipse 0;0;4;2 # azul; grosso | cada k;1;5 > implicita x*y-k*1.0 # escuro; fino | implicita x*y-4 # ouro; tracejado | ponto 4*cosd(t);2*sind(t) # laranja; grosso; nome {8*cosd(t)*sind(t)|2} | ret 0;0;8*cosd(t);4*sind(t) # laranja | fala O retângulo dentro da elipse tem área {4*8*cosd(t)*sind(t)|2}. O máximo é 16, quando a curva amarela encosta na elipse, em 45°.
? Maximize $xy$ com $x+y=10$.
- Gradientes alinhados. :: (y,\,x)=\lambda(1,\,1)\Rightarrow x=y
* 25, com $x=y=5$
! 5*5 = 25

## Descida do gradiente
Desça um passo na direção contrária ao gradiente, repita. Passo pequeno demora. Passo grande demais pula o vale e explode.
$ x_{n+1}=x_n-\eta\,f'(x_n)
% x -4;4 | y -0.5;9 | mover h;0.3;0.05;1.05;0.01;Tamanho do passo η | var g;1-2*h | curva x^2/2+0.5 # azul | cada k;0;11 > seg 3.4*(1-h)^k;(3.4*(1-h)^k)^2/2+0.5;3.4*(1-h)^(k+1);(3.4*(1-h)^(k+1))^2/2+0.5 # laranja | cada k;0;12 > ponto 3.4*(1-h)^k;(3.4*(1-h)^k)^2/2+0.5 # ouro; fino | fala Depois de 12 passos de {h|2}, x está em {3.4*(1-h)^12|5}. {h<0.12 ? "Seguro, mas lento." : h<0.8 ? "Bom ritmo." : "Passo grande: chega de uma vez ou passa do fundo."}
? Dê um passo em $f(x)=x^2$ a partir de 4, com $\eta=0,1$.
- Derivada em 4. :: f'(4)=8
- Atualize. :: 4-0,8
* 3,2
! 4-0.1*8 = 3.2

## Teoria dos jogos
Quando o resultado depende da escolha dos outros. No **equilíbrio de Nash**, ninguém melhora mudando sozinho. No dilema do prisioneiro, o equilíbrio é ruim para os dois.
$ u_i(s_i^*,s_{-i}^*)\ge u_i(s_i,s_{-i}^*)
% x -0.6;9.6 | y -0.4;4.8 | eixos nao | mover T;5;3.5;8;0.5;Ganho por trair quem coopera | mover P;1;0.2;2.8;0.2;Ganho se os dois traem | ret 4;3;2.6;1.4 # azul; cheio; luz 0.35 | ret 7;3;2.6;1.4 # laranja; cheio; luz 0.35 | ret 4;1.2;2.6;1.4 # laranja; cheio; luz 0.35 | ret 7;1.2;2.6;1.4 # ouro; cheio; luz 0.6 | texto 4;2.95;3 e 3 # branco; grosso | texto 4;4.2;B coopera # claro | texto 7;4.2;B trai # claro | texto 1.4;2.95;A coopera # claro | texto 1.4;1.15;A trai # claro | texto 7;2.95;0 e {T|1} # branco; grosso | texto 4;1.15;{T|1} e 0 # branco; grosso | texto 7;1.15;{P|1} e {P|1} # branco; grosso | fala Trair rende {T|1} em vez de 3, ou {P|1} em vez de 0. Vale a pena nos dois casos, então ambos traem e ficam com {P|1}, pior que os 3 da cooperação.
? Num jogo, a escolha X rende sempre mais que Y, não importa o que o outro faça. O que X é?
- Compare linha a linha. :: u(X,\cdot)>u(Y,\cdot)
* Uma estratégia dominante

## Filas e estoques
Quando a chegada se aproxima da capacidade, a fila não cresce aos poucos: dispara. Por isso nenhum sistema deve rodar a 100%.
No estoque, o **lote econômico** equilibra o custo de pedir com o de guardar.
$ L=\frac{\rho}{1-\rho},\qquad \rho=\frac{\lambda}{\mu}
$ Q^*=\sqrt{\frac{2DS}{H}}
% x 0;1 | y 0;20 | eixos Ocupação do atendente;Pessoas no sistema | mover r;0.7;0.05;0.95;0.01;Ocupação ρ | curva x/(1-x);0;0.97 # azul | ponto r;min(20,r/(1-r)) # ouro; grosso; nome {r/(1-r)|1} pessoas | fala Com ocupação de {100*r|0}%, há em média {r/(1-r)|1} pessoas. {r>0.85 ? "Um pouco mais de movimento e a fila explode." : ""}
? Chegam 12 clientes por hora e o caixa atende 15 por hora. Quantos há em média no sistema?
- Ocupação. :: \rho=\frac{12}{15}=0,8
- Fórmula. :: \frac{0,8}{0,2}=4
* 4 clientes
! 0.8/(1-0.8) = 4
`;
