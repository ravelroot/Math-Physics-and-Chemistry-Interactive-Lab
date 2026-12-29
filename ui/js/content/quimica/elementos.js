export default String.raw`
# Os elementos e suas famílias | intermediario
> De onde vieram e o que fazem.

## Metais: dos alcalinos aos de transição
**Alcalinos** explodem na água. **Alcalino-terrosos** fazem ossos e fogos. **De transição** dão ferramentas, cores e catalisadores.
$ 2\text{Na}+2\text H_2\text O\to2\text{NaOH}+\text H_2
% x -0.6;5.6 | y 0;4.4 | eixos nao | mover n;1;0;4;1;Metal alcalino | tempo t;0;1;1.6 | barras n==0 ? 1 : n==1 ? 1.7 : n==2 ? 2.5 : n==3 ? 3.2 : 3.9;0;4 # laranja | cada k;0;4 > texto k;0.2;{k==0 ? "Li" : k==1 ? "Na" : k==2 ? "K" : k==3 ? "Rb" : "Cs"} # branco; grosso | cada k;0;7 > ponto n+0.7*((t+k/8)%1)*cos(k*0.8);(n==0 ? 1 : n==1 ? 1.7 : n==2 ? 2.5 : n==3 ? 3.2 : 3.9)+(0.15+0.12*n)*((t+k/8)%1)*(1+sin(k*0.8)) # ouro | fala {n==0 ? "Lítio: borbulha calmo." : n==1 ? "Sódio: vira bolinha e corre." : n==2 ? "Potássio: pega fogo lilás." : n==3 ? "Rubídio: explode." : "Césio: estilhaça o vidro."} Quanto maior o átomo, mais fácil perder o elétron.
? Quanto hidrogênio (mol) sai de 4,6 g de sódio (23 g/mol)?
- 2 Na dão 1 H₂. :: \frac{0,2}{2}
* 0,1 mol
! 4.6/23/2 = 0.1

## Não metais e gases nobres
**Halogênios** desinfetam e reagem com quase tudo. **Oxigênio e enxofre** estão na vida. **Gases nobres** não ligam para ninguém e brilham em letreiros.
$ \text F_2>\text{Cl}_2>\text{Br}_2>\text I_2\ \text{(reatividade)}
% x -5;5 | y -2;2.2 | eixos nao | escolha g;2;Gás no tubo;1=Hélio,2=Neônio,3=Argônio,4=Criptônio | tempo t;0;6.2832;2 | ret 0;0.6;8;0.9 # cheio; cor g==1 ? "ouro" : g==2 ? "laranja" : g==3 ? "azul" : "claro"; luz 0.7+0.12*sin(3*t) | seg -4.6;0.6;-4;0.6 # claro; grosso | seg 4;0.6;4.6;0.6 # claro; grosso | texto 0;-0.9;{g==1 ? "amarelo-rosado" : g==2 ? "vermelho-alaranjado" : g==3 ? "azul-violeta" : "branco-esverdeado"} # branco; grosso | fala A corrente excita os átomos e cada gás devolve a sua cor. A camada cheia explica por que não reagem.
? O cloro (Cl₂) desloca o brometo? Escreva.
- Cloro é mais reativo que bromo. :: \text{Cl}_2+2\text{Br}^-\to2\text{Cl}^-+\text{Br}_2
* Sim

## De onde vêm os elementos
Hidrogênio e hélio nasceram no Big Bang. Até o ferro, dentro das estrelas. Ouro e urânio, em explosões e colisões de estrelas de nêutrons.
$ 3\,^4\text{He}\to{}^{12}\text C+\gamma
% x 0;93 | y -2;11 | eixos Número atômico;Abundância no universo (log) | mover z;26;1;92;1;Elemento | curva x<1.5 ? 10.5 : x<2.5 ? 9.7 : x<5.5 ? 0.8 : x<27 ? 7.2-0.09*(x-6)+(x>23 ? 0.9*(x-23)*0.35 : 0)+0.45*cos(pi*x) : x<30 ? 5.8-1.2*(x-27) : max(-1.6,1.9-0.045*(x-30)+0.25*cos(pi*x)) # azul | vert z # ouro; tracejado | fala {z==1||z==2 ? "Nasceu nos primeiros minutos do universo." : z<=5 ? "Raro: feito por raios cósmicos." : z<=26 ? "Forjado dentro das estrelas." : "Feito em explosões de estrelas ou colisões de estrelas de nêutrons."} Curva esquemática, com pares mais comuns que ímpares.
? Por que a fusão nas estrelas para no ferro?
- É o núcleo mais estável. :: 8,8\ \text{MeV por partícula}
* Porque fundir além dele gasta energia
`;
