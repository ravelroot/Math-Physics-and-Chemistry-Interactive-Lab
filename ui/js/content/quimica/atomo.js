export default String.raw`
# O átomo | basico
> Quase tudo é vazio, com um grão pesado no meio.

## Partes do átomo
**Prótons** e **nêutrons** no núcleo, **elétrons** em volta. O número de prótons ($Z$) diz qual é o elemento. Se o átomo fosse um estádio, o núcleo seria uma ervilha no centro.
$ A=Z+N,\qquad^{A}_{Z}\text X
%= camadas | 11 | bohr
= Partículas de um átomo | in Z;11;1;118;Número atômico;;inteiro | in A;23;1;300;Número de massa;;inteiro | in q;1;-4;4;Carga;;inteiro | out Prótons ; Z ;; 0 | out Nêutrons ; A-Z ;; 0 | out Elétrons ; Z-q ;; 0
? Quantas partículas tem o íon $^{56}_{26}\text{Fe}^{3+}$?
- Prótons 26, nêutrons. :: 56-26=30
- Perdeu 3 elétrons. :: 26-3=23
* 26 prótons, 30 nêutrons, 23 elétrons
! 26-3 = 23

## Modelos atômicos
A ideia de átomo mudou com cada experimento: bolinha maciça, pudim com passas, sistema solar, camadas de energia e, por fim, nuvens de probabilidade.
$ \text{Dalton}\to\text{Thomson}\to\text{Rutherford}\to\text{Bohr}\to\text{Schrödinger}
% x -3;3 | y -2;2 | eq | eixos nao | atos p;2.6;Dalton, 1803: uma esfera maciça que não se divide.;Thomson, 1897: massa positiva com elétrons encravados.;Rutherford, 1911: quase tudo vazio, com um núcleo minúsculo.;Bohr, 1913: elétrons em camadas de energia fixa.;Schrödinger, 1926: nuvens onde o elétron provavelmente está. | circ 0;0;1.6 # azul; cheio; se p<1 | circ 0;0;1.6 # rosa; cheio; luz 0.4; se p>=1&&p<2 | cada k;0;7 > ponto (0.5+0.4*(k%3))*cos(k*2.4);(0.5+0.4*(k%3))*sin(k*2.4) # ouro; se p>=1&&p<2 | circ 0;0;0.13 # laranja; cheio; se p>=2 | cada k;0;2 > elipse 0;0;1.6;0.55;k*pi/3 # cinza; se p>=2&&p<3 | cada k;0;2 > ponto 1.6*cos(p*9+k)*cos(k*pi/3)-0.55*sin(p*9+k)*sin(k*pi/3);1.6*cos(p*9+k)*sin(k*pi/3)+0.55*sin(p*9+k)*cos(k*pi/3) # ouro; se p>=2&&p<3 | cada k;1;3 > circ 0;0;0.55*k # cinza; se p>=3&&p<4 | cada k;1;3 > ponto 0.55*k*cos(p*12/k+k);0.55*k*sin(p*12/k+k) # ouro; se p>=3&&p<4 | cada k;1;260 > ponto (0.15+1.5*((k*0.7548777)%1)^1.4)*cos(k*2.39996);(0.15+1.5*((k*0.7548777)%1)^1.4)*sin(k*2.39996) # azul; fino; se p>=4
? Que experimento mostrou que o átomo é quase todo vazio?
- Partículas alfa contra uma folha de ouro. :: \text{poucas voltaram}
* O de Rutherford

## Isótopos, íons e massa atômica
**Isótopos** têm os mesmos prótons e nêutrons diferentes. **Íons** ganharam ou perderam elétrons. A massa da tabela é a média dos isótopos da natureza.
$ \bar m=\sum f_i\,m_i
% x 33.5;38.5 | y 0;110 | eixos Massa (u);Fração (%) | mover f;75.8;0;100;0.1;Cloro-35;% | seg 34.97;0;34.97;f # azul; grosso | seg 36.97;0;36.97;100-f # laranja; grosso | texto 34.97;f+6;Cl-35 # azul | texto 36.97;106-f;Cl-37 # laranja | vert 0.3497*f+0.3697*(100-f) # ouro; tracejado; nome média {0.3497*f+0.3697*(100-f)|2} | fala Com {f|1}% de cloro-35, a média é {0.3497*f+0.3697*(100-f)|2} u. Na natureza são 75,8%.
? O cobre tem 69,2% de Cu-63 (62,93 u) e 30,8% de Cu-65 (64,93 u). Qual a massa média?
- Média ponderada. :: 0,692\cdot62,93+0,308\cdot64,93
* 63,55 u
! 0.692*62.93+0.308*64.93 = 63.546

## Distribuição eletrônica
Os elétrons enchem primeiro os níveis de menor energia. A última camada decide quase toda a química do elemento.
$ 1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ 4d\dots
%= camadas | 26 | caixas
? Distribua os 17 elétrons do cloro.
- Encha em ordem. :: 1s^2\,2s^2\,2p^6\,3s^2\,3p^5
* 7 elétrons na última camada
! 2+5 = 7
`;
