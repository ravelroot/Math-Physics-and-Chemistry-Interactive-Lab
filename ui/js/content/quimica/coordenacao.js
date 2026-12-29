export default String.raw`
# Química de coordenação | avancado
> Metais no centro, moléculas em volta, cores fortes.

## Complexos
Um metal recebe pares de elétrons de **ligantes**. O número de ligantes é o de coordenação: 4 ou 6 em geral. Hemoglobina, clorofila e vitamina B12 são complexos.
$ [\text{Cu(NH}_3)_4]^{2+},\qquad[\text{Fe(CN)}_6]^{4-}
%% alcance 7.4 | cam 0.6;0.35 | escolha m;hexacianoferro;Complexo;hexacianoferro=Ferro com 6 ligantes,tetraamincobre=Cobre com 4 ligantes | mover e;1;0.6;1.3;0.02;Tamanho | mol m;e | fala {m=="hexacianoferro" ? "Hexacianoferrato: octaedro, base do pigmento azul da Prússia." : "Tetraamincobre: quadrado plano, azul intenso."}
? Qual o nox do ferro em $[\text{Fe(CN)}_6]^{4-}$?
- Cada CN tem −1. :: x-6=-4
* +2
! 6-4 = 2

## Campo cristalino e cor
Os ligantes separam os orbitais $d$ em dois grupos. O elétron pula entre eles absorvendo uma cor, e vemos a **complementar**. Daí o vermelho do rubi e o azul do cobre.
$ \Delta_o=\frac{hc}{\lambda}
% x -1;11 | y -3;3.4 | eixos nao | mover D;2.3;1.6;3.2;0.02;Separação Δ;eV | tempo t;0;1;2.4 | cada k;0;4 > seg 0.2;k*0.12-0.24;2.4;k*0.12-0.24 # claro; fino | cada k;0;1 > seg 4.2+k*1.6;0.6*D;5.4+k*1.6;0.6*D # rosa; grosso | cada k;0;2 > seg 3.5+k*1.6;-0.4*D;4.7+k*1.6;-0.4*D # azul; grosso | seg 2.4;0;4.1;0.6*D # escuro; tracejado | seg 2.4;0;3.4;-0.4*D # escuro; tracejado | ponto 4.8;-0.4*D+D*min(1,1.6*t) # ouro; grosso | seta 8.6;0.6*D;8.6;-0.4*D # ouro; grosso | texto 9.7;0.1*D;{1240/D|0} nm # ouro; grosso | fala Absorve {1240/D|0} nm e aparece {1240/D<430 ? "amarelo-esverdeado" : 1240/D<490 ? "laranja" : 1240/D<560 ? "vermelho-púrpura" : 1240/D<590 ? "violeta" : 1240/D<630 ? "azul" : "verde-azulado"}. Ligante forte aumenta a separação.
? Um complexo absorve em 500 nm. Qual o Δ, em eV?
- Converta. :: \frac{1240}{500}
* 2,48 eV
! 1240/500 = 2.48

## Organometálicos e catálise
Metal ligado a carbono: catalisadores que fazem plásticos, remédios e perfumes. O metal segura as peças perto e solta o produto pronto, milhares de vezes.
$ \text{TON}=\frac{n_{\text{produto}}}{n_{\text{catalisador}}}
% x -4;4 | y -2.5;2.5 | eq | eixos nao | tempo t;0;4;6 | circ 0;0;1.6 # cinza | circ 1.6*cos(pi/2-t*pi/2);1.6*sin(pi/2-t*pi/2);0.36 # ouro; cheio; nome M | circ t<1 ? 3.4-1.4*t : 2*1.02*cos(pi/2-t*pi/2)+0.55;t<1 ? 1.6-1.6*t+0.5 : 2.05*sin(pi/2-t*pi/2)+0.35;0.24 # azul; cheio; se t<3 | circ t<2 ? 2.6-0.6*t : 2.05*cos(pi/2-t*pi/2)-0.5;t<2 ? -3+0.55*t : 2.05*sin(pi/2-t*pi/2)-0.35;0.24 # laranja; cheio; se t>=1&&t<3 | circ -2.2-1.4*(t-3);0.3+1.2*(t-3);0.24 # azul; cheio; se t>=3 | circ -1.75-1.4*(t-3);0.3+1.2*(t-3);0.24 # laranja; cheio; se t>=3 | texto 2.7;0.9;entra A # azul | texto 1.4;-2.2;entra B # laranja | texto -2.9;-0.4;sai A–B # verde | fala O metal pega A, pega B, junta os dois, solta o produto e volta ao começo.
? 0,01 mol de catalisador gera 50 mol de produto. Qual o número de ciclos?
- Divida. :: \frac{50}{0,01}
* 5.000
! 50/0.01 = 5000
`;
