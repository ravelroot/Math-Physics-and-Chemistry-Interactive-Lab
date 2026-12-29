export default String.raw`
# Conformações e efeitos eletrônicos | avancado
> Moléculas giram, dobram e puxam elétrons.

## Rotação e projeção de Newman
A ligação simples gira. Grupos frente a frente se incomodam: é o **eclipsado**. Desencontrados descansam: é o **alternado**.
$ E=\frac{E_0}2(1+\cos3\phi)
% x -3;7 | y -2.2;2.4 | eixos nao | mover a;60;0;360;1;Giro;° | tempo t;0;1;1 | circ 0;0;1.1 # claro | cada k;0;2 > seg 0;0;1.8*sind(120*k);1.8*cosd(120*k) # azul; grosso | cada k;0;2 > seg 1.1*sind(120*k+a);1.1*cosd(120*k+a);1.95*sind(120*k+a);1.95*cosd(120*k+a) # laranja; grosso | cada k;0;2 > ponto 1.85*sind(120*k);1.85*cosd(120*k) # azul; grosso | cada k;0;2 > ponto 2*sind(120*k+a);2*cosd(120*k+a) # laranja; grosso | param 3.2+3.6*u/360;-1.2+1.1*(1+cosd(3*u));0;360 # cinza | ponto 3.2+3.6*a/360;-1.2+1.1*(1+cosd(3*a)) # ouro; grosso | texto 5;1.6;energia # claro | fala Etano: {6*(1+cosd(3*a))|1} kJ/mol. {cosd(3*a)>0.9 ? "Eclipsado: o pior." : cosd(3*a)<-0.9 ? "Alternado: o melhor." : ""}
? Qual a barreira de rotação do etano?
- Diferença entre os dois. :: 12\ \text{kJ/mol}
* 12 kJ/mol
! 6*(1+cosd(0)) = 12

## Cicloexano: cadeira e barco
O anel não é plano. Na **cadeira**, todos os ângulos ficam em 109,5°. Metade dos hidrogênios fica em pé, metade de lado.
$ E_{\text{barco}}-E_{\text{cadeira}}\approx23\ \text{kJ/mol}
%% alcance 7.4 | cam 0.5;0.25 | mover e;1.2;0.7;1.5;0.05;Tamanho | mol ciclohexano;e | fala Forma de cadeira. A temperatura ambiente, ela vira para a outra cadeira 100 mil vezes por segundo.
? Que ângulo teria o cicloexano se fosse plano?
- Hexágono. :: 120°
* 120°, longe dos 109,5° preferidos
! (6-2)*180/6 = 120

## Efeito indutivo e ressonância
Átomos gulosos puxam elétrons pela cadeia. E duplas alternadas espalham a carga, o que estabiliza. Assim se prevê acidez e onde a reação acontece.
$ \text{CCl}_3\text{COOH}\ (pK_a\,0,7)<\text{CH}_3\text{COOH}\ (pK_a\,4,8)
% x -0.6;3.6 | y 0;5.6 | eixos nao | mover n;1;0;3;1;Cloros no ácido acético | barras n==0 ? 4.76 : n==1 ? 2.86 : n==2 ? 1.29 : 0.65;0;3 # azul | cada k;0;3 > texto k;(k==0 ? 4.76 : k==1 ? 2.86 : k==2 ? 1.29 : 0.65)+0.25;{k==0 ? 4.76 : k==1 ? 2.86 : k==2 ? 1.29 : 0.65|2} # branco; grosso | cada k;0;3 > texto k;0.25;{k|0} Cl # ouro; grosso | seta n;5.5;n;(n==0 ? 4.76 : n==1 ? 2.86 : n==2 ? 1.29 : 0.65)+0.5 # laranja; grosso | fala pKa com {n|0} cloros. Cada um puxa elétrons e ajuda o próton a sair. De 0 a 3 cloros o ácido fica {10^(4.76-0.65)|0} vezes mais forte.
? Um pKa cai de 4,8 para 2,8. Quantas vezes o ácido ficou mais forte?
- Escala log. :: 10^2
* 100 vezes
! 10^(4.8-2.8) = 100
`;
