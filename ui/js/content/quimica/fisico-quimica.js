export default String.raw`
# Físico-química avançada | avancado
> As leis que mandam em toda transformação.

## Diagrama de fases
Mostra que estado vence em cada pressão e temperatura. No **ponto triplo** os três convivem. Depois do **ponto crítico**, líquido e gás viram uma coisa só, usada para tirar a cafeína do café.
$ \frac{dP}{dT}=\frac{\Delta H}{T\,\Delta V}
% x -100;120 | y 0;100 | eixos Temperatura (°C);Pressão do CO₂ (atm) | mover T;25;-95;115;1;Temperatura;°C | mover P;1;0;98;0.5;Pressão;atm | curva 5.11*exp(3027*(1/216.6-1/(x+273.15)));-100;-56.6 # rosa; grosso | curva 5.11*exp(2020*(1/216.6-1/(x+273.15)));-56.6;31 # azul; grosso | curva 5.11+48*(x+56.6);-56.6;-54.5 # laranja; grosso | ponto -56.6;5.11 # ouro; nome ponto triplo | ponto 31;72.9 # ouro; nome ponto crítico | ponto T;P # branco; grosso | fala {T>31&&P>72.9 ? "Fluido supercrítico." : T<-56.6 ? (P>5.11*exp(3027*(1/216.6-1/(T+273.15))) ? "Sólido: gelo-seco." : "Gás.") : (P>5.11*exp(2020*(1/216.6-1/(min(31,T)+273.15))) ? "Líquido." : "Gás.")} A 1 atm o gelo-seco passa direto para gás, a −78 °C.
? Por que o gelo-seco não molha?
- A 1 atm está abaixo do ponto triplo. :: 1<5,11\ \text{atm}
* Porque vai direto de sólido a gás

## Energia livre e equilíbrio
$\Delta G^\circ$ e $K$ são a mesma informação. A mistura desce até o fundo do vale e para.
$ \Delta G^\circ=-RT\ln K
% x 0;1 | y -8;8 | eixos Fração de produto;Energia livre (kJ/mol) | mover g;-2;-7;7;0.1;ΔG° da reação;kJ/mol | mover a;0.2;0.01;0.99;0.01;Mistura atual | var r;8.314*0.298 | curva g*x+r*(x*ln(max(0.00001,x))+(1-x)*ln(max(0.00001,1-x))) # azul; grosso | ponto a;g*a+r*(a*ln(a)+(1-a)*ln(1-a)) # laranja; grosso | ponto 1/(1+exp(g/r));-r*ln(1+exp(-g/r)) # ouro; grosso; nome equilíbrio | fala K = {exp(-g/r)|2}. No equilíbrio, {100/(1+exp(g/r))|1}% é produto. {a<1/(1+exp(g/r))-0.02 ? "Agora a reação avança." : a>1/(1+exp(g/r))+0.02 ? "Agora ela recua." : "Está no fundo do vale."}
? Qual o K a 298 K se $\Delta G^\circ=-11,4$ kJ/mol?
- Aplique. :: e^{11400/(8,314\cdot298)}
* 100
! exp(11400/(8.314*298)) = 99.6

## Superfícies, coloides e adsorção
**Coloide** é a mistura entre solução e suspensão: leite, neblina, gelatina, tinta. Espalha a luz (efeito Tyndall). O carvão ativado agarra moléculas na superfície: 1 g tem a área de um campo de futebol inteiro em alguns casos.
$ \theta=\frac{KP}{1+KP}
% x 0;10 | y 0;1.1 | eixos Pressão do gás;Superfície ocupada | mover K;1;0.1;5;0.05;Força da adsorção | mover P;2;0;9.8;0.1;Pressão | curva K*x/(1+K*x) # azul; grosso | horiz 1 # cinza; tracejado | ponto P;K*P/(1+K*P) # ouro; grosso; nome {100*K*P/(1+K*P)|0}% | fala Isoterma de Langmuir: cada vaga aceita uma molécula. Quando enchem todas, mais pressão não adianta.
? Se $K=0,5$ atm⁻¹, a que pressão metade da superfície fica ocupada?
- $\theta=\frac12$ quando $KP=1$. :: \frac{1}{0,5}
* 2 atm
! 1/0.5 = 2
`;
