export default String.raw`
# Grandezas, unidades e vetores | basico
> Física é medir e relacionar. Antes das leis, a linguagem: números com unidade e com direção.

## Sistema Internacional
Sete unidades básicas geram todas as outras: metro, quilograma, segundo, ampere, kelvin, mol e candela. O newton, por exemplo, é $\text{kg}\cdot\text{m}/\text{s}^2$.
**Análise dimensional** pega erros: os dois lados de uma equação precisam ter a mesma unidade.
$ 1\ \text N=1\ \frac{\text{kg}\cdot\text m}{\text s^2},\quad1\ \text J=1\ \text{N}\cdot\text m,\quad1\ \text W=1\ \frac{\text J}{\text s}
% x -11;12 | y -1;1.4 | razao 3.4 | eixos reta | mover n;0;-10;11;1;Potência de 10, em segundos | ponto n;0 # ouro; grosso | texto n;0.5;{n==-10 ? "luz atravessa uma régua" : n<-6 ? "ciclo de um processador" : n<-3 ? "flash de câmera" : n<0 ? "piscar de olhos" : n==0 ? "uma batida do coração" : n<3 ? "alguns minutos" : n<5 ? "algumas horas" : n==5 ? "um dia" : n<8 ? "meses" : n<10 ? "uma vida" : "milênios"} # ouro; grosso | fala Dez elevado a {n|0} segundos.
? Mostre que $\frac{mv^2}{2}$ tem unidade de energia.
- Substitua as unidades. :: \text{kg}\cdot\frac{\text m^2}{\text s^2}
- Reagrupe. :: \left(\text{kg}\frac{\text m}{\text s^2}\right)\text m=\text N\cdot\text m
* É joule

## Vetores: soma e componentes
Força, velocidade e deslocamento têm tamanho **e** direção. Para somar, coloque a origem de um na ponta do outro. Para calcular, some as componentes.
$ \vec R=\vec A+\vec B,\quad R^2=A^2+B^2+2AB\cos\theta
% x -3;9 | y -1.6;4.4 | eq | mover t;60;0;180;1;Ângulo entre os vetores;° | mover b;3;0.5;4;0.1;Tamanho de B | seta 0;0;4;0 # azul; grosso; nome A = 4 | seta 0;0;b*cosd(t);b*sind(t) # cinza; tracejado | seta 4;0;4+b*cosd(t);b*sind(t) # laranja; grosso; nome B = {b|1} | seta 0;0;4+b*cosd(t);b*sind(t) # ouro; grosso | fala A resultante mede {sqrt(16+b^2+8*b*cosd(t))|2}. O máximo é {4+b|1}, com os dois alinhados, e o mínimo {abs(4-b)|1}, opostos.
? Duas forças de 6 N e 8 N são perpendiculares. Qual a resultante?
- Pitágoras. :: \sqrt{36+64}
* 10 N
! hypot(6,8) = 10

## Algarismos significativos e incerteza
Toda medida tem dúvida no último dígito. O resultado de uma conta não pode ter mais precisão que os dados.
Em somas, somam-se as incertezas absolutas. Em produtos, as relativas.
$ x=\bar x\pm\Delta x,\qquad\frac{\Delta(ab)}{ab}\approx\frac{\Delta a}{a}+\frac{\Delta b}{b}
% x -1;9 | y -0.8;4.8 | eq | eixos nao | mover d;0.3;0.05;0.8;0.05;Incerteza de cada lado;cm | ret 4;2;5+2*d;3+2*d # laranja; cheio; luz 0.35 | ret 4;2;5-2*d+0.001;3-2*d+0.001 # azul; cheio; luz 0.9 | ret 4;2;5;3 # branco; tracejado | fala Lados 5 ± {d|2} e 3 ± {d|2}: área 15 ± {8*d|2} cm². A faixa laranja é o que não se sabe.
? Um lado mede $10,0\pm0,1$ cm e outro $5,0\pm0,1$ cm. Qual a área com incerteza?
- Incertezas relativas. :: 1\%+2\%=3\%
- Aplique. :: 50\cdot0,03=1,5
* $50,0\pm1,5$ cm²
! 50*(0.1/10+0.1/5) = 1.5
`;
