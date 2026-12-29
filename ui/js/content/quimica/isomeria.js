export default String.raw`
# Isomeria | intermediario
> Mesma fórmula, moléculas diferentes.

## Isomeria plana
Mudam a cadeia, a posição do grupo ou a função. C₂H₆O pode ser etanol, líquido de beber, ou éter, um gás.
$ \text C_4\text H_{10}:2\quad\text C_5\text H_{12}:3\quad\text C_{10}\text H_{22}:75
%% alcance 8.8 | cam 0.5;0.35 | escolha m;butano;Isômero;butano=Butano ferve a 0 °C,isobutano=Isobutano ferve a −12 °C,etanol=Etanol ferve a 78 °C,eter=Éter ferve a −24 °C | mover e;1.25;0.8;1.7;0.05;Tamanho | mol m;e | fala {m=="butano"||m=="isobutano" ? "Isômeros de cadeia do C₄H₁₀." : "Isômeros de função do C₂H₆O."}
? Quantos isômeros planos tem o C₅H₁₂?
- Reto, com um ramo, com dois ramos. :: \text{pentano, metilbutano, dimetilpropano}
* 3
! 1+1+1 = 3

## Isomeria geométrica
A dupla não gira. Com grupos iguais do mesmo lado é **cis**, em lados opostos é **trans**. Gordura trans é isso.
$ \text{cis}\ne\text{trans}
%% alcance 8.8 | cam 0.2;0.8 | escolha m;cisbuteno;Isômero;cisbuteno=Cis,transbuteno=Trans | mover e;1.35;0.8;1.8;0.05;Tamanho | mol m;e | fala {m=="cisbuteno" ? "Cis: os dois grupos do mesmo lado. A molécula é um pouco polar e ferve a 4 °C." : "Trans: em lados opostos. Mais reta, empacota melhor, ferve a 1 °C."}
? O 1,1-dicloroeteno tem isomeria cis-trans?
- Um carbono da dupla tem dois Cl iguais. :: \text{Cl}_2\text C=\text{CH}_2
* Não

## Isomeria óptica
Carbono com **quatro grupos diferentes** tem gêmeo de espelho, como a mão direita e a esquerda. No corpo só um encaixa. Na talidomida, um acalmava e o outro causava malformações.
$ 2^n\ \text{isômeros para}\ n\ \text{carbonos quirais}
%% alcance 8.6 | cam 0.12;0.22 | mover g;0;0;360;5;Girar a da direita;° | mol clorofluor;1.1;0;-2 | mol espelhado;1.1;0;2;0;g*pi/180 | poli -1.7;0;-1.7;1.7;0;-1.7;1.7;0;1.7;-1.7;0;1.7 # cinza; luz 0.25 | fala O plano cinza é um espelho. Por mais que se gire uma, ela nunca se encaixa na outra.
? Quantos isômeros ópticos ativos tem uma molécula com 3 carbonos quirais diferentes?
- Aplique. :: 2^3
* 8
! 2^3 = 8
`;
