export default String.raw`
# Simulação numérica | avancado
> Testar mil vezes no computador antes de construir uma.

## Passo a passo no tempo
O computador não resolve a equação: anda um pouquinho de cada vez. Passo grande, erro grande. **Runge-Kutta** olha quatro vezes antes de andar.
$ y_{n+1}=y_n+h\,f(t_n,y_n)
% x 0;6 | y -1.6;1.6 | eixos Tempo;Valor | mover h;1;0.1;2.3;0.05;Tamanho do passo | curva exp(-x) # azul; grosso; nome exato | cada k;0;60 > seg k*h;(1-h)^k;(k+1)*h;(1-h)^(k+1) # laranja; grosso; se k*h<6 | cada k;0;60 > ponto k*h;(1-h)^k # laranja; se k*h<=6 | fala {h>2 ? "Passo maior que 2: a conta explode." : h>1 ? "Oscila em volta da resposta." : h>0.5 ? "Vai na direção certa, com erro visível." : "Passo pequeno, quase exato."}
? Use Euler com $h=0,25$ em $y'=-2y$, $y(0)=1$. Quanto vale $y(1)$?
- Cada passo multiplica por $1-0,5$. :: 0,5^4
* 0,0625, e o exato é 0,135
! (1-2*0.25)^4 = 0.0625

## Monte Carlo
Sorteie milhões de vezes e conte. Serve para bolsa, radiação, luz em filmes. O erro cai com a raiz do número de sorteios.
$ \pi\approx4\cdot\frac{\text{dentro}}{\text{total}}
% x -0.1;1.1 | y -0.1;1.1 | eq | eixos nao | mover n;400;10;1500;10;Pontos sorteados | ret 0.5;0.5;1;1 # cinza | param cos(u);sin(u);0;pi/2 # ouro; grosso | cada k;1;1500 > ponto (k*0.7548777)%1;(k*0.5698403)%1 # fino; cor hypot((k*0.7548777)%1,(k*0.5698403)%1)<1 ? "azul" : "rosa"; se k<=n | var d;sum(k,1,n,hypot((k*0.7548777)%1,(k*0.5698403)%1)<1 ? 1 : 0) | fala Dentro do arco: {d|0} de {n|0}. Estimativa de π: {4*d/n|4}.
? 7.850 de 10.000 pontos caem no quarto de círculo. Qual a estimativa?
- Multiplique por 4. :: 4\cdot0,785
* 3,14
! 4*0.785 = 3.14

## Elementos finitos
Uma peça difícil é cortada em milhares de pedacinhos fáceis. Cada um vira uma equação, e uma matriz enorme junta tudo. Pontes, aviões e carros são testados assim.
$ \mathbf K\,\vec u=\vec f
% x -0.6;8.6 | y -2.6;2 | eq | eixos nao | mover F;0.5;0;1;0.01;Força na ponta | mover n;8;2;16;1;Pedaços | seg 0;-1.4;0;1.4 # claro; grosso | cada i;0;15 > cada j;0;1 > poli i*8/n;j*0.6-0.6-F*0.0018*(i*8/n)^2*(24-i*8/n);(i+1)*8/n;j*0.6-0.6-F*0.0018*((i+1)*8/n)^2*(24-(i+1)*8/n);(i+1)*8/n;j*0.6-F*0.0018*((i+1)*8/n)^2*(24-(i+1)*8/n);i*8/n;j*0.6-F*0.0018*(i*8/n)^2*(24-i*8/n) # cheio; cor F*(1-i/n)>0.55 ? "rosa" : F*(1-i/n)>0.3 ? "laranja" : F*(1-i/n)>0.12 ? "ouro" : "azul"; se i<n | seta 8;1.8-F*1.84;8;0.7-F*1.84 # ouro; grosso | fala Viga presa na parede com força na ponta. A cor mostra a tensão: maior junto à parede. {n<5 ? "Poucos pedaços, resposta grosseira." : "Mais pedaços, resposta mais fina."}
? Uma malha 2D de 100×100 nós, 2 deslocamentos por nó. Quantas equações?
- Multiplique. :: 100\cdot100\cdot2
* 20.000
! 100*100*2 = 20000
`;
