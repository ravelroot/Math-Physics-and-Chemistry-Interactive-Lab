export default String.raw`
# Astrofísica e cosmologia | avancado
> Do Sol ao começo de tudo.

## Luz e temperatura das estrelas
A cor diz a temperatura: vermelhas são frias, azuis são quentes. O brilho total depende do tamanho e da quarta potência da temperatura.
$ \lambda_{\max}=\frac{2,898\cdot10^{-3}}{T},\qquad L=4\pi R^2\sigma T^4
% x 100;1600 | y 0;1.12 | eixos Comprimento de onda (nm);Brilho | mover T;5772;2500;15000;50;Temperatura;K | espectro 380;750;0;0.05 | curva (2.898e6/T/x)^5*(exp(4.965)-1)/(exp(min(500,14387769/(x*T)))-1);100;1600 # ouro; grosso | vert 2.898e6/T # laranja; tracejado; nome pico {2.898e6/T|0} nm | fala {T<3700 ? "Anã vermelha ou gigante vermelha." : T<5300 ? "Estrela laranja." : T<6100 ? "Estrela amarela, como o Sol." : T<9000 ? "Estrela branca." : "Estrela azul, enorme e de vida curta."}
? Betelgeuse tem 3.500 K. Onde está o pico da luz?
- Wien. :: \frac{2,898\cdot10^{-3}}{3500}
* 828 nm, no infravermelho
! 2.898e6/3500 = 828

## Vida e morte das estrelas
Uma estrela é um equilíbrio: a gravidade aperta e a fusão empurra. Quando o combustível acaba, a massa decide o fim: anã branca, estrela de nêutrons ou buraco negro.
$ t_{\text{vida}}\approx10^{10}\left(\frac{M_\odot}{M}\right)^{2,5}\ \text{anos}
% x -1.2;1.6 | y -5;13.5 | eixos Massa (log, em sóis);Duração (log, anos) | mover m;0;-1;1.5;0.02;Massa, em potência de 10 | curva 10-2.5*x # azul; grosso | ponto m;10-2.5*m # ouro; grosso | texto m;4;{10^m<0.5 ? "anã branca de hélio" : 10^m<8 ? "anã branca" : 10^m<25 ? "estrela de nêutrons" : "buraco negro"} # laranja; grosso | fala Massa: {10^m|2} vezes a do Sol. Ela vive cerca de {10^(10-2.5*m-9)|3} bilhões de anos. Quanto maior, mais curta a vida.
? Uma estrela tem 4 massas solares. Quanto vive?
- Aplique. :: 10^{10}\cdot4^{-2,5}
* 312 milhões de anos
! 1e10*4^-2.5/1e6 = 312.5

## Distâncias no universo
De perto usa-se a **paralaxe**: a estrela parece mudar de lugar quando a Terra vai de um lado a outro da órbita. De longe, usam-se estrelas e explosões de brilho conhecido.
$ d(\text{parsec})=\frac{1}{p('')},\qquad1\ \text{pc}=3,26\ \text{anos-luz}
% x -4;8 | y -2.2;2.2 | eq | eixos nao | mover d;3;1.4;5;0.05;Distância da estrela | tempo t;0;6.2832;5 | elipse -2.6;0;0.35;1.1 # cinza | ponto -2.6;0 # ouro; grosso; nome Sol | ponto -2.6+0.35*cos(t);1.1*sin(t) # azul; grosso; nome Terra | ponto -2.6+d;0 # laranja; grosso; nome estrela | seg -2.6+0.35*cos(t);1.1*sin(t);7.4;1.1*sin(t)-1.1*sin(t)/(d-0.35*cos(t))*(10-0.35*cos(t)) # laranja; tracejado | cada k;-6;6 > ponto 7.4;k*0.35 # claro; fino | fala A estrela parece ir e voltar contra o fundo. Mais longe, menos ela se mexe: ângulo {atan(1.1/d)*180/pi|1}° na figura. Nas estrelas de verdade é menor que um segundo de arco.
? Uma estrela tem paralaxe de 0,1''. A que distância está?
- Inverta. :: \frac{1}{0,1}=10\ \text{pc}
* 32,6 anos-luz
! 1/0.1*3.26 = 32.6

## Expansão do universo
Quanto mais longe a galáxia, mais rápido ela se afasta. Não é explosão num lugar: é o próprio espaço esticando em toda parte. Voltando o filme, tudo estava junto há 13,8 bilhões de anos.
$ v=H_0\,d,\qquad H_0\approx70\ \text{km/s/Mpc}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo a;0.35;1.5;6 | cada i;-4;4 > cada j;-3;3 > ponto a*(i+0.3*sin(j*5+i*3));a*(j*0.9+0.3*cos(i*4+j)) # azul; se !(i==0&&j==0) | cada i;-2;2 > cada j;-1;1 > seta a*(i+0.3*sin(j*5+i*3));a*(j*0.9+0.3*cos(i*4+j));a*1.22*(i+0.3*sin(j*5+i*3));a*1.22*(j*0.9+0.3*cos(i*4+j)) # laranja; fino; se !(i==0&&j==0) | ponto a*0;a*0.3 # ouro; grosso; nome nós | fala Tudo se afasta de nós, e as mais distantes mais depressa. Quem mora em outra galáxia vê exatamente o mesmo.
? Uma galáxia está a 100 Mpc. A que velocidade se afasta?
- Hubble. :: 70\cdot100
* 7.000 km/s
! 70*100 = 7000
`;
