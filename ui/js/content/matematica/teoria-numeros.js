export default String.raw`
# Teoria dos números | avancado
> O estudo dos inteiros. Parecia inútil, até virar a base da segurança da internet.

## Aritmética modular
Trabalhar em módulo $n$ é contar num relógio de $n$ horas: só interessa o resto. Dá para somar, subtrair e multiplicar trocando cada número pelo resto.
$ a\equiv b\pmod n\iff n\mid(a-b)
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover n;7;3;12;1;Tamanho do relógio n | mover a;17;0;40;1;Número a | circ 0;0;1.1 # cinza | cada k;0;n-1 > ponto 1.1*sin(k*tau/n);1.1*cos(k*tau/n) # azul | cada k;0;n-1 > texto 1.33*sin(k*tau/n);1.33*cos(k*tau/n)-0.04;{k|0} # claro | seta 0;0;0.95*sin(a*tau/n);0.95*cos(a*tau/n) # ouro; grosso | fala {a|0} dá {floor(a/n)|0} voltas e para em {a%n|0}. Então {a|0} ≡ {a%n|0} (mod {n|0}).
? Qual o último algarismo de $7^{100}$?
- Potências de 7 terminam em ciclo de 4. :: 7,\,9,\,3,\,1
- 100 é múltiplo de 4. :: 7^{100}\equiv1\pmod{10}
* 1
! (7^4)%10 = 1

## Pequeno teorema de Fermat e função de Euler
Se $p$ é primo e não divide $a$, então $a^{p-1}$ deixa resto 1. A versão de Euler vale para qualquer módulo, trocando $p-1$ pela quantidade de números menores sem fator comum.
$ a^{p-1}\equiv1\pmod p
$ a^{\varphi(n)}\equiv1\pmod n
% x 0;13 | y 0;13.5 | eixos Expoente;Resto por 13 | mover a;2;2;12;1;Base a | cada k;1;12 > ret k;prod(j,1,k,1)*mod(k<=6 ? a^k : mod(a^6,13)*a^(k-6),13)/2;0.7;mod(k<=6 ? a^k : mod(a^6,13)*a^(k-6),13) # azul; cheio | ret 12;0.5;0.7;1 # ouro; cheio | texto 12;1.7;1 # ouro; grosso | fala As potências de {a|0} em módulo 13 passeiam pelos restos, e na 12ª sempre chegam a 1.
? Calcule $3^{12}\bmod13$ sem fazer a potência.
- 13 é primo e não divide 3. :: 3^{13-1}\equiv1
* 1
! 3^12%13 = 1

## Equações diofantinas
São equações em que só servem soluções inteiras. $ax+by=c$ tem solução exatamente quando o MDC de $a$ e $b$ divide $c$. Achada uma, as outras vêm em fila.
$ ax+by=c\ \text{tem solução}\iff\operatorname{mdc}(a;b)\mid c
% x -1;17 | y -1;9 | eq | mover c;40;10;60;1;Total c | curva (c-3*x)/5 # azul; nome 3x + 5y = {c|0} | cada i;0;16 > cada j;0;9 > ponto i;j # escuro; fino | cada i;0;16 > ponto i;(c-3*i)/5 # ouro; grosso; se (c-3*i)%5==0 && c-3*i>=0 && c-3*i<=45 | fala Notas de 3 e de 5 que somam {c|0}: cada ponto amarelo é uma solução inteira. Elas aparecem de 5 em 5 no eixo x.
? De quantas formas dá para pagar 40 reais com notas fictícias de 3 e 5?
- Teste $x$ múltiplo de 5. :: x=0,\,5,\,10
- Os pares. :: (0;8),\ (5;5),\ (10;2)
* 3 formas
! 3*5+5*5 = 40

## Distribuição dos primos
Os primos são infinitos, mas vão rareando. Perto de $n$, cerca de um em cada $\ln n$ números é primo. A hipótese de Riemann, ainda sem prova, diz com que precisão isso vale.
$ \pi(n)\approx\frac{n}{\ln n}
% x 0;100 | y 0;28 | eixos n;Primos até n | mover n;50;5;100;1;Até n | curva sum(k,2,floor(x),(k==2||k==3||k==5||k==7||(k%2!=0&&k%3!=0&&k%5!=0&&k%7!=0)) ? 1 : 0);2;100 # azul; nome contagem exata | curva x/ln(x);3;100 # laranja; nome n dividido por ln n | vert n # ouro; tracejado | fala Até {n|0} há {sum(k,2,n,(k==2||k==3||k==5||k==7||(k%2!=0&&k%3!=0&&k%5!=0&&k%7!=0)) ? 1 : 0)|0} primos. A estimativa dá {n/ln(n)|1}.
? Estime quantos primos há até 1.000.000.
- Use $\frac{n}{\ln n}$. :: \frac{10^6}{13,8}\approx72.400
* Perto de 72 mil. O valor exato é 78.498.
! 1e6/ln(1e6) = 72382
`;
