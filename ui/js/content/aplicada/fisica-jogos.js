export default String.raw`
# Física em jogos e animação | intermediario
> Fazer parecer real a 60 quadros por segundo.

## Laço do jogo
Ler o jogador, mexer no mundo, desenhar. Tudo em 16 milésimos. O passo da física deve ser fixo, para não mudar de um computador para outro.
$ v\leftarrow v+a\,\Delta t,\qquad x\leftarrow x+v\,\Delta t
% x 0;8 | y -0.4;6 | eixos nao | mover e;0.8;0.05;0.95;0.01;Quique | tempo t;0;8;8 | seg 0;0;8;0 # claro; grosso | curva max(0,x<1.0102 ? 5-4.9*x^2 : 0)+sum(k,1,18,x>1.0102+(e>0 ? 2.0204*e*(1-e^(k-1))/(1-e) : 0)&&e>0 ? max(0,9.9*e^k*(x-1.0102-2.0204*e*(1-e^(k-1))/(1-e))-4.9*(x-1.0102-2.0204*e*(1-e^(k-1))/(1-e))^2) : 0);0;t+0.01 # azul | ponto t;max(0,t<1.0102 ? 5-4.9*t^2 : 0)+sum(k,1,18,t>1.0102+(e>0 ? 2.0204*e*(1-e^(k-1))/(1-e) : 0)&&e>0 ? max(0,9.9*e^k*(t-1.0102-2.0204*e*(1-e^(k-1))/(1-e))-4.9*(t-1.0102-2.0204*e*(1-e^(k-1))/(1-e))^2) : 0) # ouro; grosso | fala Uma bola solta de 5 m. A cada batida guarda {100*e|0}% da velocidade, então sobe até {100*e^2|0}% da altura.
? Uma bola solta de 2 m com quique 0,7. Até onde sobe?
- Altura vai com o quadrado. :: 2\cdot0,49
* 0,98 m
! 2*0.7^2 = 0.98

## Detecção de colisão
Testar tudo contra tudo é lento. Primeiro compara caixas simples, só depois a forma exata. Dois círculos batem quando a distância é menor que a soma dos raios.
$ \lVert\vec c_1-\vec c_2\rVert<r_1+r_2
% x -4;4 | y -2.4;2.4 | eq | eixos nao | puxe a;-1.2;b;0.5 | mover r;0.9;0.3;1.4;0.05;Raio | tempo t;0;1;4 | var d;hypot(a-1,b+0.2) | circ 1;-0.2;1.1 # azul; cheio | circ a;b;r # cheio; cor d<r+1.1 ? "rosa" : "laranja" | ret 1;-0.2;2.2;2.2 # escuro | ret a;b;2*r;2*r # escuro | seg a;b;1;-0.2 # ouro | ponto a+(1-a)*t;b+(-0.2-b)*t # ouro | fala Distância {d|2}, soma dos raios {r+1.1|2}. {d<r+1.1 ? "Colidiram." : abs(a-1)<r+1.1&&abs(b+0.2)<r+1.1 ? "As caixas se tocam, os círculos não." : "Longe."} Arraste a bola laranja.
? Centros em $(0;0)$ e $(3;4)$, raios 2 e 2,5. Colidem?
- Distância 5 contra 4,5. :: 5>4,5
* Não
! sqrt(3^2+4^2) = 5

## Curvas de movimento
Nada na vida começa e para de repente. Animadores usam curvas que aceleram e freiam.
$ s(t)=3t^2-2t^3
% x 0;1 | y -0.25;1.3 | eixos Tempo;Posição | escolha k;2;Curva;1=Constante,2=Suave,3=Elástica,4=Quique | tempo t;0;1;2.4 | curva k==1 ? x : k==2 ? x*x*(3-2*x) : k==3 ? 1-2^(-9*x)*cos(x*18) : 1-(x<0.36 ? 1-7.7*x^2 : x<0.73 ? 0.25-7.7*(x-0.545)^2 : x<0.91 ? 0.0625-7.7*(x-0.82)^2 : 0.0156-7.7*(x-0.955)^2)*1 # azul; grosso | ponto t;k==1 ? t : k==2 ? t*t*(3-2*t) : k==3 ? 1-2^(-9*t)*cos(t*18) : 1-(t<0.36 ? 1-7.7*t^2 : t<0.73 ? 0.25-7.7*(t-0.545)^2 : t<0.91 ? 0.0625-7.7*(t-0.82)^2 : 0.0156-7.7*(t-0.955)^2) # ouro; grosso | ponto k==1 ? t : k==2 ? t*t*(3-2*t) : k==3 ? 1-2^(-9*t)*cos(t*18) : 1-(t<0.36 ? 1-7.7*t^2 : t<0.73 ? 0.25-7.7*(t-0.545)^2 : t<0.91 ? 0.0625-7.7*(t-0.82)^2 : 0.0156-7.7*(t-0.955)^2);-0.15 # laranja; grosso | seg 0;-0.15;1;-0.15 # escuro | fala A bolinha laranja mostra o movimento na tela. A curva é a mesma coisa contra o tempo.
? Com $s=3t^2-2t^3$, quanto andou em $t=0,25$?
- Aplique. :: 0,1875-0,03125
* 15,6%
! 3*0.25^2-2*0.25^3 = 0.15625
`;
