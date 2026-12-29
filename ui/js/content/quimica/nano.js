export default String.raw`
# Nanotecnologia e novos materiais | avancado
> Quando o tamanho muda as propriedades.

## Superfície contra volume
Corte um cubo em pedacinhos: o volume não muda, a superfície explode. Nanopartículas são quase só superfície, e por isso reagem tanto.
$ \frac AV=\frac6a
%% alcance 7.4 | cam 0.6;0.4 | mover n;2;1;5;1;Cortes por lado | mover g;0.15;0;0.4;0.01;Afastar | cada i;0;4 > cada j;0;4 > cada k;0;4 > caixa ((i+0.5)/n-0.5)*2.4*(1+g);((j+0.5)/n-0.5)*2.4*(1+g);((k+0.5)/n-0.5)*2.4*(1+g);2.4/n;2.4/n;2.4/n # azul; se i<n&&j<n&&k<n&&(i==0||j==0||k==0||i==n-1||j==n-1||k==n-1) | fala {n^3|0} cubinhos: a superfície ficou {n|0} vezes maior, com o mesmo volume.
? Um cubo de 1 cm é cortado em cubinhos de 1 mm. Quantas vezes a área cresce?
- Fator de corte. :: \frac{10}{1}
* 10 vezes, de 6 para 60 cm²
! 6/0.1/(6/1) = 10

## Pontos quânticos
O mesmo material muda de cor com o tamanho: grão menor, luz mais azul. Estão nas televisões, e deram o Nobel de 2023.
$ E=E_g+\frac{h^2}{8\mu R^2}
% x 1;6 | y 1.6;3.4 | eixos Diâmetro do grão (nm);Energia da luz (eV) | mover d;3;1.9;5.9;0.05;Diâmetro;nm | curva min(4,1.74+3.0/x^2+0.6/x) # azul; grosso | ponto d;1.74+3.0/d^2+0.6/d # ouro; grosso; nome {1240/(1.74+3.0/d^2+0.6/d)|0} nm | fala {1240/(1.74+3/d^2+0.6/d)<490 ? "Brilha azul." : 1240/(1.74+3/d^2+0.6/d)<570 ? "Brilha verde." : 1240/(1.74+3/d^2+0.6/d)<600 ? "Brilha amarelo." : "Brilha laranja ou vermelho."} Modelo simplificado do seleneto de cádmio.
? Uma caixa quântica com metade do tamanho tem energia de confinamento quantas vezes maior?
- Inverso do quadrado. :: 2^2
* 4 vezes
! 2^2 = 4

## Grafeno, nanotubos e compósitos
Uma folha de um átomo de espessura, 200 vezes mais forte que o aço. Enrolada, é nanotubo. Fibra com resina dá avião e bicicleta leves.
$ E_c=V_fE_f+(1-V_f)E_m
%% alcance 7.6 | cam 0.7;0.35 | mover t;0.6;0.02;1;0.01;Enrolar a folha | var r;0.95/t | cada i;-7;7 > cada j;-4;4 > ponto r*sin((i*0.4+(j%2)*0.2)/r);r*(1-cos((i*0.4+(j%2)*0.2)/r))-0.9*t;j*0.36 # azul | cada i;-7;6 > cada j;-4;4 > seg r*sin((i*0.4+(j%2)*0.2)/r);r*(1-cos((i*0.4+(j%2)*0.2)/r))-0.9*t;j*0.36;r*sin(((i+1)*0.4+(j%2)*0.2)/r);r*(1-cos(((i+1)*0.4+(j%2)*0.2)/r))-0.9*t;j*0.36 # escuro; se (i+j)%2==0 | cada i;-7;7 > cada j;-4;3 > seg r*sin((i*0.4+(j%2)*0.2)/r);r*(1-cos((i*0.4+(j%2)*0.2)/r))-0.9*t;j*0.36;r*sin((i*0.4+((j+1)%2)*0.2)/r);r*(1-cos((i*0.4+((j+1)%2)*0.2)/r))-0.9*t;(j+1)*0.36 # cinza | fala {t<0.1 ? "Folha quase plana: grafeno." : t>0.95 ? "Fechou: nanotubo." : "Enrolando a folha de carbono."} Desenho esquemático.
? Compósito com 60% de fibra de 230 GPa em resina de 3 GPa. Qual a rigidez?
- Regra das misturas. :: 0,6\cdot230+0,4\cdot3
* 139 GPa
! 0.6*230+0.4*3 = 139.2
`;
