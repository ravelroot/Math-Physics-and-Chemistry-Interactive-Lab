export default String.raw`
# Algoritmos e complexidade | intermediario
> Não basta dar certo: tem que terminar antes do fim do universo.

## Ordem de crescimento
A notação O diz como o tempo cresce quando a entrada cresce. Dobrou a entrada: $O(n)$ dobra, $O(n^2)$ quadruplica, $O(2^n)$ explode.
$ O(1)<O(\log n)<O(n)<O(n\log n)<O(n^2)<O(2^n)
% x 1;40 | y 0;400 | eixos Tamanho da entrada;Passos | mover n;16;2;39;1;Entrada | curva log2(x) # verde; grosso; nome log n | curva x # azul; grosso; nome n | curva x*log2(x) # ouro; grosso; nome n log n | curva x^2 # laranja; grosso; nome n² | curva min(500,2^x) # rosa; grosso; nome 2ⁿ | vert n # cinza; tracejado | fala Com {n|0} itens: log n {log2(n)|1}, n log n {n*log2(n)|0}, n² {n^2|0} e 2ⁿ {2^n|0}.
? Um algoritmo $O(n^2)$ leva 2 s com 1000 itens. Quanto leva com 5000?
- Cresce com o quadrado. :: 2\cdot5^2
* 50 s
! 2*5^2 = 50

## Busca
Em lista fora de ordem, olha-se um por um. Em ordem, abre-se no meio e joga metade fora: 1 milhão de itens em 20 passos.
$ \text{passos}=\lceil\log_2n\rceil
% x -0.5;32.5 | y -1;5 | razao 3 | eixos nao | mover a;21;0;31;1;Número procurado | atos p;1.1;Olha o meio de 32 números.;Descarta metade.;Descarta metade do que sobrou.;Mais uma vez.;Achou, em no máximo 5 olhadas. | cada j;0;4 > cada k;0;31 > ret k+0.5;4.4-j;0.86;0.72 # cheio; cor k==a&&j==4 ? "ouro" : floor(k/2^(5-j))==floor(a/2^(5-j)) ? "azul" : "escuro"; se j<=p | texto a+0.5;-0.55;{a|0} # ouro; grosso
? Quantas olhadas, no máximo, para achar um nome entre 1 bilhão?
- Potências de 2. :: 2^{30}\approx1,07\cdot10^9
* 30
! ceil(log2(1e9)) = 30

## Ordenação
Trocar vizinhos é simples e lento. Dividir e juntar é rápido. O computador ordena o tempo todo: mensagens, preços, resultados.
$ \text{bolha }O(n^2),\qquad\text{intercalação }O(n\log n)
%= ordenacao
? Quantas comparações, no pior caso, a bolha faz com 10 itens?
- Todos os pares. :: \frac{10\cdot9}{2}
* 45
! 10*9/2 = 45

## Recursão e programação dinâmica
Um problema que se resolve com versões menores de si mesmo. Guardar as respostas já feitas evita refazer: de anos para milissegundos.
$ F(n)=F(n-1)+F(n-2)
% x 0;30 | y 0;7 | eixos Termo de Fibonacci;Contas (potência de 10) | mover n;20;2;29;1;Termo | curva log(2*0.7236*1.618^x) # rosa; grosso; nome sem guardar | curva log(max(1,x)) # verde; grosso; nome guardando | ponto n;log(1.4472*1.618^n) # ouro; grosso | fala Para F({n|0}): perto de {1.4472*1.618^n|0} chamadas sem guardar, e só {n|0} guardando.
? Quantos caminhos há numa grade 3×3 andando só para a direita e para baixo?
- Escolha as descidas entre 6 passos. :: \binom63
* 20
! comb(6,3) = 20
`;
