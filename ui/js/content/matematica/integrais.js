export default String.raw`
# Integrais | avancado
> Somar infinitos pedacinhos. É como se calcula área, volume, trabalho e carga.

## Integral como área
Corte a região em faixas finas e some os retângulos. Quanto mais finas, menor o erro. No limite, a soma vira a área exata.
$ \int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{k=1}^{n}f(x_k)\,\Delta x
% x -0.5;5.5 | y -0.5;4.5 | mover n;6;1;60;1;Retângulos | riemann 0.3*x*(5-x)+1.2;0.5;5;n;0 # ouro | curva 0.3*x*(5-x)+1.2 # azul | var S;sum(k,0,n-1,(0.3*(0.5+k*4.5/n)*(4.5-k*4.5/n)+1.2)*4.5/n) | var A;integral(x,0.5,5,0.3*x*(5-x)+1.2) | fala Com {n|0} retângulos, a soma dá {S|3}. A área exata é {A|3}. Erro de {abs(S-A)|3}.
? Estime $\int_0^2x^2dx$ com 4 retângulos pela direita.
- Largura $0,5$. Some as alturas. :: 0,5\,(0,25+1+2,25+4)=3,75
- Compare com o exato. :: \frac{8}{3}\approx2,667
* 3,75, um exagero que some com mais retângulos
! 0.5*(0.25+1+2.25+4) = 3.75

## Teorema fundamental do cálculo
Derivar e integrar são operações inversas. Para achar a área basta uma função $F$ cuja derivada seja $f$, e subtrair as pontas.
$ \int_a^bf(x)\,dx=F(b)-F(a),\quad F'=f
% x -0.3;6.6 | y -1.5;6.5 | mover b;2;0;6.28;0.02;Limite b | curva 1+sin(x) # azul; nome f | area 1+sin(x);0;b # azul | curva x+1-cos(x);0;6.6 # ouro; nome área acumulada F | ponto b;b+1-cos(b) # ouro; nome {b+1-cos(b)|2} | seg b;0;b;1+sin(b) # laranja; grosso | fala A área até {b|2} é {b+1-cos(b)|3}. Ela cresce na velocidade {1+sin(b)|3}, que é a altura da curva naquele ponto.
? Calcule $\int_1^3(2x+1)\,dx$.
- Ache a primitiva. :: F(x)=x^2+x
- Subtraia as pontas. :: 12-2=10
* 10
! integral(x,1,3,2*x+1) = 10

## Técnicas de integração
**Substituição** desfaz a regra da cadeia. **Partes** desfaz a do produto. **Frações parciais** quebram divisões de polinômios em pedaços simples.
$ \int f(g(x))\,g'(x)\,dx=\int f(u)\,du
$ \int u\,dv=uv-\int v\,du
% x -0.5;5 | y -0.5;1.6 | mover b;2;0.1;4.8;0.05;Limite b | curva 2*x*exp(-x^2) # azul; nome 2x · e elevado a −x² | area 2*x*exp(-x^2);0;b # azul | curva 1-exp(-x^2);0;5 # ouro; nome primitiva | ponto b;1-exp(-b^2) # ouro; nome {1-exp(-b^2)|3} | fala Com u = x², a integral vira a de e elevado a −u. Até b = {b|2} a área é {1-exp(-b^2)|4}.
? Calcule $\int x\,e^x\,dx$.
- Por partes, com $u=x$ e $dv=e^xdx$. :: xe^x-\int e^xdx
* $e^x(x-1)+C$
! integral(x,0,1,x*exp(x)) = 1

## Volumes de revolução
Gire uma curva em volta de um eixo e corte o sólido em discos finos. Cada disco tem área $\pi r^2$, e a integral soma todos.
$ V=\pi\int_a^b[f(x)]^2dx
%% alcance 8 | cam 1.1;0.35 | mover t;4.4;0.3;6.2832;0.02;Quanto girou;rad | sup u-2;sqrt(u)*0.9*cos(v);sqrt(u)*0.9*sin(v);0.001;4;0;t;30;30 | curva u-2;sqrt(u)*0.9;0;0.001;4 # ouro; grosso | eixos 2.6 | fala A curva y = raiz de x girou {t*180/pi|0}°. A volta completa forma um paraboloide de volume 8π, perto de {8*pi|2}, na escala original.
? Gire $y=\sqrt x$ de 0 a 4 em volta do eixo $x$. Qual o volume?
- Monte a integral. :: V=\pi\int_0^4x\,dx
- Calcule. :: \pi\cdot\frac{16}{2}=8\pi
* $8\pi\approx25,13$
! integral(x,0,4,pi*x) = 8*pi

## Integrais impróprias
Uma região infinita pode ter área finita, se a curva cair rápido o bastante. $\frac{1}{x^2}$ fecha a conta em 1. $\frac1x$ não fecha nunca.
$ \int_1^\infty\frac{dx}{x^p}=\frac{1}{p-1},\quad p>1
% x 0;22 | y 0;1.3 | mover b;5;1.2;21;0.1;Até onde somar | mover p;2;0.6;3;0.1;Expoente p | curva x^(-p);0.6;22 # azul; nome 1 sobre x elevado a {p|1} | area x^(-p);1;b # ouro | fala De 1 até {b|1}, a área é {abs(p-1)<0.001 ? ln(b) : (b^(1-p)-1)/(1-p)|3}. {p>1.001 ? "No infinito ela para em" : "Com p menor ou igual a 1 ela cresce sem limite, e em x = 1 vale"} {p>1.001 ? 1/(p-1) : 1|3}.
? Calcule $\int_1^\infty\frac{1}{x^3}dx$.
- Use $p=3$. :: \frac{1}{3-1}
* $\frac12$
! integral(x,1,60,x^-3) = 0.4998
`;
