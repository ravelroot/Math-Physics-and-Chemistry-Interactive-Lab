export default String.raw`
# Mecânica analítica | avancado
> Em vez de forças, energia. Um princípio só para toda a mecânica.

## Princípio da mínima ação
Entre todos os caminhos possíveis, a natureza segue aquele em que a **ação** não muda com pequenos desvios. A parábola do lançamento é o caminho de menor ação.
$ S=\int L\,dt,\qquad L=T-V,\qquad\delta S=0
% x -0.2;2.2 | y -0.6;3.2 | eixos Tempo;Altura | mover e;0.5;-1.2;1.4;0.02;Desvio do caminho | curva 9.8/2*x*(2-x)/2.2;0;2 # azul; grosso; nome caminho real | curva 9.8/2*x*(2-x)/2.2+e*sin(pi*x/2);0;2 # laranja; nome caminho testado | ponto 0;0 # ouro; grosso | ponto 2;0 # ouro; grosso | fala A ação do caminho testado é {e^2*pi^2/8*1.0|3} maior que a do real. Só com desvio zero ela é mínima.
? Escreva a lagrangiana de uma bola de massa $m$ em queda.
- Cinética menos potencial. :: L=\frac{m\dot y^2}{2}-mgy
* $L=\frac{m\dot y^2}{2}-mgy$

## Equações de Euler-Lagrange
Escolha as coordenadas que quiser, escreva a energia e derive. As equações do movimento saem sozinhas, sem desenhar forças de vínculo.
$ \frac{d}{dt}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0
% x -4;4 | y -3.4;0.8 | eq | eixos nao | mover a;60;10;170;5;Ângulo inicial;° | tempo T;0.02;12;12 | seg -1;0;1;0 # claro; grosso | edo q,w;a*pi/180;0;w;-9.8/2.6*sin(q);12;2.6*sin(q);-2.6*cos(q) # escuro | edo q,w;a*pi/180;0;w;-9.8/2.6*sin(q);T;2.6*sin(q);-2.6*cos(q) # ouro; cheio | fala Com q sendo o ângulo, L = ½ml²q'² + mgl·cos q. Dela sai q'' = −(g/l)·sen q, válida até para {a|0}°.
? Aplique Euler-Lagrange a $L=\frac{m\dot x^2}{2}-\frac{kx^2}{2}$.
- Derivadas. :: \frac{\partial L}{\partial\dot x}=m\dot x,\quad\frac{\partial L}{\partial x}=-kx
* $m\ddot x=-kx$, a lei da mola

## Hamiltoniana e espaço de fase
Hamilton usa posição e momento. Cada estado é um ponto, e o movimento é um fluxo que nunca se cruza e conserva área. A mesma forma vale na mecânica quântica.
$ \dot q=\frac{\partial H}{\partial p},\qquad\dot p=-\frac{\partial H}{\partial q}
% x -7;7 | y -3.6;3.6 | eixos Ângulo;Momento | mover p0;1.4;0.2;3.2;0.05;Momento inicial | campo y;-sin(x) # escuro | implicita y^2/2-cos(x)-1 # rosa; tracejado | tempo T;0.05;14;9 | edo q,w;0;p0;w;-sin(q);T;q;w # ouro; cheio | fala {p0<1.98 ? "Dentro da curva rosa: o pêndulo balança, e o ponto anda em círculo." : p0<2.03 ? "Na divisa: subiria e demoraria para sempre no topo." : "Fora da curva rosa: o pêndulo dá voltas completas."}
? Qual a hamiltoniana de uma partícula livre?
- Só cinética, em função do momento. :: H=\frac{p^2}{2m}
* $\frac{p^2}{2m}$

## Simetria e teorema de Noether
Cada simetria contínua gera uma lei de conservação. As leis não mudam com o tempo: energia se conserva. Não mudam com o lugar: momento se conserva. Não mudam com a direção: momento angular se conserva.
$ \text{simetria}\iff\text{conservação}
% x -4;4 | y -2.2;2.2 | eq | eixos nao | escolha s;1;Simetria;1=No tempo,2=No espaço,3=Na rotação | tempo t;0;6.2832;4 | circ 0;0;1.3 # cinza; se s==3 | ponto 1.3*cos(t);1.3*sin(t) # ouro; grosso; se s==3 | seta 0;0;1.3*cos(t);1.3*sin(t) # azul; se s==3 | seg -4;0;4;0 # cinza; se s==2 | ponto -3.5+7*(t/6.2832);0 # ouro; grosso; se s==2 | seta -3.5+7*(t/6.2832);0;-2.7+7*(t/6.2832);0 # azul; grosso; se s==2 | curva 0.35*x^2-1.2;-3;3 # cinza; se s==1 | ponto 2.6*cos(t);0.35*(2.6*cos(t))^2-1.0 # ouro; grosso; se s==1 | fala {s==1 ? "O experimento dá o mesmo hoje e amanhã: a energia se conserva." : s==2 ? "O espaço é igual em toda parte: o momento se conserva." : "O espaço é igual em toda direção: o momento angular se conserva."}
? Um sistema é igual ao ser girado em volta de um eixo. O que se conserva?
- Noether. :: L_z
* O momento angular em torno desse eixo
`;
