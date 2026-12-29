export default String.raw`
# Mol e estequiometria | basico
> A receita da química: quanto de cada um para fazer quanto do outro.

## Mol e massa molar
O **mol** é uma dúzia gigante: $6,022\cdot10^{23}$. Um mol de qualquer substância pesa, em gramas, o número da tabela periódica.
$ n=\frac mM,\qquad N=n\,N_A
%= molar | C6H12O6
? Quantas moléculas há em 9 g de água?
- Mols. :: \frac{9}{18}=0,5
- Moléculas. :: 0,5\cdot6,022\cdot10^{23}
* $3,01\cdot10^{23}$
! 9/18*6.022e23 = 3.011e23

## Cálculo estequiométrico
Balanceie, passe para mols, use a proporção e volte para gramas.
$ \frac{n_A}{a}=\frac{n_B}{b}
% x 0;50 | y 0;150 | eixos Metano queimado (g);Produtos (g) | mover m;16;0;48;0.5;Metano;g | curva x*44/16 # azul; grosso; nome CO₂ | curva x*36/16 # laranja; grosso; nome água | curva x*4 # rosa; tracejado; nome O₂ gasto | ponto m;m*44/16 # ouro; grosso | ponto m;m*36/16 # ouro; grosso | fala CH₄ + 2O₂ → CO₂ + 2H₂O. {m|1} g de metano gastam {m*4|1} g de O₂ e dão {m*2.75|1} g de CO₂ e {m*2.25|1} g de água.
= Massa de produto | in m;16;0;1000000;Massa do reagente;g | in M;16;1;2000;Massa molar do reagente;g/mol | in a;1;1;50;Coeficiente do reagente;;inteiro | in P;44;1;2000;Massa molar do produto;g/mol | in b;1;1;50;Coeficiente do produto;;inteiro | out Mols de reagente ; m/M ; mol ; 4 | out Massa de produto ; m/M*b/a*P ; g ; 3
? Quanto CO₂ sai da queima de 58 g de butano (C₄H₁₀, 58 g/mol)?
- 1 mol dá 4 mols de CO₂. :: 4\cdot44
* 176 g
! 58/58*4*44 = 176

## Reagente limitante e rendimento
Quem acaba primeiro manda na produção. É como sanduíche: com 10 pães e 3 queijos, saem 3. O **rendimento** compara o obtido com o teórico.
$ \eta=\frac{m_{\text{obtida}}}{m_{\text{teórica}}}
% x -0.6;11 | y -0.8;5 | eixos nao | mover h;6;0;10;1;Moléculas de H₂ | mover o;4;0;5;1;Moléculas de O₂ | var n;min(floor(h/2),o) | tempo t;0;1;3 | cada k;0;4 > circ 0.4;4.4-k*0.95;0.25 # branco; cheio; luz 0.5; se h>2*k | cada k;0;4 > circ 1;4.4-k*0.95;0.25 # branco; cheio; luz 0.5; se h>2*k+1 | cada k;0;4 > circ 2.8;4.4-k*0.95;0.34 # rosa; cheio; se o>k | seta 3.8;2.5;5.2;2.5 # claro; grosso | cada k;0;4 > circ 6.4;4.4-k*0.95;0.34*min(1,3*max(0,t-k*0.1)) # azul; cheio; se n>k | cada k;0;4 > circ 7.3;4.4-k*0.95;0.34*min(1,3*max(0,t-k*0.1)) # azul; cheio; se n>k | texto 0.7;-0.5;H₂ # claro | texto 2.8;-0.5;O₂ # rosa | texto 6.85;-0.5;H₂O # azul | fala Formam-se {2*n|0} moléculas de água. {h/2<o ? "O hidrogênio acaba primeiro e limita." : h/2>o ? "O oxigênio acaba primeiro e limita." : "Proporção exata: não sobra nada."}
? Reagem 4 g de H₂ com 16 g de O₂. Quem limita, e quanta água sai?
- Mols: 2 de H₂ e 0,5 de O₂. :: 0,5\cdot2=1\ \text{mol de água}
* O oxigênio, 18 g
! 0.5*2*18 = 18
`;
