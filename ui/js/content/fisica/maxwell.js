export default String.raw`
# Eletromagnetismo de Maxwell | avancado
> Quatro equações para toda a eletricidade, todo o magnetismo e toda a luz.

## As quatro equações
Cargas criam campo elétrico. Não há carga magnética. Campo magnético que muda cria campo elétrico. Corrente e campo elétrico que muda criam campo magnético.
$ \nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}\qquad\nabla\cdot\vec B=0
$ \nabla\times\vec E=-\frac{\partial\vec B}{\partial t}\qquad\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | escolha n;1;Equação;1=Gauss elétrica,2=Gauss magnética,3=Faraday,4=Ampère-Maxwell | tempo t;0;6.2832;5 | campo n==1 ? x/(x^2+y^2+0.2) : n==2 ? 3*x*y/(x^2+y^2+0.3)^2 : -y/(x^2+y^2+0.4)*(n==3 ? cos(t) : 1);n==1 ? y/(x^2+y^2+0.2) : n==2 ? (2*y^2-x^2)/(x^2+y^2+0.3)^2 : x/(x^2+y^2+0.4)*(n==3 ? cos(t) : 1) # azul | circ 0;0;0.3 # laranja; cheio; se n==1 | ret 0;0;0.5;0.9 # rosa; cheio; se n==2 | circ 0;0;0.45+0.25*sin(t) # verde; cheio; se n==3 | circ 0;0;0.3 # ouro; cheio; se n==4 | cada k;0;23 > ponto (0.4+3*((t/tau+(k%3)/3)%1))*cos(k*tau/12);(0.4+3*((t/tau+(k%3)/3)%1))*sin(k*tau/12) # ouro; fino; luz 1-((t/tau+(k%3)/3)%1); se n==1 | cada k;0;11 > ponto (k<6 ? 1 : -1)*(1.3+0.9*(k%2))*sin((k*tau/6+t)%tau/2)^3;(1.3+0.9*(k%2))*sin((k*tau/6+t)%tau/2)^2*cos((k*tau/6+t)%tau/2) # ouro; fino; se n==2 | cada k;0;7 > ponto 1.4*cos(k*tau/8+0.9*sin(t));1.4*sin(k*tau/8+0.9*sin(t)) # ouro; fino; se n==3 | cada k;0;11 > ponto (k<6 ? 0.9 : 1.7)*cos(k*tau/6+(k<6 ? 2 : 1)*t);(k<6 ? 0.9 : 1.7)*sin(k*tau/6+(k<6 ? 2 : 1)*t) # ouro; fino; se n==4 | fala {n==1 ? "O campo elétrico nasce nas cargas." : n==2 ? "O campo magnético nunca nasce nem acaba: as linhas se fecham." : n==3 ? "Quando o campo magnético no meio muda, um campo elétrico gira em volta." : "Em volta da corrente, o campo magnético gira."}
? Qual o fluxo elétrico por uma superfície fechada que envolve 8,85 nC?
- Gauss. :: \frac{8,85\cdot10^{-9}}{8,85\cdot10^{-12}}
* 1.000 N·m²/C
! 8.85e-9/8.85e-12 = 1000

## Ondas eletromagnéticas
Campo elétrico variando cria magnético, que variando cria elétrico, e a dupla viaja sozinha pelo vácuo. A velocidade calculada bateu com a da luz: a luz **é** uma onda eletromagnética.
$ c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=2,998\cdot10^8\ \text{m/s}
%% alcance 9 | cam -1.1;0.35 | tempo t;0;6.2832;3 | curva u;0;1.3*sin(2*u-t);-3.4;3.4;160 # laranja; grosso | curva u;1.3*sin(2*u-t);0;-3.4;3.4;160 # azul; grosso | cada k;0;17 > seta -3.4+k*0.4;0;0;-3.4+k*0.4;0;1.3*sin(2*(-3.4+k*0.4)-t) # laranja; fino | cada k;0;17 > seta -3.4+k*0.4;0;0;-3.4+k*0.4;1.3*sin(2*(-3.4+k*0.4)-t);0 # azul; fino | seta -3.8;0;0;4;0;0 # branco; nome direção | fala Laranja é o campo elétrico, azul é o magnético. Os dois oscilam juntos, em ângulo reto entre si e com o avanço.
? Calcule $\frac{1}{\sqrt{\mu_0\varepsilon_0}}$ com $\mu_0=1,2566\cdot10^{-6}$ e $\varepsilon_0=8,854\cdot10^{-12}$.
- Multiplique e tire a raiz. :: \frac{1}{\sqrt{1,1126\cdot10^{-17}}}
* $2,998\cdot10^8$ m/s
! 1/sqrt(1.2566e-6*8.854e-12) = 2.998e8

## Espectro eletromagnético
Rádio, micro-ondas, luz e raios X são a mesma coisa, com comprimentos diferentes. O olho enxerga só uma fresta, de 380 a 750 nanômetros.
$ E=hf=\frac{hc}{\lambda}
% x 370;790 | y -1.2;1.6 | razao 2.8 | eixos nao | mover l;550;380;780;1;Comprimento de onda;nm | espectro 380;780;-0.2;0.9 | seg l;-0.35;l;1.1 # branco; grosso | texto l;1.3;{l|0} nm # branco; grosso | cada k;0;8 > texto 400+45*k;-0.55;{400+45*k|0} # claro | fala Frequência {299792/l|0} THz e energia {1239.84/l|2} eV por fóton. {l<450 ? "Violeta: a mais energética das visíveis." : l<495 ? "Azul." : l<570 ? "Verde, onde o olho é mais sensível." : l<590 ? "Amarelo." : l<620 ? "Laranja." : "Vermelho."}
? Qual a energia de um fóton de 500 nm em eV?
- Use $hc=1240$ eV·nm. :: \frac{1240}{500}
* 2,48 eV
! 1240/500 = 2.48
`;
