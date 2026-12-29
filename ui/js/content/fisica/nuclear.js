export default String.raw`
# Física atômica e nuclear | avancado
> Do espectro de uma lâmpada à energia das estrelas.

## Níveis de energia e espectros
O elétron só ocupa certos degraus. Ao descer, solta um fóton com a diferença exata. Cada elemento tem seu código de barras de cores, e assim se descobre do que são feitas as estrelas.
$ E_n=-\frac{13,6}{n^2}\ \text{eV},\qquad\frac1\lambda=R\left(\frac1{n_f^2}-\frac1{n_i^2}\right)
% x -0.5;10 | y -15;1.5 | eixos nao | mover n;3;2;6;1;Nível de partida | escolha f;2;Nível de chegada;1=1 (Lyman),2=2 (Balmer) | tempo t;0;1;2.4 | cada k;1;6 > seg 0.5;-13.6/k^2;6;-13.6/k^2 # azul | cada k;1;4 > texto 6.9;-13.6/k^2-0.2;n = {k|0} # claro | var a;max(n,f+1) | var E;13.6*(1/f^2-1/a^2) | seta 2.5;-13.6/a^2;2.5;-13.6/f^2 # laranja; grosso | ponto 2.5;-13.6/a^2+(13.6/a^2-13.6/f^2)*min(1,2*t) # ouro; grosso | curva -7+0.6*sin(9*x);3+max(0,2*t-1)*4;4.4+max(0,2*t-1)*4 # rosa; grosso; se t>0.5 | texto 8.4;-10;{1239.84/E|0} nm # ouro; grosso | fala De {a|0} para {f|0}: fóton de {E|2} eV, {1239.84/E|0} nm. {1239.84/E>380&&1239.84/E<750 ? "Luz visível." : "Ultravioleta, invisível."}
? Que cor sai quando o elétron do hidrogênio cai do nível 3 para o 2?
- Energia. :: 13,6\left(\frac14-\frac19\right)=1,89\ \text{eV}
- Comprimento. :: \frac{1240}{1,89}
* 656 nm, vermelho
! 1239.84/(13.6*(1/4-1/9)) = 656.4

## Decaimento radioativo
Ninguém sabe quando um núcleo vai decair, mas metade deles decai a cada **meia-vida**. Com o carbono-14 se descobre a idade de ossos e madeira.
$ N=N_0\left(\frac12\right)^{t/T_{1/2}},\qquad A=\lambda N
% x 0;40 | y 0;108 | eixos Tempo (milhares de anos);Carbono-14 restante (%) | mover t;11.5;0;39;0.1;Idade;mil anos | curva 100*0.5^(x/5.73) # azul; grosso | cada k;1;6 > seg 5.73*k;0;5.73*k;100*0.5^k # cinza; tracejado | ponto t;100*0.5^(t/5.73) # ouro; grosso; nome {100*0.5^(t/5.73)|1}% | fala Passaram {t/5.73|2} meias-vidas. Restam {100*0.5^(t/5.73)|2}% do carbono-14.
? Um osso tem 25% do carbono-14 original. Qual a idade?
- 25% são duas meias-vidas. :: 2\cdot5730
* 11.460 anos
! 2*5730 = 11460

## Radiações alfa, beta e gama
**Alfa** é um núcleo de hélio: pesado, para numa folha. **Beta** é um elétron rápido: para no alumínio. **Gama** é luz de altíssima energia: só enfraquece com chumbo ou muito concreto.
$ ^{238}_{92}\text U\to{}^{234}_{90}\text{Th}+{}^4_2\alpha
% x -1;12 | y -0.6;4.6 | eixos nao | tempo t;0;1;2.2 | ret 4;2;0.15;4.2 # claro; cheio | texto 4;-0.3;papel # claro | ret 6.5;2;0.5;4.2 # azul; cheio | ret 9.5;2;1.2;4.2 # cinza; cheio | texto 6.5;-0.3;alumínio # azul | texto 9.5;-0.3;chumbo # cinza | seta 0;3.4;min(3.85,11*t);3.4 # laranja; grosso; nome alfa | seta 0;2;min(6.2,11*t);2 # ouro; grosso; nome beta | seta 0;0.6;min(10.4,11*t);0.6 # rosa; grosso; nome gama | fala A alfa para no papel, a beta no alumínio e a gama só enfraquece no chumbo.
? O $^{14}_6\text C$ emite uma partícula beta. Em que elemento se transforma?
- Um nêutron vira próton. :: Z=7
* Nitrogênio-14

## Fissão e fusão
Núcleos médios são os mais bem amarrados. Quebrar os grandes (**fissão**) ou juntar os pequenos (**fusão**) libera energia. A fusão move as estrelas. A fissão, as usinas de Angra.
$ E=\Delta m\,c^2,\qquad1\ \text u=931,5\ \text{MeV}
% x 0;245 | y 0;9.6 | eixos Número de massa A;Ligação por partícula (MeV) | mover A;56;4;238;1;Núcleo A | curva x<4.5 ? 7.07*(x-1)/3.2 : 15.75-17.8*x^(-0.3333)-0.711*(x/(1.98+0.0155*x^0.6667))^2/x^1.3333-23.7*(1-2/(1.98+0.0155*x^0.6667))^2;1.3;245 # azul; grosso | var B;A<4.5 ? 7.07 : 15.75-17.8*A^(-0.3333)-0.711*(A/(1.98+0.0155*A^0.6667))^2/A^1.3333-23.7*(1-2/(1.98+0.0155*A^0.6667))^2 | ponto A;B # ouro; grosso; nome {B|2} | texto 30;2.4;fusão ganha energia # laranja | texto 185;5.4;fissão ganha energia # rosa | seta 12;1.6;45;1.6 # laranja | seta 230;4.7;150;4.7 # rosa | fala {A<45 ? "Núcleo leve: juntar libera energia." : A<75 ? "Perto do ferro, o mais estável de todos." : "Núcleo pesado: quebrar libera energia."}
? Numa reação a massa diminui 0,0189 u. Quanta energia sai?
- Converta. :: 0,0189\cdot931,5
* 17,6 MeV, a da fusão de deutério com trítio
! 0.0189*931.5 = 17.6
`;
