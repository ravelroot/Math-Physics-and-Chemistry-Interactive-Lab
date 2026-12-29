export default String.raw`
# Álgebra booleana | avancado
> Só dois valores, verdadeiro e falso, e três operações. Todo computador é feito disso.

## Operações e leis
**E** só é 1 se os dois forem 1. **OU** é 1 se pelo menos um for. **NÃO** inverte. As leis lembram as da álgebra comum, com surpresas: $A+A=A$ e $A+BC=(A+B)(A+C)$.
$ A\cdot\bar A=0,\quad A+\bar A=1
$ A+AB=A
$ A+BC=(A+B)(A+C)
%= verdade | e,ou,nao,xor
? Simplifique $A+\bar AB$.
- Distribua o OU. :: (A+\bar A)(A+B)
- $A+\bar A=1$. :: A+B
* $A+B$

## Leis de De Morgan
Negar um **e** vira **ou** das negações, e vice-versa. Por isso só portas NAND bastam para construir qualquer circuito.
$ \overline{A\cdot B}=\bar A+\bar B
$ \overline{A+B}=\bar A\cdot\bar B
%= verdade | nand,A'+B'=(!A)||(!B),nor,A'·B'=(!A)&&(!B)
? Negue a frase "está frio e chovendo".
- Aplique De Morgan. :: \overline{F\cdot C}=\bar F+\bar C
* Não está frio ou não está chovendo.

## Portas lógicas e circuitos
Cada operação vira uma porta com transistores. Ligando portas, o circuito soma, compara e guarda bits.
A função da figura liga um alarme quando está armado (A) e a porta (B) ou a janela (C) abre.
$ S=A\cdot(B+C)
%= verdade | B+C=B||C,S=A&&(B||C) | A,B,C
? Escreva a expressão de uma lâmpada ligada por dois interruptores em paralelo.
- Basta um fechado para acender. :: L=A+B
* $L=A+B$

## Formas canônicas e mapa de Karnaugh
De qualquer tabela sai uma expressão: some um produto para cada linha que dá 1. O mapa de Karnaugh arruma as linhas para que vizinhas difiram em um só bit. Grupos de 2, 4 ou 8 uns eliminam variáveis.
$ f=\bar AB+AB=(\bar A+A)B=B
% x -0.6;8.6 | y -0.4;4.4 | eq | eixos nao | atos p;2.5;O mapa tem uma célula por linha da tabela.;Quatro uns lado a lado: A e B mudam, C não. Grupo vale C.;Dois uns na coluna: grupo vale A · B.;Resultado: S = C + A · B, com bem menos portas. | cada i;0;3 > cada j;0;1 > ret 2.5+i*1.4;2.5-j*1.4;1.36;1.36 # cinza | texto 2.5;3.55;00 # claro | texto 3.9;3.55;01 # claro | texto 5.3;3.55;11 # claro | texto 6.7;3.55;10 # claro | texto 1.4;2.4;C = 0 # claro | texto 1.4;1;C = 1 # claro | texto 1.2;3.55;AB # claro | texto 2.5;2.35;0 | texto 3.9;2.35;0 | texto 5.3;2.35;1 # ouro; grosso | texto 6.7;2.35;0 | cada i;0;3 > texto 2.5+i*1.4;0.95;1 # ouro; grosso | ret 4.6;1.1;5.4;1.16 # azul; grosso; se p>=1 | ret 5.3;1.8;1.12;2.56 # laranja; grosso; se p>=2 | texto 4.6;-0.1;S = C + A · B # ouro; grosso; se p>=3
? Simplifique $\bar A\bar BC+\bar ABC+A\bar BC+ABC$.
- $C$ aparece em todos. :: C(\bar A\bar B+\bar AB+A\bar B+AB)
- O parêntese cobre todos os casos e vale 1. :: C\cdot1
* $C$

## Somador binário
Somar bits é lógica: o resultado é o OU exclusivo, e o "vai um" é o E. Encadeando somadores completos, o processador soma números de qualquer tamanho.
$ S=A\oplus B\oplus C_{in}
$ C_{out}=AB+C_{in}(A\oplus B)
%= somador
? Some em binário $1011+0110$.
- Coluna a coluna, com vai um. :: 1011_2+0110_2=10001_2
- Confira em decimal. :: 11+6=17
* $10001_2$
! 11+6 = 17
`;
