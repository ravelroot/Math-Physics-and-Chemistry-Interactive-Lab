export default String.raw`
# Química orgânica: cadeias e hidrocarbonetos | intermediario
> O carbono faz quatro ligações e, com isso, a vida.

## Cadeias carbônicas
Cadeias podem ser abertas, fechadas, retas, ramificadas, só com simples (**saturadas**) ou com duplas e triplas (**insaturadas**).
$ \text C:\ 4\ \text{ligações sempre}
%% alcance 8 | cam 0.5;0.35 | escolha m;butano;Cadeia;butano=Butano reta,isobutano=Isobutano ramificada,ciclohexano=Ciclohexano fechada,etileno=Etileno insaturada,octano=Octano longa | mover e;1.1;0.6;1.6;0.05;Tamanho | mol m;m=="octano" ? 0.8*e : e | fala {m=="butano" ? "C₄H₁₀, aberta e reta." : m=="isobutano" ? "C₄H₁₀ também, mas ramificada." : m=="ciclohexano" ? "C₆H₁₂, anel em forma de cadeira." : m=="etileno" ? "C₂H₄, com uma dupla." : "C₈H₁₈, da gasolina."}
? Quantos hidrogênios tem um alcano de 7 carbonos?
- $2n+2$. :: 2\cdot7+2
* 16
! 2*7+2 = 16

## Nomes dos compostos
Prefixo diz quantos carbonos (met, et, prop, but, pent, hex), o meio diz as ligações (an, en, in) e o fim diz a função (o para hidrocarboneto, ol para álcool, al, ona, oico).
$ \text{prefixo}+\text{infixo}+\text{sufixo}
% x -1;9 | y -2.4;2.6 | eq | eixos nao | mover n;4;1;8;1;Carbonos | escolha i;1;Ligação;1=Simples,2=Dupla,3=Tripla | escolha f;0;Função;0=Hidrocarboneto,1=Álcool | cada k;1;8 > seg k-1;0.35*(k%2*2-1);k;-0.35*(k%2*2-1) # claro; grosso; se k<n | cada k;1;3 > seg 0;0.35+0.16*(k-1)-0.0;1;-0.35+0.16*(k-1) # laranja; se k<=i&&k>1&&n>1 | cada k;1;8 > ponto k-1;0.35*(k%2*2-1) # azul; grosso; se k<=n | texto n-0.35;0.35*(n%2*2-1)+0.1;OH # rosa; grosso; se f==1 | texto 4;1.9;{n==1 ? "met" : n==2 ? "et" : n==3 ? "prop" : n==4 ? "but" : n==5 ? "pent" : n==6 ? "hex" : n==7 ? "hept" : "oct"}{n==1 ? "an" : i==1 ? "an" : i==2 ? "en" : "in"}{f==1 ? "ol" : "o"} # ouro; grosso | fala Cada bolinha é um carbono. Fórmula: C{n|0}H{2*n+2-(n>1 ? 2*(i-1) : 0)|0}{f==1 ? "O" : ""}.
? Qual o nome de CH₃–CH₂–CH=CH₂?
- 4 carbonos, uma dupla na ponta. :: \text{but}+\text{1-en}+\text o
* But-1-eno

## Petróleo e combustíveis
Mistura de hidrocarbonetos. Cadeia curta é gás, média é líquida, longa é asfalto. **Octanagem** mede a resistência a explodir antes da hora.
$ \text C_nH_{2n+2}+\frac{3n+1}{2}\text O_2\to n\,\text{CO}_2+(n+1)\,\text H_2\text O
% x 0;20 | y -180;350 | eixos Carbonos na cadeia;Ponto de fervura (°C) | mover n;8;1;19;1;Carbonos | curva 745.42*log(x+4.4)-689.4;1;20 # azul; grosso | horiz 25 # cinza; tracejado; nome ambiente | ponto n;745.42*log(n+4.4)-689.4 # ouro; grosso; nome {745.42*log(n+4.4)-689.4|0} °C | fala {n<=4 ? "Gás: cozinha e isqueiro." : n<=10 ? "Líquido leve: gasolina." : n<=15 ? "Querosene, de avião." : "Diesel e óleo."} Curva dos alcanos retos.
? Quantos mols de O₂ queimam 1 mol de octano?
- $n=8$. :: \frac{3\cdot8+1}{2}
* 12,5
! (3*8+1)/2 = 12.5

## Benzeno e aromáticos
Seis carbonos em anel com elétrons que circulam por todos. É mais estável do que três duplas comuns. Está em plásticos, remédios e corantes.
$ \text C_6\text H_6
%% alcance 7.8 | cam 0.4;0.75 | mover n;0.75;0;1;0.01;Nuvem de elétrons | tempo t;0;6.2832;4 | mol benzeno;1.15 | sup (1.6+0.32*cos(v))*cos(u);(1.6+0.32*cos(v))*sin(u);0.75+0.18*sin(v);0;tau;0;tau;40;10 # azul; luz 0.5*n | sup (1.6+0.32*cos(v))*cos(u);(1.6+0.32*cos(v))*sin(u);-0.75+0.18*sin(v);0;tau;0;tau;40;10 # azul; luz 0.5*n | cada k;0;2 > bola 1.6*cos(t+k*tau/3);1.6*sin(t+k*tau/3);0.75;0.1 # ouro | fala As duas nuvens em forma de anel são os 6 elétrons π compartilhados. Todas as ligações têm 1,39 Å.
? Por que o benzeno não faz adição com facilidade?
- Perderia a estabilidade do anel. :: \approx150\ \text{kJ/mol}
* Porque o anel aromático é muito estável
`;
