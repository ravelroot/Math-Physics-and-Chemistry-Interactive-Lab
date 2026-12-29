export default String.raw`
# Álgebra elementar | basico
> A letra é um número que ainda não sabemos, ou que pode mudar. As regras são as mesmas dos números.

## Expressões algébricas
Uma expressão algébrica descreve um cálculo sem escolher o número. $2x+3$ é o dobro de um número, mais três.
Só se juntam **termos semelhantes**, com as mesmas letras e expoentes. $3x+2x=5x$, mas $3x+2x^2$ fica como está.
$ 3x+2x=(3+2)x=5x
% x -0.6;13.6 | y -0.4;4.6 | eixos nao | mover x;3;1;4;0.1;Valor de x | ret x/2;3.2;x;0.8 # azul; cheio; nome x | ret 1.5*x+0.1;3.2;x;0.8 # azul; cheio; nome x | ret 2*x+0.7;3.2;0.9;0.8 # laranja; cheio; nome 1 | ret 2*x+1.7;3.2;0.9;0.8 # laranja; cheio; nome 1 | ret 2*x+2.7;3.2;0.9;0.8 # laranja; cheio; nome 1 | ret (2*x+3)/2;1.4;2*x+3;0.8 # ouro; cheio; nome 2x + 3 = {2*x+3|1} | fala Com x = {x|1}, 2x + 3 vale 2 × {x|1} + 3 = {2*x+3|1}.
? Simplifique $4x+7-x+2$ e calcule para $x=5$.
- Junte os semelhantes. :: 3x+9
- Substitua. :: 3\cdot5+9=24
* $3x+9$, que vale 24
! 4*5+7-5+2 = 24

## Produtos notáveis
O quadrado de uma soma não é a soma dos quadrados. A figura mostra o que falta: dois retângulos de lados $a$ e $b$.
$ (a+b)^2=a^2+2ab+b^2
$ (a-b)^2=a^2-2ab+b^2
$ (a+b)(a-b)=a^2-b^2
% x -1;13 | y -0.7;6.4 | eq | eixos nao | mover a;3.4;1;4;0.1;Medida a | mover b;1.8;0.5;2;0.1;Medida b | ret 3+a/2;a/2;a;a # azul; cheio; nome a² | ret 3+a+b/2;a/2;b;a # laranja; cheio; nome ab | ret 3+a/2;a+b/2;a;b # laranja; cheio; nome ab | ret 3+a+b/2;a+b/2;b;b # ouro; cheio; nome b² | texto 3+a/2;-0.45;a # claro | texto 3+a+b/2;-0.45;b # claro | fala ({a|1} + {b|1})² = {a^2|2} + 2 × {a*b|2} + {b^2|2} = {(a+b)^2|2}.
? Calcule $103^2$ sem armar a conta.
- Escreva como $(100+3)^2$. :: 100^2+2\cdot100\cdot3+3^2
- Some. :: 10.000+600+9
* 10.609
! 103^2 = 10609

## Fatoração
Fatorar é desfazer a multiplicação: transformar soma em produto. Procure primeiro um **fator comum**, depois um produto notável.
Fatorar simplifica frações e resolve equações, porque um produto só dá zero se algum fator for zero.
$ ax+bx=x(a+b)
$ x^2+Sx+P=(x+m)(x+n),\quad m+n=S,\ mn=P
% x -7;4 | y -8;10 | mover m;2;-3;6;1;Número m | mover k;3;-3;6;1;Número n | curva x^2+(m+k)*x+m*k # azul; nome x² {m+k|+0}x {m*k|+0} | ponto -m;0 # ouro; nome −m | ponto -k;0 # rosa | fala (x {m|+0})(x {k|+0}) tem soma {m+k|0} e produto {m*k|0}. A curva corta o eixo em {-m|0} e {-k|0}.
? Fatore $x^2-9$.
- É uma diferença de quadrados. :: x^2-3^2
- Use a fórmula. :: (x+3)(x-3)
* $(x+3)(x-3)$
! 7^2-9 = (7+3)*(7-3)
? Fatore $x^2+7x+12$.
- Procure dois números de soma 7 e produto 12: 3 e 4. :: (x+3)(x+4)
* $(x+3)(x+4)$
! 2^2+7*2+12 = (2+3)*(2+4)

## Frações algébricas
Funcionam como as frações comuns: só se cancela o que está **multiplicando** em cima e embaixo. Fatore antes de simplificar.
O valor que zera o denominador fica proibido, mesmo que o fator tenha sido cancelado.
$ \frac{x^2-4}{x-2}=\frac{(x+2)(x-2)}{x-2}=x+2,\quad x\neq2
% x -3;5 | y -2;8 | mover a;-1;-2.5;4.5;0.05;Valor de x | curva (x^2-4)/(x-2) # azul | ponto 2;4 # rosa; vazio; nome buraco em x = 2 | ponto a;a+2 # ouro; se abs(a-2)>0.02 | fala {abs(a-2)<0.03 ? "Em x = 2 a conta vira 0 dividido por 0: não existe valor." : "O resultado é igual a x + 2, menos no ponto x = 2."} Agora x = {a|2}.
? Simplifique $\frac{2x^2+6x}{4x}$ com $x\neq0$.
- Coloque em evidência em cima. :: \frac{2x(x+3)}{4x}
- Cancele $2x$. :: \frac{x+3}{2}
* $\frac{x+3}{2}$
! (2*5^2+6*5)/(4*5) = (5+3)/2
`;
