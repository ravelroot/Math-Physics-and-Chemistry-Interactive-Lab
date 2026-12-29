export default String.raw`
# Curvas, foguetes e forças fictícias | intermediario
> Por que você é jogado para o lado na curva.

## Força centrípeta
Fazer curva é acelerar para o centro. Alguém tem que puxar: o atrito do pneu, a corda, a gravidade.
$ F_c=\frac{mv^2}{r}
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover v;14;4;30;0.5;Velocidade;m/s | mover r;40;15;80;1;Raio da curva;m | tempo t;0;6.2832;5 | circ 0;0;2 # cinza | var a;-t*v/14 | ret 2*cos(a);2*sin(a);0.4;0.7;a # laranja; cheio | seta 2*cos(a);2*sin(a);(2-min(1.7,v^2/r/6))*cos(a);(2-min(1.7,v^2/r/6))*sin(a) # ouro; grosso | seta 2*cos(a);2*sin(a);2*cos(a)+1.2*sin(a);2*sin(a)-1.2*cos(a) # azul; grosso | fala Precisa de {v^2/r|1} m/s² para o centro, {v^2/r/9.8|2} g. {v^2/r>7.8 ? "Mais que o pneu segura no asfalto seco: derrapa." : v^2/r>3.9 ? "Seguro no seco, derrapa na chuva." : "Seguro."}
? Um carro de 1.000 kg faz uma curva de 50 m a 10 m/s. Qual a força?
- Aplique. :: \frac{1000\cdot100}{50}
* 2.000 N
! 1000*10^2/50 = 2000

## Curva inclinada e globo da morte
Inclinar a pista ajuda a virar sem atrito. No alto de um giro vertical, há uma velocidade mínima para não cair.
$ \tan\theta=\frac{v^2}{rg},\qquad v_{\min}=\sqrt{gr}
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover v;7;2;12;0.1;Velocidade no alto;m/s | mover r;3;1;6;0.1;Raio;m | tempo t;0;6.2832;3.4 | circ 0;0;2 # claro; grosso | var c;v>=sqrt(9.8*r) ? 1 : 0 | circ c==1 ? 1.75*sin(t) : 1.75*sin(min(t,2.4));c==1 ? -1.75*cos(t) : -1.75*cos(min(t,2.4))-(t>2.4 ? 0.6*(t-2.4)^2 : 0);0.22 # laranja; cheio | texto 0;0;{c==1 ? "não cai" : "cai"} # cor c==1 ? "verde" : "rosa"; grosso | fala A mínima para {r|1} m é {sqrt(9.8*r)|1} m/s. Você está a {v|1}.
? Qual a velocidade mínima no alto de um globo de 2,5 m de raio? ($g=10$)
- Peso faz a curva. :: \sqrt{10\cdot2,5}
* 5 m/s
! sqrt(10*2.5) = 5

## Referencial acelerado e Coriolis
Quem está dentro da curva sente forças que não existem para quem olha de fora. Num carrossel, a bola que vai reta parece entortar: é o efeito que gira os furacões.
$ \vec a_{Cor}=-2\vec\omega\times\vec v
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover w;1.2;-3;3;0.1;Giro do carrossel | escolha q;1;Quem olha;1=De dentro,0=De fora | tempo t;0;1.6;3.4 | circ 0;0;2.3 # cinza; grosso | cada k;0;5 > seg 0;0;2.3*cos(k*pi/3+(q==0 ? w*t : 0));2.3*sin(k*pi/3+(q==0 ? w*t : 0)) # escuro | param (q==1 ? cos(-w*u) : 1)*(-2+2.6*u);(q==1 ? sin(-w*u) : 0)*(-2+2.6*u);0;t+0.01 # laranja; grosso | ponto (q==1 ? cos(-w*t) : 1)*(-2+2.6*t);(q==1 ? sin(-w*t) : 0)*(-2+2.6*t) # ouro; grosso | fala {q==1 ? "De dentro, a bola faz uma curva sem ninguém empurrar." : "De fora, ela vai reta. Quem gira é o chão."}
? No hemisfério sul, para que lado o Coriolis desvia o vento?
- $\vec\omega$ aponta para dentro do chão. :: \text{esquerda}
* Para a esquerda

## Foguetes e massa variável
Joga gás para trás e vai para a frente. Quase todo o peso é combustível, e por isso há **estágios** que se soltam.
$ \Delta v=v_e\ln\frac{m_0}{m_f}
% x 1;20 | y 0;14 | eixos Massa cheia / massa vazia;Velocidade ganha (km/s) | mover v;3;1;4.5;0.1;Velocidade do gás;km/s | mover r;10;1.2;19;0.2;Razão das massas | curva v*ln(x) # azul; grosso | horiz 9.4 # ouro; tracejado; nome órbita da Terra | ponto r;v*ln(r) # laranja; grosso; nome {v*ln(r)|1} | fala {v*ln(r)>=9.4 ? "Chega à órbita com um estágio só." : "Não chega à órbita: precisa de mais estágios."} O combustível é {100*(1-1/r)|0}% do foguete.
? Gás a 3 km/s e razão de massas $e^2=7,39$. Qual o ganho?
- Aplique. :: 3\cdot2
* 6 km/s
! 3*ln(exp(2)) = 6
`;
