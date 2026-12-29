export default String.raw`
# Inteligência artificial generativa | avancado
> Como uma máquina escreve, desenha e responde.

## Palavras como vetores
Cada pedaço de texto (**token**) vira uma lista de números. Palavras parecidas ficam perto. Com vetores dá para buscar por significado.
$ \cos\theta=\frac{\vec u\cdot\vec v}{\lVert\vec u\rVert\lVert\vec v\rVert}
% x -0.5;5 | y -0.5;4 | eq | eixos nao | mover a;35;0;90;1;Ângulo da palavra buscada;° | seta 0;0;3.4*cosd(68);3.4*sind(68) # azul; grosso; nome gato | seta 0;0;3.6*cosd(54);3.6*sind(54) # azul; grosso; nome cachorro | seta 0;0;3.6*cosd(14);3.6*sind(14) # laranja; grosso; nome carro | seta 0;0;3*cosd(a);3*sind(a) # ouro; grosso; nome busca | fala Semelhança com gato {cosd(a-68)|2}, com cachorro {cosd(a-54)|2} e com carro {cosd(a-14)|2}. Na prática são centenas ou milhares de dimensões, não duas.
? Qual a semelhança entre $(1;0;1)$ e $(1;1;0)$?
- Produto escalar 1, tamanhos $\sqrt2$. :: \frac{1}{\sqrt2\sqrt2}
* 0,5
! 1/(sqrt(2)*sqrt(2)) = 0.5

## Atenção e transformadores
Para entender uma palavra, o modelo olha para as outras e decide quanto cada uma importa. A **atenção** é uma média com pesos.
$ \text{atenção}(Q,K,V)=\text{softmax}\left(\frac{QK^T}{\sqrt{d}}\right)V
% x -0.4;10.6 | y -0.8;4.6 | eixos nao | mover w;6;0;6;1;Palavra que olha | cada k;0;6 > ret 0.9+k*1.45;0.6;1.32;0.8 # cheio; cor k==w ? "ouro" : "azul"; nome {k==0 ? "o" : k==1 ? "gato" : k==2 ? "subiu" : k==3 ? "na" : k==4 ? "mesa" : k==5 ? "porque" : "ele"} | cada k;0;6 > param 0.9+w*1.45+(k-w)*1.45*u;1.1+(0.5+0.42*abs(k-w))*4*u*(1-u);0;1 # laranja; grosso; luz w==6&&k==1 ? 1 : w==2&&k==1 ? 0.9 : w==4&&k==2 ? 0.8 : abs(k-w)==1 ? 0.35 : 0.12; se k!=w | fala {w==6 ? "“ele” olha principalmente para “gato”: é a quem se refere." : w==2 ? "“subiu” procura quem subiu: “gato”." : "Cada palavra reparte a atenção entre as outras."} Pesos ilustrativos.
? O softmax de duas notas iguais dá que pesos?
- Mesma exponencial. :: \frac{e^a}{2e^a}
* 0,5 e 0,5
! exp(2)/(2*exp(2)) = 0.5

## Escolher a próxima palavra
O modelo dá uma chance a cada palavra possível e sorteia. A **temperatura** controla a ousadia: baixa repete o óbvio, alta inventa. Ele pode errar com confiança, por isso se confere a resposta.
$ p_i=\frac{e^{z_i/T}}{\sum_je^{z_j/T}}
% x -0.7;5.7 | y -0.12;1.08 | eixos nao | mover T;1;0.1;3;0.05;Temperatura | var s;exp(3/T)+exp(2.2/T)+exp(1.4/T)+exp(0.6/T)+exp(-0.2/T)+exp(-1/T) | barras exp((3-0.8*n)/T)/s;0;5 # azul | cada k;0;5 > texto k;exp((3-0.8*k)/T)/s+0.06;{100*exp((3-0.8*k)/T)/s|0}% # branco | cada k;0;5 > texto k;-0.07;{k==0 ? "azul" : k==1 ? "claro" : k==2 ? "limpo" : k==3 ? "cinza" : k==4 ? "lindo" : "roxo"} # ouro; grosso | fala “O céu está …” {T<0.4 ? "Quase sempre a mesma palavra." : T>2 ? "Quase tudo pode sair." : "Equilíbrio entre seguro e variado."}
? Com notas 2 e 0 e $T=1$, qual a chance da primeira?
- Softmax. :: \frac{e^2}{e^2+1}
* 88%
! exp(2)/(exp(2)+1) = 0.8808

## Busca com contexto e agentes
O modelo não sabe tudo. Em **RAG**, buscam-se trechos nos seus documentos e o modelo responde com base neles. Um **agente** decide passos e usa ferramentas, sempre com limites.
$ \text{resposta}=f(\text{pergunta}+\text{trechos})
% x -5;5.4 | y -2.4;2.4 | eixos nao | tempo t;0;4;6 | seta -3.1;0;0.8;0 # escuro | ret -4;0;1.7;0.9 # ouro; nome pergunta; cheio; luz t<1 ? 0.8 : 0.2 | ret -1.2;1.3;2;0.9 # azul; nome vetores; cheio; luz t>=1&&t<2 ? 0.8 : 0.2 | ret -1.2;-1.3;2;0.9 # laranja; nome documentos; cheio; luz t>=1&&t<2 ? 0.8 : 0.2 | ret 1.7;0;1.7;0.9 # azul; nome modelo; cheio; luz t>=2&&t<3 ? 0.8 : 0.2 | ret 4.3;0;1.7;0.9 # verde; nome resposta; cheio; luz t>=3 ? 0.8 : 0.2 | seta -3.1;0.3;-2.3;1.1 # claro | seta -1.2;-0.8;-1.2;0.8 # claro | seta -0.1;1.1;0.9;0.3 # claro | seta 2.6;0;3.4;0 # claro | fala {t<1 ? "A pergunta vira um vetor." : t<2 ? "Buscam-se os trechos mais parecidos nos documentos." : t<3 ? "O modelo lê pergunta e trechos juntos." : "Responde citando de onde tirou."}
? Um texto de 9.000 tokens é cortado em trechos de 500. Quantos trechos?
- Sem sobreposição. :: \frac{9000}{500}
* 18
! 9000/500 = 18
`;
