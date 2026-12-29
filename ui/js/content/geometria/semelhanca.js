export default String.raw`
# Semelhança, Tales e Pitágoras | intermediario
> Medir pirâmides pela sombra e distâncias pela conta.

## Teorema de Tales
Paralelas cortam duas transversais em pedaços proporcionais. Tales mediu assim a altura de uma pirâmide, comparando a sombra dela com a de um bastão.
$ \frac{AB}{BC}=\frac{DE}{EF}
% x -1;11 | y -0.7;4.6 | eq | eixos nao | mover h;1.6;0.5;2.4;0.05;Altura do bastão;m | mover t;32;20;50;1;Altura do Sol;° | seg 0;0;10.6;0 # claro | poli 0.5;0;2.4;3.4;4.3;0 # ouro; cheio | seg 2.4;3.4;2.4+3.4/tand(t);0 # laranja; tracejado | seg 7.4;0;7.4;h # azul; grosso; nome bastão | seg 7.4;h;7.4+h/tand(t);0 # laranja; tracejado | seg 2.4;0;2.4+3.4/tand(t);0 # rosa; grosso | seg 7.4;0;7.4+h/tand(t);0 # rosa; grosso | fala Sombra do bastão: {h/tand(t)|2} m para {h|2} m de altura. Sombra da pirâmide: {3.4/tand(t)|2} m. A razão é igual, então ela tem {3.4|1} m na figura.
? Um bastão de 1,5 m faz sombra de 2 m. No mesmo instante um prédio faz sombra de 36 m. Qual a altura?
- Monte a proporção. :: \frac{h}{36}=\frac{1,5}{2}
* 27 m
! 36*1.5/2 = 27

## Semelhança de triângulos
Mesmos ângulos, tamanhos diferentes: os lados ficam proporcionais. Se os lados crescem $k$ vezes, a área cresce $k^2$ e o volume $k^3$.
$ \frac{a}{a'}=\frac{b}{b'}=\frac{c}{c'}=k,\qquad \frac{A}{A'}=k^2
% x -1;11 | y -0.7;4.6 | eq | eixos nao | mover k;1.8;0.5;2.4;0.05;Razão k | poli 0;0;2;0;0.6;1.5 # azul; cheio | poli 3.4;0;3.4+2*k;0;3.4+0.6*k;1.5*k # laranja; cheio | fala Lados multiplicados por {k|2} e área por {k^2|3}. Os ângulos não mudam.
? Uma maquete na escala 1:20 gasta 0,5 L de tinta. Quanto gasta a peça real?
- Tinta depende da área. :: 20^2=400
- Multiplique. :: 0,5\cdot400
* 200 L
! 0.5*20^2 = 200

## Teorema de Pitágoras
Num triângulo retângulo, os quadrados sobre os catetos juntos têm a mesma área do quadrado sobre a hipotenusa. A animação prova sem conta: os mesmos quatro triângulos, arrumados de dois jeitos.
$ a^2=b^2+c^2
% x -4.6;4.6 | y -0.4;4 | eq | eixos nao | atos p;2.8;Quatro triângulos iguais dentro de um quadrado. O buraco do meio é a².;Os triângulos deslizam, sem mudar de tamanho.;Agora sobram dois buracos: b² e c². O quadrado grande é o mesmo.;Se o total e os triângulos são iguais, então a² = b² + c². | var w;clamp(p-1,0,1) | var k;w*w*(3-2*w) | ret 0;1.75;3.5;3.5 # ouro; cheio; luz 0.5 | poli -1.75;0;0.75;0;-1.75;1 # azul; cheio; luz 0.95 | poli 1.75;k;1.75;2.5+k;0.75;k # laranja; cheio; luz 0.95 | poli 1.75-k;3.5-2.5*k;-0.75-k;3.5-2.5*k;1.75-k;2.5-2.5*k # azul; cheio; luz 0.95 | poli -1.75+2.5*k;3.5;-1.75+2.5*k;1;-0.75+2.5*k;3.5 # laranja; cheio; luz 0.95 | ret 0;1.75;3.5;3.5 # branco | texto 0;1.65;a² # branco; grosso; se p<1 | texto -0.5;2.15;b² # branco; grosso; se p>=2 | texto 1.25;0.42;c² # branco; grosso; se p>=2 | texto 0;3.72;mesmo quadrado, mesma área # claro; se p>=3
= Triângulo retângulo | in b;3;0;1000000000;Cateto b | in c;4;0;1000000000;Cateto c | out Hipotenusa ; hypot(b,c) ;; 4 | out Ângulo oposto a b ; b==0 ? 0 : atan2(b,c)*180/pi ; ° ; 2 | out Área ; b*c/2 ;; 4
? Uma tela tem 122 cm de largura por 69 cm de altura. Quantas polegadas tem? (1 pol = 2,54 cm)
- Diagonal. :: \sqrt{122^2+69^2}\approx140,2\ \text{cm}
- Divida por 2,54. :: 55,2
* 55 polegadas
! sqrt(122^2+69^2)/2.54 = 55.18

## Relações métricas no triângulo retângulo
A altura relativa à hipotenusa cria dois triângulos menores, semelhantes ao grande. Daí saem relações diretas entre os pedaços.
$ h^2=m\cdot n,\quad b^2=a\cdot m,\quad a\cdot h=b\cdot c
% x -1;7.6 | y -0.9;3 | eq | eixos nao | mover m;1.8;0.4;5.6;0.05;Projeção m | var h;sqrt(m*(6-m)) | poli 0.4;0;6.4;0;0.4+m;h*0.9 # azul; cheio | seg 0.4+m;0;0.4+m;h*0.9 # ouro; grosso; nome h | seg 0.4;-0.12;0.4+m;-0.12 # laranja; grosso | seg 0.4+m;-0.12;6.4;-0.12 # rosa; grosso | texto 0.4+m/2;-0.55;m = {m|2} # laranja | texto 0.4+m+(6-m)/2;-0.55;n = {6-m|2} # rosa | fala h² = {m|2} × {6-m|2} = {m*(6-m)|2}, então h = {h|3}.
? A altura divide a hipotenusa em 4 e 9. Quanto mede a altura?
- Use $h^2=mn$. :: \sqrt{36}
* 6
! sqrt(4*9) = 6
`;
