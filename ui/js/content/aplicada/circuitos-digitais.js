export default String.raw`
# Circuitos digitais e processador | intermediario
> Da porta lógica ao processador, com a álgebra de Boole.

## Portas lógicas
Transistores fazem portas, portas fazem contas. Com só NÃO-E dá para montar qualquer circuito.
$ S=A\cdot\overline B+\overline A\cdot B
%= verdade | e,ou,nand,xor
? Qual porta acende só quando as entradas são diferentes?
- Confira a tabela. :: 0\oplus1=1
* OU exclusivo

## Somador
Somar bits: a soma é OU exclusivo, o "vai um" é E. Encadeando, soma-se qualquer tamanho.
$ S=A\oplus B\oplus C,\qquad C_{out}=AB+C(A\oplus B)
%= somador
? Some 0110 + 0111.
- 6 + 7. :: 13=1101_2
* 1101
! 6+7 = 13

## Memória e relógio
Um circuito que realimenta a si mesmo lembra: é o **flip-flop**. Um relógio dá o compasso, bilhões de vezes por segundo.
$ Q_{n+1}=D\ \ \text{na subida do relógio}
% x 0;8 | y -0.4;6.4 | razao 2.6 | eixos nao | tempo t;0;8;8 | curva 4.6+(floor(2*x)%2==0 ? 0 : 1);0;8 # claro | curva 2.5+((x>0.7&&x<2.2)||(x>3.3&&x<3.9)||(x>5.2&&x<7.1) ? 1 : 0);0;8 # laranja | curva 0.4+(floor(x+0.5)<1 ? 0 : (floor(x+0.5)-0.5>0.7&&floor(x+0.5)-0.5<2.2)||(floor(x+0.5)-0.5>3.3&&floor(x+0.5)-0.5<3.9)||(floor(x+0.5)-0.5>5.2&&floor(x+0.5)-0.5<7.1) ? 1 : 0);0;t+0.01 # azul; grosso | vert t # ouro; tracejado | texto 0.4;6;relógio # claro | texto 0.4;3.9;entrada # laranja | texto 0.4;1.8;saída # azul | fala A saída só copia a entrada no instante em que o relógio sobe. Entre as subidas, ela guarda o valor.
? Quantos flip-flops guardam um número de 0 a 1000?
- Menor potência de 2 acima. :: 2^{10}=1024
* 10
! ceil(log2(1001)) = 10

## Dentro do processador
Buscar a instrução, entender, executar, guardar. Bilhões de vezes por segundo. A memória rápida (**cache**) evita esperar a lenta.
$ t=\frac{\text{instruções}\times\text{CPI}}{\text{frequência}}
% x -5;5 | y -2.6;2.6 | eq | eixos nao | tempo t;0;4;4 | ret -2.6;1.2;2.4;1 # azul; nome buscar; cheio; luz t<1 ? 0.8 : 0.15 | ret 2.6;1.2;2.4;1 # azul; nome decodificar; cheio; luz t>=1&&t<2 ? 0.8 : 0.15 | ret 2.6;-1.2;2.4;1 # azul; nome executar; cheio; luz t>=2&&t<3 ? 0.8 : 0.15 | ret -2.6;-1.2;2.4;1 # azul; nome guardar; cheio; luz t>=3 ? 0.8 : 0.15 | seta -1.3;1.2;1.3;1.2 # claro | seta 2.6;0.6;2.6;-0.6 # claro | seta 1.3;-1.2;-1.3;-1.2 # claro | seta -2.6;-0.6;-2.6;0.6 # claro | fala {t<1 ? "Lê a próxima instrução na memória." : t<2 ? "Descobre o que ela pede." : t<3 ? "A unidade de cálculo faz a conta." : "O resultado vai para um registrador."}
? 6 bilhões de instruções, 0,5 ciclo cada, a 3 GHz. Quanto tempo leva?
- Aplique. :: \frac{6\cdot10^9\cdot0,5}{3\cdot10^9}
* 1 s
! 6e9*0.5/3e9 = 1
`;
