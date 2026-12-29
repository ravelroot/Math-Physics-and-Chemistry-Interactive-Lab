export default String.raw`
# Geometria espacial | intermediario
> Sólidos: o que cabe dentro e o que cobre por fora.

## Poliedros e relação de Euler
Só existem cinco sólidos com todas as faces iguais e regulares. Em qualquer poliedro convexo, vértices menos arestas mais faces dá 2.
$ V-A+F=2
%% alcance 5 | escolha s;5;Sólido;1=Tetraedro,2=Cubo,3=Octaedro,4=Dodecaedro,5=Icosaedro | tempo t;0;1;6 | solido tetraedro;1.4 # azul; se s==1 | solido cubo;1.4 # azul; se s==2 | solido octaedro;1.4 # azul; se s==3 | solido dodecaedro;1.4 # azul; se s==4 | solido icosaedro;1.4 # azul; se s==5 | fala {s==1 ? "Tetraedro: 4 − 6 + 4 = 2" : s==2 ? "Cubo: 8 − 12 + 6 = 2" : s==3 ? "Octaedro: 6 − 12 + 8 = 2" : s==4 ? "Dodecaedro: 20 − 30 + 12 = 2" : "Icosaedro: 12 − 30 + 20 = 2"}. Arraste para girar.
? Um poliedro convexo tem 12 vértices e 30 arestas. Quantas faces?
- Use Euler. :: F=2-12+30
* 20 faces, o icosaedro
! 12-30+20 = 2

## Prismas e cilindros
Empilhe folhas iguais: o volume é a área da folha vezes a altura. Vale também se a pilha estiver torta, pelo **princípio de Cavalieri**.
$ V=A_{\text{base}}\cdot h
$ V_{\text{cil}}=\pi r^2h,\quad A_{\text{lat}}=2\pi rh
%% alcance 6.5 | cam 0.6;0.35 | mover n;6;3;40;1;Lados da base | mover h;2.4;0.6;3;0.1;Altura | prisma n;1.2;h # azul | fala Base com {n|0} lados: área {n/2*1.44*sin(tau/n)|3} e volume {n/2*1.44*sin(tau/n)*h|3}. {n>30 ? "Já é quase um cilindro, de volume" : "O cilindro que envolve teria"} {pi*1.44*h|3}.
? Quantos litros cabem num tambor de 58 cm de diâmetro e 85 cm de altura?
- Em decímetros. :: \pi\cdot2,9^2\cdot8,5
* 224,6 L
! pi*2.9^2*8.5 = 224.6

## Pirâmides e cones
Uma pirâmide ocupa exatamente **um terço** do prisma de mesma base e altura. Três delas, bem cortadas, montam um cubo.
$ V=\frac{A_{\text{base}}\cdot h}{3}
$ A_{\text{lat cone}}=\pi r g,\quad g=\sqrt{r^2+h^2}
%% alcance 6 | cam 0.9;0.4 | tempo t;0;1;6 | var d;0.9*sin(pi*t) | poli -1-d;-1;-1;1-d;-1;-1;1-d;1;-1;-1-d;1;-1 # azul | poli -1-d;-1;-1;1-d;-1;-1;-1-d;-1;1 # azul | poli 1-d;-1;-1;1-d;1;-1;-1-d;-1;1 # azul | poli 1-d;1;-1;-1-d;1;-1;-1-d;-1;1 # azul | poli -1-d;1;-1;-1-d;-1;-1;-1-d;-1;1 # azul | poli 1+d;-1;-1;1+d;1;-1;1+d;1;1;1+d;-1;1 # laranja | poli 1+d;-1;-1;1+d;1;-1;-1+d;-1;1 # laranja | poli 1+d;1;-1;1+d;1;1;-1+d;-1;1 # laranja | poli 1+d;1;1;1+d;-1;1;-1+d;-1;1 # laranja | poli 1+d;-1;1;1+d;-1;-1;-1+d;-1;1 # laranja | poli -1;1+d;-1;1;1+d;-1;1;1+d;1;-1;1+d;1 # ouro | poli -1;1+d;-1;1;1+d;-1;-1;-1+d;1 # ouro | poli 1;1+d;-1;1;1+d;1;-1;-1+d;1 # ouro | poli 1;1+d;1;-1;1+d;1;-1;-1+d;1 # ouro | poli -1;1+d;1;-1;1+d;-1;-1;-1+d;1 # ouro | fala Três pirâmides iguais, de base quadrada e altura igual ao lado, formam o cubo inteiro. Cada uma tem um terço do volume.
? Uma casquinha tem 5 cm de diâmetro e 12 cm de altura. Qual o volume?
- Cone. :: \frac{\pi\cdot2,5^2\cdot12}{3}
* 78,5 cm³
! pi*2.5^2*12/3 = 78.54

## Esfera
O volume é dois terços do cilindro que a envolve. A área da superfície é igual a **quatro** círculos do mesmo raio. Arquimedes pediu essa figura no túmulo.
$ V=\frac43\pi r^3,\qquad A=4\pi r^2
%% alcance 5.6 | cam 0.6;0.3 | mover z;0.4;-1.35;1.35;0.05;Altura do corte | sup 1.4*cos(u)*cos(v);1.4*sin(u)*cos(v);1.4*sin(v);0;tau;-pi/2;pi/2;40;20 # azul; luz 0.35 | sup sqrt(1.96-z^2)*v*cos(u);sqrt(1.96-z^2)*v*sin(u);z;0;tau;0;1;40;4 # ouro | curva 1.4*cos(u);1.4*sin(u);1.4;0;tau # cinza | curva 1.4*cos(u);1.4*sin(u);-1.4;0;tau # cinza | seg 1.4;0;-1.4;1.4;0;1.4 # cinza | seg -1.4;0;-1.4;-1.4;0;1.4 # cinza | seg 0;0;0;0;0;z # laranja; grosso | fala O corte a {z|2} do centro é um círculo de raio {sqrt(1.96-z^2)|3} e área {pi*(1.96-z^2)|3}. Somando todos os cortes sai 4/3 de πr³.
? Quantas esferas de 1 cm de raio saem do derretimento de uma de 6 cm?
- O volume cresce com o cubo do raio. :: 6^3
* 216
! 6^3 = 216

## Troncos e sólidos de revolução
Corte a ponta de um cone e sobra um tronco: copos, baldes e funis. Girar qualquer perfil em volta de um eixo gera um sólido, como num torno.
O **teorema de Pappus** dá o volume direto: área do perfil vezes o caminho do seu centro.
$ V=\frac{\pi h}{3}(R^2+Rr+r^2)
$ V=2\pi\bar r\,A\ \text{(Pappus)}
%% alcance 6.4 | cam 0.6;0.3 | mover r;0.7;0.1;1.6;0.05;Raio de cima | mover t;6.2832;0.4;6.2832;0.05;Giro;rad | sup (1.5-(1.5-r)*v)*cos(u);(1.5-(1.5-r)*v)*sin(u);-1.1+2.2*v;0;t;0;1;44;10 # azul | sup (1.5*v)*cos(u);(1.5*v)*sin(u);-1.1;0;t;0;1;44;4 # laranja | seg 1.5;0;-1.1;r;0;1.1 # ouro; grosso | seg 0;0;-1.4;0;0;1.5 # cinza; tracejado | fala Tronco com raios 1,5 e {r|2} e altura 2,2: volume {pi*2.2/3*(2.25+1.5*r+r*r)|3}.
? Um balde tem raios 15 cm e 10 cm e altura 30 cm. Quantos litros cabem?
- Aplique. :: \frac{\pi\cdot30}{3}(225+150+100)
- Calcule. :: 14.923\ \text{cm}^3
* 14,9 L
! pi*30/3*(225+150+100)/1000 = 14.92
`;
