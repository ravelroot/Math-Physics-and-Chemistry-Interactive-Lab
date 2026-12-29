export default String.raw`
# Ligações químicas | basico
> Os átomos se juntam para ficar com a última camada cheia.

## Ligação iônica
Um metal doa elétrons, um não metal recebe. Viram íons de carga oposta e se atraem em todas as direções, formando um cristal duro e quebradiço.
$ \text{Na}\to\text{Na}^++e^-\qquad\text{Cl}+e^-\to\text{Cl}^-
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;1;3;vez | circ -2.4+0.6*t;0;1.1-0.35*t # azul; cheio; nome {t>0.7 ? "Na⁺" : "Na"} | circ 1.6-0.2*t;0;1.2+0.25*t # verde; cheio; nome {t>0.7 ? "Cl⁻" : "Cl"} | circ -2.4;0;1.5 # cinza; se t<0.6 | circ 1.6-0.2*t;0;1.7+0.2*t # cinza | ponto -0.9+(1.05)*min(1,t*1.5);0.9*sin(pi*min(1,t*1.5)) # ouro; grosso | cada k;0;6 > ponto (1.6-0.2*t)+(1.7+0.2*t)*cos(0.9+k*0.75-2.2);(1.7+0.2*t)*sin(0.9+k*0.75-2.2) # claro | fala {t<0.7 ? "O sódio tem 1 elétron sobrando na última camada, o cloro precisa de 1." : "Os dois ficam com 8 na última camada. Cargas opostas se atraem."}
? Qual a fórmula do composto de Al³⁺ com O²⁻?
- Some zero de carga. :: 2(+3)+3(-2)=0
* Al₂O₃
! 2*3-3*2 = 0

## Ligação covalente
Dois não metais **dividem** pares de elétrons. Um par é ligação simples, dois é dupla, três é tripla. Quanto mais pares, mais curta e forte.
$ \text{H}\cdot+\cdot\text{H}\to\text{H}:\text{H}
% x 0.3;4 | y -5.2;4 | eixos Distância entre os átomos (Å);Energia (eV) | mover r;2.5;0.42;3.9;0.01;Distância;Å | curva 4.52*((1-exp(-1.94*(x-0.74)))^2-1) # azul; grosso | ponto r;min(4,4.52*((1-exp(-1.94*(r-0.74)))^2-1)) # ouro; grosso | vert 0.74 # laranja; tracejado; nome 0,74 Å | fala {abs(r-0.74)<0.06 ? "O ponto mais baixo: os dois átomos de hidrogênio ficam aqui." : r<0.74 ? "Perto demais: os núcleos se repelem." : r>2.2 ? "Longe: quase não se sentem." : "Os elétrons divididos puxam os dois núcleos."}
? Quantos pares de elétrons o N₂ divide?
- Cada N tem 5 e precisa de 3. :: \text N\equiv\text N
* Três pares, ligação tripla
! 8-5 = 3

## Estruturas de Lewis e regra do octeto
Desenhe os elétrons da última camada e arrume para que cada átomo fique com 8 (o hidrogênio com 2). O que não entra em ligação são pares livres.
$ \text{pares}=\frac{\text{soma dos elétrons de valência}}{2}
%% alcance 7 | cam 0.5;0.25 | escolha m;agua;Molécula;agua=Água,amonia=Amônia,metano=Metano,gascarbonico=Gás carbônico,nitrogenio=Nitrogênio,etileno=Etileno | mover e;1.5;0.8;2;0.05;Tamanho | mol m;e | fala {m=="agua" ? "Oxigênio: 2 ligações e 2 pares livres." : m=="amonia" ? "Nitrogênio: 3 ligações e 1 par livre." : m=="metano" ? "Carbono: 4 ligações e nenhum par livre." : m=="gascarbonico" ? "Duas ligações duplas." : m=="nitrogenio" ? "Uma ligação tripla." : "Ligação dupla entre os carbonos."}
? Quantos elétrons de valência tem o CO₂?
- Some. :: 4+2\cdot6
* 16, ou 8 pares
! 4+2*6 = 16

## Ligação metálica
Nos metais, os elétrons de fora ficam soltos num **mar** que une todos os átomos. Por isso metais conduzem, brilham e entortam sem quebrar.
$ \text{metal}=\text{íons}^{+}+\text{mar de }e^-
% x -5;5 | y -2.6;2.6 | eq | eixos nao | mover d;0;0;1;0.01;Empurrão na camada de cima | tempo t;0;6.2832;4 | cada i;-3;3 > cada j;-1;1 > circ i*1.3+(j==1 ? d*1.3 : 0);j*1.5;0.48 # azul; cheio; nome + | cada k;0;26 > ponto ((k*0.7548777+t/6.28319*(k%2==0 ? 1 : -1)+4)%1)*9.4-4.7;((k*0.5698403)%1)*4.6-2.3+0.15*sin(3*t+k) # ouro | fala {d<0.05 ? "Os elétrons passeiam entre os íons." : "A camada escorrega e o mar de elétrons continua colando tudo: o metal entorta em vez de quebrar."}
? Por que o cobre conduz eletricidade no estado sólido, e o sal não?
- No sal os elétrons estão presos. :: \text{Cu}:e^-\ \text{livres}
* Porque só o metal tem elétrons livres
`;
