export default String.raw`
# Leis das massas e fórmulas | basico
> As contas que provaram que átomos existem.

## Lavoisier, Proust e Dalton
A massa se conserva. Cada substância tem sempre a mesma proporção: a água é 1 para 8, em qualquer lugar do universo.
$ \frac{m_{\text O}}{m_{\text H}}=8\ \text{na água}
% x 0;10 | y 0;90 | eixos Hidrogênio usado (g);Massa (g) | mover h;4;0;9.5;0.1;Hidrogênio;g | curva 8*x # laranja; grosso; nome oxigênio | curva 9*x # azul; grosso; nome água | ponto h;8*h # ouro; grosso | ponto h;9*h # ouro; grosso | fala {h|1} g de hidrogênio pedem {8*h|1} g de oxigênio e dão {9*h|1} g de água. Se sobrar um dos dois, sobra.
? Quanta água se forma de 3 g de H₂ com 30 g de O₂?
- 3 g pedem 24 g. Sobram 6. :: 3+24
* 27 g
! 3+24 = 27

## Fórmula percentual e mínima
Da porcentagem à fórmula: divida cada uma pela massa atômica e ache os menores inteiros.
$ \text{CH}_2\text O:\ 40\%\,\text C,\ 6,7\%\,\text H,\ 53,3\%\,\text O
%= molar | CH2O
? 80% de C e 20% de H. Qual a fórmula mínima?
- Divida por 12 e por 1. :: 6,67:20=1:3
* CH₃
! 20/(80/12) = 3

## Fórmula molecular e estrutural
A mínima mostra a proporção, a molecular mostra a quantidade real, a estrutural mostra quem está ligado a quem.
$ n=\frac{M}{M_{\text{mínima}}}
%% alcance 7.4 | cam 0.5;0.35 | escolha m;etileno;Molécula;etileno=C₂H₄,ciclohexano=C₆H₁₂,propano=C₃H₈ | mover e;1.3;0.8;1.6;0.05;Tamanho | mol m;e | fala {m=="etileno" ? "Mínima CH₂, molecular C₂H₄." : m=="ciclohexano" ? "Mínima CH₂ também, mas a molecular é C₆H₁₂." : "Mínima e molecular são iguais: C₃H₈."}
? Fórmula mínima CH₂O e massa molar 180. Qual a molecular?
- Mínima pesa 30. :: \frac{180}{30}=6
* C₆H₁₂O₆
! 180/30 = 6
`;
