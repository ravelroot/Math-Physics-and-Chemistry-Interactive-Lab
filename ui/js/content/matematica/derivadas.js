export default String.raw`
# Limites e derivadas | avancado
> O cálculo começa com uma pergunta: que velocidade o carro tem neste exato instante?

## Limite
O limite é o valor de que a função **se aproxima**, mesmo que nunca chegue lá. Em $\frac{\operatorname{sen}x}{x}$, o zero é proibido, mas os vizinhos apontam todos para 1.
$ \lim_{x\to0}\frac{\operatorname{sen}x}{x}=1
$ \lim_{x\to a}f(x)=L
% x -8;8 | y -0.5;1.4 | mover h;3;0.02;7;0.02;Distância até zero | curva sin(x)/x # azul | ponto 0;1 # rosa; vazio | ponto h;sin(h)/h # ouro; nome {sin(h)/h|5} | ponto -h;sin(h)/h # ouro | seg h;0;h;sin(h)/h # cinza; tracejado | seg -h;0;-h;sin(h)/h # cinza; tracejado | fala A {h|2} de distância do zero, a função vale {sin(h)/h|5}. Quanto mais perto, mais perto de 1.
? Calcule $\lim_{x\to2}\frac{x^2-4}{x-2}$.
- Substituir dá $\frac00$. Fatore. :: \frac{(x-2)(x+2)}{x-2}=x+2
- Agora substitua. :: 2+2=4
* 4
! (2.0001^2-4)/(2.0001-2) = 4

## Derivada como inclinação
A derivada é a inclinação da reta tangente. Pegue dois pontos da curva, trace a secante e aproxime os pontos: a secante vira tangente.
Na Física, é a velocidade: quanto a posição muda por instante.
$ f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
% x -1;5 | y -1;8 | mover h;2.4;0.01;2.8;0.01;Distância h | curva 0.4*x^2+0.5 # azul | tangente 0.4*x^2+0.5;1.5 # cinza; tracejado | seg -1;1.4+(0.8*1.5+0.4*h)*(-2.5);5;1.4+(0.8*1.5+0.4*h)*3.5 # ouro | ponto 1.5;1.4 # laranja; grosso | ponto 1.5+h;0.4*(1.5+h)^2+0.5 # laranja; grosso | fala Com h = {h|2}, a secante tem inclinação {1.2+0.4*h|3}. Quando h vai a zero, sobra 1,2: a derivada.
? Calcule pela definição a derivada de $x^2$.
- Monte a fração. :: \frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}
- Simplifique e faça $h\to0$. :: 2x+h\to2x
* $2x$
! der(x,3,x^2) = 6

## Regras de derivação
Quatro regras resolvem quase tudo: potência, produto, quociente e cadeia. A **regra da cadeia** deriva a função de fora e multiplica pela derivada da de dentro.
$ (x^n)'=nx^{n-1}
$ (uv)'=u'v+uv'
$ \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
$ [f(g(x))]'=f'(g(x))\cdot g'(x)
% x -4;4 | y -4;4 | mover a;-1;-3.6;3.6;0.05;Posição x | curva sin(x)*x/1.5 # azul; nome função | curva der(t,x,sin(t)*t/1.5) # laranja; nome derivada | tangente sin(x)*x/1.5;a # ouro | ponto a;der(t,a,sin(t)*t/1.5) # laranja; nome {der(t,a,sin(t)*t/1.5)|2} | fala A altura da curva laranja é a inclinação da tangente: {der(t,a,sin(t)*t/1.5)|3}. Onde ela é zero, a azul está num topo ou num fundo.
? Derive $f(x)=\operatorname{sen}(3x^2)$.
- Derive por fora. :: \cos(3x^2)
- Multiplique pela derivada de dentro. :: 6x
* $6x\cos(3x^2)$
! der(x,0.5,sin(3*x^2)) = 6*0.5*cos(3*0.25)

## Derivadas das funções elementares
A exponencial é a única que é igual à própria derivada. O seno e o cosseno giram entre si: a cada derivada avançam um quarto de volta.
$ (e^x)'=e^x,\quad(\ln x)'=\frac1x
$ (\operatorname{sen}x)'=\cos x,\quad(\cos x)'=-\operatorname{sen}x
% x -3;3 | y -1;8 | mover a;1;-2.5;2;0.05;Posição x | curva exp(x) # azul; nome e elevado a x | tangente exp(x);a # ouro | ret a+0.5;0.12;1;0.24 # cinza; cheio; fino | seg a;0;a;exp(a) # laranja; grosso | texto a+0.5;exp(a)/2+0.3;altura {exp(a)|2} # laranja | fala Em x = {a|2}, a altura é {exp(a)|3} e a inclinação também é {exp(a)|3}.
? Derive $f(x)=x\ln x$.
- Regra do produto. :: 1\cdot\ln x+x\cdot\frac1x
* $\ln x+1$
! der(x,2,x*ln(x)) = ln(2)+1
`;
