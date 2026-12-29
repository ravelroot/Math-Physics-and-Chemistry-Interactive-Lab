export default String.raw`
# Geometria fractal | avancado
> Figuras com detalhe infinito e dimensão quebrada. Costas, nuvens, pulmões e raios.

## Autossimilaridade
Um fractal é feito de cópias menores dele mesmo. A regra é curta, e o resultado, infinito. O contorno do floco de Koch cresce sem limite, mas cabe numa folha.
$ L_n=L_0\left(\frac43\right)^n
%= fractal | koch
? O floco de Koch começa com lado 1. Qual o perímetro após 4 repetições?
- Perímetro inicial 3. :: 3\cdot\left(\frac43\right)^4
* 9,48
! 3*(4/3)^4 = 9.48

## Dimensão fractal
Dobre uma linha: o conteúdo dobra. Dobre um quadrado: quadruplica. Um triângulo de Sierpinski dobrado triplica, então sua dimensão fica entre 1 e 2.
$ D=\frac{\ln N}{\ln s}
@ N | número de cópias
@ s | quantas vezes menor é cada cópia
%= fractal | sierpinski
? Uma figura é formada por 8 cópias, cada uma 3 vezes menor. Qual a dimensão?
- Aplique. :: \frac{\ln8}{\ln3}
* 1,893
! ln(8)/ln(3) = 1.8928

## Mandelbrot e Julia
Repita $z\to z^2+c$ e veja se o número foge. Os valores de $c$ que não fogem formam o conjunto de Mandelbrot, talvez o objeto mais complicado que cabe numa fórmula tão curta.
$ z_{n+1}=z_n^2+c,\quad z_0=0
%= mandelbrot
? O ponto $c=-1$ pertence ao conjunto?
- Repita. :: 0\to-1\to0\to-1\to\cdots
* Sim, porque fica preso num ciclo
! (-1)^2-1 = 0

## Fractais na natureza e sistemas de funções
Árvores, rios, brônquios e raios se ramificam porque a mesma regra vale em cada escala. Com poucas transformações repetidas ao acaso se desenha até uma samambaia.
$ A=\bigcup_{i}f_i(A)
%= fractal | arvore
? Uma árvore dobra os galhos a cada nível. Quantos há no nível 9?
- Potência de 2. :: 2^9
* 512
! 2^9 = 512
`;
