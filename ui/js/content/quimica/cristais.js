export default String.raw`
# Sólidos cristalinos | intermediario
> A ordem perfeita por trás do sal, do gelo e do aço.

## Células unitárias
Um tijolinho que se repete em todas as direções. Cantos valem $\frac18$, faces $\frac12$, centro 1.
$ \text{cúbica: }1,\quad\text{CCC: }8\cdot\tfrac18+1=2,\quad\text{CFC: }8\cdot\tfrac18+6\cdot\tfrac12=4
%% alcance 8 | cam 0.6;0.35 | escolha r;cfc;Rede;cubica=Cúbica simples,ccc=Corpo centrado,cfc=Face centrada | mover n;1;1;3;1;Células | rede r;n | fala {r=="cubica" ? "1 átomo por célula, ocupa 52% do espaço. Só o polônio." : r=="ccc" ? "2 átomos, 68%. Ferro, tungstênio e cromo." : "4 átomos, 74%, o máximo possível. Cobre, ouro e alumínio."}
? Quantos átomos por célula tem a CFC?
- Cantos e faces. :: 8\cdot\frac18+6\cdot\frac12
* 4
! 8/8+6/2 = 4

## Densidade pela estrutura
Do tamanho da célula sai a densidade, e bate com a balança.
$ \rho=\frac{z\,M}{N_A\,a^3}
% x 2.5;6 | y 0;25 | eixos Aresta da célula (Å);Densidade (g/cm³) | mover a;3.61;2.8;5.9;0.01;Aresta;Å | mover M;63.5;20;200;0.5;Massa molar;g/mol | curva min(40,4*M/(6.022e23*(x*1e-8)^3)) # azul; grosso | ponto a;min(25,4*M/(6.022e23*(a*1e-8)^3)) # ouro; grosso; nome {4*M/(6.022e23*(a*1e-8)^3)|2} | fala Rede de face centrada com {M|1} g/mol e {a|2} Å. {abs(a-3.61)<0.02&&abs(M-63.5)<1 ? "É o cobre: 8,96 g/cm³." : ""}
? O ferro (CCC, 55,85 g/mol) tem $a=2,87$ Å. Qual a densidade?
- $z=2$. :: \frac{2\cdot55,85}{6,022\cdot10^{23}\cdot(2,87\cdot10^{-8})^3}
* 7,85 g/cm³
! 2*55.85/(6.022e23*(2.87e-8)^3) = 7.846

## Raios X e a lei de Bragg
Raio X tem o tamanho da distância entre átomos. Refletido em planos paralelos, só reforça em certos ângulos. Assim se descobriu a forma do DNA.
$ n\lambda=2d\,\operatorname{sen}\theta
% x -5;5 | y -2.4;2.6 | eq | eixos nao | mover a;30;10;70;0.5;Ângulo;° | mover d;1.5;0.8;2;0.05;Distância entre planos | cada k;-6;6 > ponto k*0.8;0 # azul; grosso | cada k;-6;6 > ponto k*0.8;-d # azul; grosso | seta -3*cosd(a);3*sind(a);0;0 # laranja; grosso | seta 0;0;3*cosd(a);3*sind(a) # laranja; grosso | seta -3*cosd(a);3*sind(a)-d;0;-d # ouro; grosso | seta 0;-d;3*cosd(a);3*sind(a)-d # ouro; grosso | var n;2*d*sind(a)/0.75 | texto 0;2.3;caminho extra: {n|2} ondas # cor abs(n-round(n))<0.06 ? "verde" : "claro"; grosso | fala {abs(n-round(n))<0.06 ? "Número inteiro: as ondas se somam e aparece um ponto brilhante." : "Não é inteiro: as ondas se apagam."}
? Com $\lambda=1,54$ Å e $\theta=22,2°$ na 1ª ordem, qual a distância entre planos?
- Isole $d$. :: \frac{1,54}{2\operatorname{sen}22,2°}
* 2,04 Å
! 1.54/(2*sind(22.2)) = 2.038

## Outras redes: sal, diamante e gelo
O sal alterna cargas. O diamante prende em quatro direções. O gelo deixa buracos e por isso **flutua**, e os peixes sobrevivem embaixo.
$ \rho_{\text{gelo}}=0,917<\rho_{\text{água}}=1,000
%% alcance 9.6 | cam 0.6;0.35 | escolha r;sal;Rede;sal=Sal,diamante=Diamante,gelo=Gelo,silicio=Silício | mover n;2;1;3;1;Tamanho | rede r;n | fala {r=="sal" ? "Cada íon tem 6 vizinhos de carga oposta." : r=="diamante" ? "Cada carbono tem 4 vizinhos." : r=="gelo" ? "Canais vazios entre as moléculas." : "Mesma rede do diamante. Base dos chips."}
? Quanto cresce a água ao congelar?
- Inverso das densidades. :: \frac{1}{0,917}-1
* 9%
! 1/0.917-1 = 0.0905
`;
