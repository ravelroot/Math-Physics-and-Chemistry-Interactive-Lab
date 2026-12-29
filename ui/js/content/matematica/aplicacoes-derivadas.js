export default String.raw`
# Aplicações das derivadas | avancado
> Achar o melhor ponto, prever o próximo valor, resolver o que não tem fórmula.

## Otimização
No topo e no fundo de uma curva suave, a tangente fica horizontal: a derivada é zero. Resolver $f'(x)=0$ dá os candidatos.
A segunda derivada decide: negativa é máximo, positiva é mínimo.
$ f'(x_0)=0,\quad f''(x_0)<0\Rightarrow\text{máximo}
% x 0;15 | y 0;2200 | eixos Corte x (cm);Volume (cm³) | mover c;3;0.5;14;0.1;Lado do corte;cm | curva x*(30-2*x)^2;0;15 # azul | tangente x*(30-2*x)^2;c # ouro | ponto 5;2000 # rosa; vazio; nome melhor corte | fala Cortando quadrados de {c|1} cm dos cantos de uma folha de 30 por 30 cm, a caixa tem {c*(30-2*c)^2|0} cm³. O máximo é 2.000 cm³, com corte de 5 cm.
? Uma lata cilíndrica deve ter 1 litro. Que raio gasta menos material?
- Área total com a altura eliminada. :: A(r)=2\pi r^2+\frac{2000}{r}
- Derive e iguale a zero. :: 4\pi r=\frac{2000}{r^2}\Rightarrow r=\sqrt[3]{\frac{500}{\pi}}
* 5,42 cm, com altura igual ao diâmetro
! cbrt(500/pi) = 5.419

## Esboço de curvas
A primeira derivada diz onde sobe e onde desce. A segunda diz para que lado a curva entorta: positiva é um sorriso, negativa é uma careta. Onde ela troca de sinal há um **ponto de inflexão**.
$ f''(x)>0\Rightarrow\text{concavidade para cima}
% x -3;5 | y -8;8 | mover a;-1;-2.6;4.4;0.05;Posição x | curva x^3/2-1.5*x^2-0.5*x+3 # azul; nome f | curva 1.5*x^2-3*x-0.5 # laranja; tracejado; nome primeira derivada | curva 3*x-3 # rosa; tracejado; nome segunda derivada | tangente x^3/2-1.5*x^2-0.5*x+3;a # ouro | ponto 1;1.5 # verde; vazio; nome inflexão | fala {1.5*a^2-3*a-0.5>0 ? "A função sobe" : "A função desce"} e a curva está {3*a-3>0 ? "voltada para cima, como um sorriso." : "voltada para baixo, como uma careta."}
? Onde fica o ponto de inflexão de $f(x)=x^3-6x^2+5$?
- Derive duas vezes. :: f''(x)=6x-12
- Iguale a zero. :: x=2
* Em $x=2$, com $f(2)=-11$
! 2^3-6*2^2+5 = -11

## Regra de L'Hôpital
Quando o limite dá $\frac00$ ou $\frac\infty\infty$, compare as velocidades: derive em cima e embaixo, separadamente, e tente de novo.
$ \lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}
% x -2;4 | y -1;5 | mover h;1.5;0.02;2;0.02;Distância até zero | curva exp(x)-1 # azul; nome em cima: e elevado a x, menos 1 | curva x # laranja; nome embaixo: x | curva (exp(x)-1)/x # ouro; nome divisão | ponto h;(exp(h)-1)/h # rosa; nome {(exp(h)-1)/h|4} | fala Perto do zero as duas curvas somem, mas na mesma velocidade. A divisão vai para 1.
? Calcule $\lim_{x\to0}\frac{1-\cos x}{x^2}$.
- Derive em cima e embaixo. :: \frac{\operatorname{sen}x}{2x}
- Ainda dá $\frac00$. Derive de novo. :: \frac{\cos x}{2}\to\frac12
* $\frac12$
! (1-cos(0.001))/0.001^2 = 0.5

## Método de Newton
Para achar onde a curva corta o eixo, siga a tangente até o eixo e repita a partir dali. Em poucos passos os dígitos certos dobram.
$ x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}
% x 0;4 | y -3;14 | mover s;3.6;1;3.9;0.05;Chute inicial | var a;s-(s^2-2)/(2*s) | var b;a-(a^2-2)/(2*a) | var c;b-(b^2-2)/(2*b) | curva x^2-2 # azul; nome x² − 2 | seg s;s^2-2;a;0 # laranja | seg a;0;a;a^2-2 # cinza; tracejado | seg a;a^2-2;b;0 # ouro | seg b;0;b;b^2-2 # cinza; tracejado | ponto s;s^2-2 # laranja | ponto a;0 # ouro | ponto b;0 # rosa | fala Chute {s|2}, depois {a|4}, {b|5}, {c|6}. O alvo é a raiz de 2, perto de 1,414214.
? Faça um passo de Newton para $\sqrt{10}$ começando em 3.
- Use $f(x)=x^2-10$. :: x_1=3-\frac{9-10}{6}
- Calcule. :: 3,1667
* 3,1667, contra 3,1623 do valor exato
! 3+1/6 = 3.1667
`;
