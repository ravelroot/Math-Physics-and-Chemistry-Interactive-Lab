export default String.raw`
# Forma das moléculas e forças | intermediario
> A forma decide o cheiro, o sabor, o ponto de fervura e se um remédio funciona.

## Geometria molecular
Os pares de elétrons se repelem e ficam o mais longe possível uns dos outros. Conte as ligações e os pares livres do átomo central, e a forma aparece.
$ \text{linear }180°,\ \text{trigonal }120°,\ \text{tetraédrica }109,5°,\ \text{octaédrica }90°
%% alcance 7 | cam 0.6;0.3 | escolha m;metano;Molécula;becl2=BeCl₂ linear,bf3=BF₃ trigonal,metano=CH₄ tetraédrica,amonia=NH₃ pirâmide,agua=H₂O angular,pcl5=PCl₅ bipirâmide,sf6=SF₆ octaédrica,sf4=SF₄ gangorra,clf3=ClF₃ em T,xef4=XeF₄ quadrada,brf5=BrF₅ pirâmide quadrada | mover e;1.4;0.8;1.9;0.05;Tamanho | mol m;e | fala {m=="agua" ? "Dois pares livres empurram as ligações: 104,5°." : m=="amonia" ? "Um par livre empurra: 107°." : m=="metano" ? "Quatro ligações iguais: 109,5°." : "Os pares se afastam o máximo que conseguem."}
? Qual a geometria do SO₂, com 2 ligações e 1 par livre?
- Três direções, uma sem átomo. :: \text{angular, perto de }120°
* Angular

## Polaridade
Se os puxões se cancelam, a molécula é **apolar**. Se sobra um lado negativo, é **polar**. Semelhante dissolve semelhante: por isso óleo e água não se misturam.
$ \vec\mu=\sum\vec\mu_i
% x -4;4 | y -2.4;2.4 | eq | eixos nao | mover a;104.5;60;180;0.5;Ângulo entre as ligações;° | circ 0;0.4;0.6 # rosa; cheio; nome O | circ 1.9*sind(a/2);0.4-1.9*cosd(a/2);0.42 # branco; cheio; luz 0.5; nome H | circ -1.9*sind(a/2);0.4-1.9*cosd(a/2);0.42 # branco; cheio; luz 0.5; nome H | seta 1.4*sind(a/2);0.4-1.4*cosd(a/2);0.7*sind(a/2);0.4-0.7*cosd(a/2) # azul | seta -1.4*sind(a/2);0.4-1.4*cosd(a/2);-0.7*sind(a/2);0.4-0.7*cosd(a/2) # azul | seta 0;1.1;0;1.1+1.4*cosd(a/2) # ouro; grosso; se a<178 | fala {a>178 ? "Reta: os dois puxões se cancelam e a molécula seria apolar." : abs(a-104.5)<1.5 ? "O ângulo real da água, 104,5°: sobra uma seta forte, e a molécula é polar." : "A seta dourada é a soma dos dois puxões."}
? O CO₂ tem ligações polares. A molécula é polar?
- É reta, e as setas se cancelam. :: \vec\mu_1+\vec\mu_2=0
* Não

## Forças entre moléculas
**Ligação de hidrogênio** (H com F, O ou N) é a mais forte, depois **dipolo-dipolo**, depois **London**. Mais força, mais difícil ferver.
~ Sem a ligação de hidrogênio, a água ferveria a −80 °C e não haveria oceanos.
$ E_{\text{H}}>E_{\text{dipolo}}>E_{\text{London}}
% x 1.4;5.6 | y -110;125 | eixos base;Período do elemento;Ponto de fervura (°C) | mover p;2;2;5;1;Período | poli 0;0;0;0;0;0 # escuro; se p<0 | seg 2;100;3;-60 # azul; grosso | seg 3;-60;4;-41 # azul; grosso | seg 4;-41;5;-2 # azul; grosso | seg 2;-80;3;-60 # cinza; tracejado | ponto 2;100 # azul; nome H₂O | ponto 3;-60 # azul; nome H₂S | ponto 4;-41 # azul; nome H₂Se | ponto 5;-2 # azul; nome H₂Te | ponto 2;-80 # rosa; nome prevista sem ligação de H | ponto p;p==2 ? 100 : p==3 ? -60 : p==4 ? -41 : -2 # ouro; grosso | fala {p==2 ? "A água foge da tendência em 180 graus, por causa das ligações de hidrogênio." : "Aqui a massa manda: maior molécula, mais força de London, ferve mais alto."}
? Qual ferve a temperatura maior: etanol (C₂H₆O) ou éter metílico (C₂H₆O)?
- Só o etanol tem O—H. :: 78\ °\text C>-24\ °\text C
* O etanol

## Hibridização
O carbono mistura seus orbitais para fazer ligações iguais: **sp³** com quatro (tetraedro), **sp²** com três (plano, dupla), **sp** com duas (reta, tripla).
$ s+p+p+p\to4\,sp^3
%% alcance 7 | cam 0.6;0.35 | escolha m;etano;Molécula;etano=Etano sp³,etileno=Etileno sp²,acetileno=Acetileno sp | mover e;1.4;0.8;2;0.05;Tamanho | mol m;e | fala {m=="etano" ? "sp³: 109,5°, ligação simples de 1,54 Å que gira livre." : m=="etileno" ? "sp²: 120°, tudo num plano, dupla de 1,34 Å que não gira." : "sp: 180°, tripla de 1,20 Å."}
? Qual a hibridização dos carbonos do benzeno?
- Cada um liga a 3 átomos num plano. :: 120°
* sp²
`;
