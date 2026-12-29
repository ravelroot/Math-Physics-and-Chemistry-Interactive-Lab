export default String.raw`
# Potências, raízes e notação científica | basico
> Potência é multiplicação repetida. Raiz é o caminho de volta.

## Potenciação
$2^5$ quer dizer cinco fatores 2 multiplicados. O expoente conta quantas vezes a base aparece.
O crescimento assusta: dobrar 10 vezes já passa de mil, e dobrar 20 vezes passa de um milhão.
$ a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{vezes}}
$ a^0=1,\qquad a^{-n}=\frac{1}{a^n}
% x -0.6;10.6 | y 0;1100 | eixos Expoente;Resultado | mover n;5;0;10;1;Expoente | barras 2^n;0;10 # escuro | cada k;0;n > ret k;2^k/2;0.76;2^k # azul; cheio | texto n;2^n+60;{2^n|0} # ouro; grosso | fala 2 multiplicado {n|0} vezes dá {2^n|0}. A cada passo o resultado dobra.
? Calcule $2^{-3}$.
- Expoente negativo vira fração. :: 2^{-3}=\frac{1}{2^3}=\frac18
* $\frac18$, ou 0,125
! 2^-3 = 0.125

## Propriedades das potências
Todas saem de contar fatores. $a^2\cdot a^3$ tem $2+3$ fatores. $a^5:a^2$ perde 2 fatores. $(a^2)^3$ tem 3 grupos de 2.
$ a^m\cdot a^n=a^{m+n}
$ \frac{a^m}{a^n}=a^{m-n}
$ (a^m)^n=a^{m\cdot n}
% x -0.3;12.3 | y -0.4;4.6 | eixos nao | mover m;3;1;6;1;Expoente m | mover k;4;1;6;1;Expoente n | cada i;1;m > ret i-0.5;3.4;0.86;0.8 # azul; cheio; nome a | cada i;1;k > ret m+i-0.5;3.4;0.86;0.8 # laranja; cheio; nome a | cada i;1;m+k > ret i-0.5;1.3;0.86;0.8 # ouro; cheio; nome a | texto 6;2.35;juntando todos os fatores # claro | fala a elevado a {m|0}, vezes a elevado a {k|0}, tem {m|0} + {k|0} = {m+k|0} fatores.
? Simplifique $\frac{3^7\cdot 3^2}{3^6}$.
- Some os expoentes em cima. :: \frac{3^{9}}{3^6}
- Subtraia os expoentes. :: 3^{3}=27
* 27
! 3^7*3^2/3^6 = 27

## Raiz quadrada e raiz cúbica
A raiz quadrada de 25 é o lado do quadrado de área 25. A raiz cúbica de 27 é a aresta do cubo de volume 27.
Raiz também é potência com expoente fracionário, o que faz valer as mesmas regras.
$ \sqrt[n]{a}=a^{1/n}
$ \sqrt{a\cdot b}=\sqrt a\cdot\sqrt b
% x -1;13 | y -0.6;6.4 | eq | eixos nao | mover A;16;1;36;1;Área do quadrado | ret 3+0;3;sqrt(A);sqrt(A) # azul; cheio; nome área {A|0} | seg 3-sqrt(A)/2;3-sqrt(A)/2-0.25;3+sqrt(A)/2;3-sqrt(A)/2-0.25 # ouro | texto 9.5;3.6;lado = √{A|0} # claro; grosso | texto 9.5;2.6;{sqrt(A)|3} # ouro; grosso | fala Um quadrado de área {A|0} tem lado {sqrt(A)|3}. {abs(sqrt(A)-round(sqrt(A)))<0.001 ? "É um quadrado perfeito." : "A raiz não é exata: é um número irracional."}
? Simplifique $\sqrt{72}$.
- Procure um quadrado perfeito dentro de 72. :: 72=36\cdot 2
- Separe as raízes. :: \sqrt{36}\cdot\sqrt2=6\sqrt2
* $6\sqrt2\approx 8,49$
! sqrt(72) = 6*sqrt(2)

## Racionalização
Racionalizar é tirar a raiz do denominador sem mudar o valor. Basta multiplicar em cima e embaixo pelo mesmo número, o que equivale a multiplicar por 1.
Com soma no denominador, usa-se o **conjugado**: trocar o sinal do meio faz as raízes sumirem.
$ \frac{1}{\sqrt a}=\frac{\sqrt a}{a}
$ \frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{a-b}
% x 0;9 | y 0;1.2 | eixos a;valor | mover a;2;0.8;8;0.1;Valor de a | curva 1/sqrt(x);0.3;9 # azul; nome 1 dividido por raiz de a | curva sqrt(x)/x;0.3;9 # ouro; tracejado; nome raiz de a dividida por a | ponto a;1/sqrt(a) # rosa; nome {1/sqrt(a)|3} | fala As duas escritas dão a mesma curva. Em a = {a|1}, ambas valem {1/sqrt(a)|3}.
? Racionalize $\frac{6}{\sqrt3}$.
- Multiplique por $\frac{\sqrt3}{\sqrt3}$. :: \frac{6\sqrt3}{3}
- Simplifique. :: 2\sqrt3
* $2\sqrt3\approx 3,46$
! 6/sqrt(3) = 2*sqrt(3)

## Notação científica
Números enormes ou minúsculos ficam curtos quando escritos como um número entre 1 e 10 vezes uma potência de 10. O expoente é a **ordem de grandeza**.
Para multiplicar, multiplique os números e some os expoentes.
~ A massa da Terra é $5,97\cdot10^{24}$ kg. Um átomo de hidrogênio tem perto de $10^{-10}$ m.
$ N=a\cdot 10^{n},\quad 1\le a<10
% x -16;27 | y -1.4;1.6 | razao 3.2 | eixos reta | mover n;0;-15;26;1;Expoente de 10 | cada k;-15;26 > seg k;-0.12;k;0.12 # cinza; fino | ponto n;0 # ouro; grosso | texto n;0.5;10 elevado a {n|0} # ouro | texto -15;-0.7;próton # claro | texto -10;-0.7;átomo # claro | texto -5;-0.7;célula # claro | texto 0;-0.7;pessoa # claro | texto 7;-0.7;Terra # claro | texto 11;-1.1;Terra ao Sol # claro | texto 16;-0.7;ano-luz # claro | texto 21;-0.7;galáxia # claro | texto 26;-1.1;universo # claro | fala Tamanhos em metros. {n<-12 ? "Escala do núcleo do átomo." : n<-7 ? "Escala dos átomos e das moléculas." : n<-2 ? "Escala das células e da poeira." : n<4 ? "Escala da vida cotidiana." : n<10 ? "Escala dos planetas." : n<14 ? "Escala do Sistema Solar." : n<20 ? "Escala das estrelas vizinhas." : "Escala das galáxias e do universo visível."}
? Calcule $(3\cdot10^8)\cdot(5\cdot10^2)$.
- Multiplique os números e some os expoentes. :: 15\cdot10^{10}
- Ajuste para ficar entre 1 e 10. :: 1,5\cdot10^{11}
* $1,5\cdot10^{11}$, a distância em metros que a luz percorre em 500 segundos
! 3e8*5e2 = 1.5e11
`;
