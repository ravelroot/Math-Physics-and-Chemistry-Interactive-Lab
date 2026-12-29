export default String.raw`
# Teoria de campos e a fronteira | avancado
> O que ainda não sabemos.

## Campos quânticos e diagramas de Feynman
Partícula é uma ondinha num campo que enche o universo. Os desenhos de **Feynman** são contas: cada vértice é um fator.
$ \alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac{1}{137}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;1;3 | seg -3.4;-1.8;-1.1;0 # azul; grosso | seg -1.1;0;-3.4;1.8 # azul; grosso | seg 3.4;-1.8;1.1;0 # azul; grosso | seg 1.1;0;3.4;1.8 # azul; grosso | curva 0.18*sin(14*x);-1.1;1.1 # ouro; grosso | ponto -1.1;0 # branco; grosso | ponto 1.1;0 # branco; grosso | ponto t<0.45 ? -3.4+2.3*t/0.45 : t<0.55 ? -1.1 : -1.1-2.3*(t-0.55)/0.45;t<0.45 ? -1.8+1.8*t/0.45 : t<0.55 ? 0 : 1.8*(t-0.55)/0.45 # laranja; grosso; nome e⁻ | ponto t<0.45 ? 3.4-2.3*t/0.45 : t<0.55 ? 1.1 : 1.1+2.3*(t-0.55)/0.45;t<0.45 ? -1.8+1.8*t/0.45 : t<0.55 ? 0 : 1.8*(t-0.55)/0.45 # laranja; grosso; nome e⁻ | texto 0;0.6;fóton # ouro | fala Dois elétrons se aproximam, trocam um fóton e se afastam: é a repulsão elétrica. O tempo corre de baixo para cima.
? Um diagrama com 4 vértices tem probabilidade proporcional a quê?
- Cada vértice vale $\sqrt\alpha$, e eleva-se ao quadrado. :: \alpha^4
* $\alpha^4$, cerca de $3\cdot10^{-9}$
! (1/137)^4 = 2.84e-9

## Higgs e quebra de simetria
O campo de Higgs tem forma de fundo de garrafa: o centro é instável e o universo escolheu um lugar no vale. Partículas ganham massa ao interagir com ele.
$ V(\phi)=-\mu^2|\phi|^2+\lambda|\phi|^4
%% alcance 6.4 | cam 0.7;0.45 | mover m;1.4;-0.8;2;0.05;Parâmetro μ² | tempo t;0;6.2832;5 | sup v*cos(u);v*sin(u);0.35*(-m*v^2+0.55*v^4)-0.2;0;tau;0;1.95;48;24 # azul | bola sqrt(max(0,m/1.1))*cos(t);sqrt(max(0,m/1.1))*sin(t);0.35*(-m*max(0,m/1.1)+0.55*max(0,m/1.1)^2)-0.2+0.13;0.13 # ouro | fala {m<=0 ? "Universo muito quente: um vale só, no centro. Nada tem massa." : "Esfriou: o centro virou morro. A bolinha caiu num ponto do vale, e a simetria se quebrou."}
? Onde fica o fundo do vale para $\mu^2=2$, $\lambda=1$?
- Derive em $|\phi|$. :: |\phi|=\sqrt{\frac{\mu^2}{2\lambda}}
* 1
! sqrt(2/(2*1)) = 1

## Unificação, cordas e gravidade quântica
Eletricidade e magnetismo viraram um só, depois a força fraca se juntou. Falta a gravidade. Cordas vibrando e espaço em pedacinhos são apostas ainda **sem prova**.
$ \ell_P=\sqrt{\frac{\hbar G}{c^3}}=1,6\cdot10^{-35}\ \text m
% x 2;18 | y 0;65 | eixos Energia (log GeV);Fraqueza da força (1/α) | mover s;0;0;1;0.01;Com supersimetria | curva 59-(s==0 ? 1.501 : 1.501+s*0.916)*(x-2) # azul; grosso; nome eletromagnética | curva 29.6+(1.16-s*1.527)*(x-2) # laranja; grosso; nome fraca | curva 8.5+(2.565-s*1.466)*(x-2) # rosa; grosso; nome forte | fala {s<0.05 ? "No Modelo Padrão as três quase se encontram." : s>0.95 ? "Com supersimetria se cruzam num ponto. Mas essas partículas nunca foram vistas." : "Mudando as partículas que existem, mudam as inclinações."}
? Calcule o comprimento de Planck com $\hbar=1,055\cdot10^{-34}$, $G=6,67\cdot10^{-11}$, $c=3\cdot10^8$.
- Raiz. :: \sqrt{2,6\cdot10^{-70}}
* $1,6\cdot10^{-35}$ m
! sqrt(1.055e-34*6.67e-11/(3e8)^3) = 1.614e-35
`;
