export default String.raw`
# Ponto, reta e ângulos | basico
> Euclides começou com cinco regras simples e construiu toda a geometria. Aqui estão os tijolos.

## Ponto, reta e plano
O ponto tem só posição. A reta tem só comprimento e não acaba. O plano se estende para todos os lados. São ideias sem definição, das quais todas as outras dependem.
Por **dois pontos** passa uma única reta. Por **três pontos** fora de uma reta passa um único plano: por isso o tripé nunca balança.
$ A\ne B\ \Rightarrow\ \exists!\,r:\ A\in r,\ B\in r
%% alcance 7 | cam 0.8;0.4 | mover z;0.8;-1.4;1.4;0.05;Altura do terceiro ponto | poli -2.6;-1.6;z*0-0.9*z;2.6;-1.6;-0.3*z;2.6;2;1.1*z;-2.6;2;0.5*z # azul; luz 0.35 | ponto -1.5;-1;-0.5*z*0 # ouro; nome A | ponto 1.6;-0.9;0 # ouro; nome B | ponto 0.4;1.4;z # laranja; nome C | seg -1.5;-1;0;1.6;-0.9;0 # ouro | fala Subir ou descer o ponto C inclina o plano, mas os três pontos sempre cabem em um só.
? Quantas retas passam por pares de 5 pontos, sem 3 alinhados?
- Cada par define uma reta. :: \binom52=10
* 10
! comb(5,2) = 10

## Ângulos
Um ângulo mede a abertura entre duas semirretas, e não o comprimento delas. Agudo é menor que 90°, reto é 90°, obtuso passa de 90°, raso é 180°.
Ângulos **complementares** somam 90°. **Suplementares** somam 180°.
$ \alpha+\beta=90°\ \text{(complementares)},\quad\alpha+\beta=180°\ \text{(suplementares)}
% x -3;3 | y -0.6;1.9 | eq | eixos nao | mover t;50;5;175;1;Abertura;° | fatia 0;0;0.7;0;t*pi/180 # ouro; nome {t|0}° | fatia 0;0;0.5;t*pi/180;pi # azul; nome {180-t|0}° | seta 0;0;2.2;0 # branco | seta 0;0;2.2*cosd(t);2.2*sind(t) # laranja; grosso | seg -2.2;0;0;0 # cinza | fala {t<89.5 ? "Agudo." : t<90.5 ? "Reto." : "Obtuso."} O suplemento mede {180-t|0}°. {t<90 ? "O complemento mede" : "Não tem complemento, pois passa de 90° em"} {t<90 ? 90-t : t-90|0}°.
? O suplemento de um ângulo é o triplo dele. Quanto mede?
- Monte a equação. :: 180-x=3x
* 45°
! 180-45 = 3*45

## Paralelas e transversal
Uma reta que corta duas paralelas forma só duas medidas de ângulo. Correspondentes são iguais, alternos são iguais, colaterais somam 180°.
$ r\parallel s\Rightarrow\alpha=\beta\ \text{(alternos internos)}
% x -4;4 | y -1.9;1.9 | eq | eixos nao | mover t;60;25;155;1;Inclinação da transversal;° | seg -4;0.8;4;0.8 # azul; grosso | seg -4;-0.8;4;-0.8 # azul; grosso | seg -3*cosd(t)/sind(t);-3;3*cosd(t)/sind(t);3 # laranja; grosso | var a;0.8*cosd(t)/sind(t) | fatia a;0.8;0.45;0;t*pi/180 # ouro; nome {t|0}° | fatia a;0.8;0.45;pi;pi+t*pi/180 # ouro | fatia -a;-0.8;0.45;0;t*pi/180 # ouro; nome {t|0}° | fatia -a;-0.8;0.45;pi;pi+t*pi/180 # ouro | arco a;0.8;0.35;t*pi/180;pi # rosa; nome {180-t|0}° | arco -a;-0.8;0.35;t*pi/180;pi # rosa; nome {180-t|0}° | fala Os quatro ângulos amarelos medem {t|0}° e os quatro rosas medem {180-t|0}°.
? Duas paralelas são cortadas por uma transversal. Dois colaterais internos medem $2x+10$ e $3x$. Quanto vale $x$?
- Colaterais somam 180°. :: 5x+10=180
* 34°
! 2*34+10+3*34 = 180

## Lugares geométricos e construções
**Mediatriz** é o conjunto dos pontos à mesma distância de duas pontas. **Bissetriz** é o dos pontos à mesma distância de dois lados. Com régua e compasso, dois arcos iguais bastam para traçar.
$ PA=PB\iff P\in\text{mediatriz de }AB
% x -3.6;3.6 | y -1.9;1.9 | eq | eixos nao | atos p;2.2;Dado o segmento AB.;Compasso em A, com abertura maior que a metade.;Mesma abertura, agora com centro em B.;Os arcos se cruzam em dois pontos. Ligue-os.;A reta corta AB no meio, em ângulo reto. | seg -1.4;0;1.4;0 # branco; grosso | ponto -1.4;0 # azul; nome A | ponto 1.4;0 # azul; nome B | arco -1.4;0;2;-1*clamp(p-1,0,1);1*clamp(p-1,0,1) # laranja; se p>=1 | arco 1.4;0;2;pi-1*clamp(p-2,0,1);pi+1*clamp(p-2,0,1) # rosa; se p>=2 | ponto 0;1.428 # ouro; se p>=3 | ponto 0;-1.428 # ouro; se p>=3 | seg 0;-1.8*clamp(p-3,0,1);0;1.8*clamp(p-3,0,1) # ouro; grosso; se p>=3 | poli 0;0;0.2;0;0.2;0.2;0;0.2 # ouro; se p>=4
? Um ponto está a 5 cm de A e a 5 cm de B. Onde ele fica em relação ao segmento AB?
- Distâncias iguais. :: PA=PB=5
* Na mediatriz de AB
`;
