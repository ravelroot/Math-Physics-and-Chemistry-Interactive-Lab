export default String.raw`
# Mecânica quântica avançada | avancado
> O átomo por dentro e a prova de que o mundo é estranho.

## Oscilador harmônico quântico
Nem no zero absoluto a partícula para: sobra a **energia de ponto zero**. Os degraus são todos iguais. Serve para moléculas, luz e campos.
$ E_n=\left(n+\tfrac12\right)\hbar\omega
% x -5;5 | y 0;6.4 | eixos nao | mover n;2;0;4;1;Nível n | tempo t;0;6.2832;3 | curva x^2/2;-3.6;3.6 # claro; grosso | cada k;0;4 > seg -sqrt(2*(k+0.5));k+0.5;sqrt(2*(k+0.5));k+0.5 # escuro | curva n+0.5+0.75*cos(t)*exp(-x^2/2)*(n==0 ? 1 : n==1 ? 1.4142*x : n==2 ? (2*x^2-1)/1.4142 : n==3 ? (2*x^3-3*x)/1.732 : (4*x^4-12*x^2+3)/4.899) # azul; grosso | curva n+0.5+0.9*exp(-x^2)*(n==0 ? 1 : n==1 ? 1.4142*x : n==2 ? (2*x^2-1)/1.4142 : n==3 ? (2*x^3-3*x)/1.732 : (4*x^4-12*x^2+3)/4.899)^2 # laranja | fala Azul é a onda, laranja a chance de achar. A partícula escapa um pouco além da parede do vale: impossível na física clássica.
? Um oscilador tem $\hbar\omega=0,2$ eV. Qual a energia do nível 3?
- $n+\frac12$. :: 3,5\cdot0,2
* 0,7 eV
! 3.5*0.2 = 0.7

## Átomo de hidrogênio
Resolver Schrödinger no átomo dá três números: $n$ (energia), $\ell$ (forma) e $m$ (direção). Daí sai a tabela periódica inteira.
$ E_n=-\frac{13,6}{n^2}\ \text{eV},\qquad\ell<n,\ |m|\le\ell
%% alcance 6.4 | cam 0.7;0.3 | escolha l;1;Forma ℓ;0=s,1=p,2=d,3=f | mover m;0;0;3;1;Número m | var q;min(m,l) | sup 1.9*abs(l==0 ? 0.6 : l==1 ? (q==0 ? sin(v) : cos(v)) : l==2 ? (q==0 ? (3*sin(v)^2-1)/2 : q==1 ? 2*sin(v)*cos(v)*0.9 : cos(v)^2) : (q==0 ? (5*sin(v)^3-3*sin(v))/2 : q==1 ? cos(v)*(5*sin(v)^2-1)*0.55 : q==2 ? cos(v)^2*sin(v)*2.3 : cos(v)^3))*abs(cos(q*u))*cos(v)*cos(u);1.9*abs(l==0 ? 0.6 : l==1 ? (q==0 ? sin(v) : cos(v)) : l==2 ? (q==0 ? (3*sin(v)^2-1)/2 : q==1 ? 2*sin(v)*cos(v)*0.9 : cos(v)^2) : (q==0 ? (5*sin(v)^3-3*sin(v))/2 : q==1 ? cos(v)*(5*sin(v)^2-1)*0.55 : q==2 ? cos(v)^2*sin(v)*2.3 : cos(v)^3))*abs(cos(q*u))*cos(v)*sin(u);1.9*abs(l==0 ? 0.6 : l==1 ? (q==0 ? sin(v) : cos(v)) : l==2 ? (q==0 ? (3*sin(v)^2-1)/2 : q==1 ? 2*sin(v)*cos(v)*0.9 : cos(v)^2) : (q==0 ? (5*sin(v)^3-3*sin(v))/2 : q==1 ? cos(v)*(5*sin(v)^2-1)*0.55 : q==2 ? cos(v)^2*sin(v)*2.3 : cos(v)^3))*abs(cos(q*u))*sin(v);0;tau;-pi/2;pi/2;72;48 # laranja | fala ℓ = {l|0}, m = {q|0}. Há {2*l+1|0} direções possíveis para esta forma, cada uma com 2 elétrons de spins opostos.
? Quantos estados tem $n=4$, contando o spin?
- $2n^2$. :: 2\cdot16
* 32
! 2*4^2 = 32

## Operadores e incerteza
Medir é aplicar um operador. Se a ordem importa, as duas grandezas não podem ser exatas ao mesmo tempo.
$ [\hat x,\hat p]=i\hbar,\qquad\Delta A\,\Delta B\ge\frac{|\langle[\hat A,\hat B]\rangle|}{2}
% x -5;5 | y -0.2;1.7 | eixos nao | mover s;0.8;0.35;2;0.02;Largura da posição | tempo t;0;4;5 | curva 1.2*0.5/s*exp(-x^2/(2*s^2)) # cinza; tracejado; nome no começo | curva 1.2*0.5/(s*sqrt(1+(t/(2*s^2))^2))*exp(-x^2/(2*s^2*(1+(t/(2*s^2))^2))) # azul; grosso; nome agora | fala Largura de {s|2} para {s*sqrt(1+(t/(2*s^2))^2)|2}. {s<0.6 ? "Muito apertada no começo: a velocidade é incerta e ela se espalha rápido." : "Mais larga: espalha devagar."}
? Um elétron preso em 0,1 nm tem que incerteza mínima no momento? ($\hbar=1,05\cdot10^{-34}$)
- Heisenberg. :: \frac{1,05\cdot10^{-34}}{2\cdot10^{-10}}
* $5,3\cdot10^{-25}$ kg·m/s
! 1.05e-34/(2*1e-10) = 5.25e-25

## Emaranhamento e desigualdade de Bell
Dois fótons gêmeos respondem combinados, não importa a distância. Bell mostrou que nenhuma "resposta escondida" combinada antes explica. Medido, confirmado, Nobel de 2022.
$ |S|\le2\ \text{(clássico)},\qquad S_{\text{quântico}}=2\sqrt2
% x 0;90 | y -1.1;1.1 | eixos Ângulo entre os filtros (°);Combinação das respostas | mover a;22.5;0;90;0.5;Ângulo;° | curva cosd(2*x) # azul; grosso; nome quântica | curva 1-x/45 # laranja; tracejado; nome melhor teoria escondida | ponto a;cosd(2*a) # ouro; grosso | fala A {a|1}°: quântica {cosd(2*a)|3}, clássica {1-a/45|3}. A maior diferença está perto de 20° e 70°. O teste S dá {3*cosd(2*a)-cosd(6*a)|2}, e o limite clássico é 2.
? Calcule $S=3\cos2\theta-\cos6\theta$ em $\theta=22,5°$.
- $\cos45°$ e $\cos135°$. :: 3\cdot0,707+0,707
* 2,83, maior que 2
! 3*cosd(45)-cosd(135) = 2.828
`;
