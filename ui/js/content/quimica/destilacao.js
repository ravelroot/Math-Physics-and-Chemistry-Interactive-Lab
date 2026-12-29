export default String.raw`
# Misturas de líquidos e destilação | intermediario
> Como a cana vira álcool puro, ou quase.

## Lei de Raoult
Cada líquido contribui com vapor na proporção em que está na mistura. O vapor sai mais rico no que ferve mais fácil.
$ P=x_AP_A^\circ+x_BP_B^\circ,\qquad y_A=\frac{x_AP_A^\circ}{P}
% x 0;1 | y 0;1.4 | eixos Fração de benzeno;Pressão de vapor (atm) | mover x0;0.4;0.01;0.99;0.01;Fração no líquido | curva 1.34*x # azul; nome benzeno | curva 0.55*(1-x) # laranja; nome tolueno | curva 1.34*x+0.55*(1-x) # ouro; grosso; nome total | ponto x0;1.34*x0+0.55*(1-x0) # ouro; grosso | fala A 90 °C: líquido com {100*x0|0}% de benzeno solta vapor com {100*1.34*x0/(1.34*x0+0.55*(1-x0))|0}%.
? $P_A^\circ=0,8$, $P_B^\circ=0,4$ atm, $x_A=0,5$. Qual a pressão total?
- Some. :: 0,4+0,2
* 0,6 atm
! 0.5*0.8+0.5*0.4 = 0.6

## Destilação fracionada
Ferver e condensar várias vezes, andar por andar. Cada degrau enriquece mais um pouco.
$ y=\frac{\alpha x}{1+(\alpha-1)x}
% x 0;1 | y 0;1 | eq | eixos Fração no líquido;Fração no vapor | mover a;2.5;1.2;6;0.05;Volatilidade relativa | mover x0;0.15;0.05;0.6;0.01;Mistura inicial | tempo p;0;8;5;vez | curva a*x/(1+(a-1)*x);0;1 # azul; grosso | curva x;0;1 # claro | cada k;0;7 > seg iter(v,x0,k,a*v/(1+(a-1)*v));iter(v,x0,k,a*v/(1+(a-1)*v));iter(v,x0,k,a*v/(1+(a-1)*v));iter(v,x0,k+1,a*v/(1+(a-1)*v)) # laranja; grosso; se k<p | cada k;0;7 > seg iter(v,x0,k,a*v/(1+(a-1)*v));iter(v,x0,k+1,a*v/(1+(a-1)*v));iter(v,x0,k+1,a*v/(1+(a-1)*v));iter(v,x0,k+1,a*v/(1+(a-1)*v)) # laranja; grosso; se k<p | fala Depois de {floor(p)|0} andares: {100*iter(v,x0,floor(p),a*v/(1+(a-1)*v))|1}% puro. Quanto mais próximas as fervuras, mais andares.
? Com $\alpha=3$ e $x=0,25$, qual a fração no vapor?
- Aplique. :: \frac{0,75}{1,5}
* 0,5
! 3*0.25/(1+2*0.25) = 0.5

## Azeótropos
Álcool a 95,6% ferve como se fosse puro: líquido e vapor ficam iguais e a destilação empaca. Para passar disso, usa-se cal ou peneira molecular.
$ x=y\ \text{no azeótropo}
% x 0;1 | y 0;1 | eq | eixos Etanol no líquido (mol);Etanol no vapor (mol) | mover x0;0.3;0.02;0.98;0.01;Líquido | var g1;exp(1.69/(1+1.69*x0/(0.95*(1-x0)+0.00001))^2) | var g2;exp(0.95/(1+0.95*(1-x0)/(1.69*x0))^2) | curva x;0;1 # claro | curva x*exp(1.69/(1+1.69*x/(0.95*(1-x)+0.00001))^2)*2.29/(x*exp(1.69/(1+1.69*x/(0.95*(1-x)+0.00001))^2)*2.29+(1-x)*exp(0.95/(1+0.95*(1-x)/(1.69*x+0.00001))^2));0.001;0.999 # azul; grosso | vert 0.894 # rosa; tracejado; nome azeótropo | ponto x0;x0*g1*2.29/(x0*g1*2.29+(1-x0)*g2) # ouro; grosso; nome {x0*g1*2.29/(x0*g1*2.29+(1-x0)*g2)|2} | fala {x0<0.87 ? "O vapor é mais rico em álcool: destilar funciona." : x0<0.92 ? "Aqui líquido e vapor são iguais: empacou." : "Depois do azeótropo, o vapor sai até mais pobre."}
? Por que o álcool de farmácia comum não passa de 96%?
- Azeótropo com a água. :: x=y
* Porque a destilação para no azeótropo

## Regra das fases
Quantas coisas você pode mudar sem uma fase sumir? Gibbs contou: componentes, menos fases, mais dois.
$ F=C-P+2
% x -0.6;2.6 | y 0;4.6 | eixos nao | mover c;1;1;3;1;Componentes | mover p;2;1;3;1;Fases | barras n==0 ? c : n==1 ? p : n==2 ? c-p+2 : 0;0;2 # azul | texto 0;0.25;componentes # branco | texto 1;0.25;fases # branco | texto 2;0.25;liberdades # ouro; grosso | fala Liberdades: {c-p+2|0}. {c==1&&p==3 ? "Ponto triplo: temperatura e pressão fixas." : c==1&&p==2 ? "Fervendo: escolhida a pressão, a temperatura está decidida." : ""}
? Quantas liberdades tem água líquida com vapor?
- Aplique. :: 1-2+2
* 1
! 1-2+2 = 1
`;
