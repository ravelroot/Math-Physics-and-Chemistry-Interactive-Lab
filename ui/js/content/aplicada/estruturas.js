export default String.raw`
# Estruturas de dados e grafos | intermediario
> A forma de guardar decide a velocidade de achar.

## Listas, pilhas e filas
**Pilha**: o último a entrar sai primeiro, como o desfazer. **Fila**: o primeiro a chegar é atendido. **Lista ligada**: cada item aponta para o próximo.
$ \text{inserir no topo}:O(1)
% x -5;5 | y -0.6;4.8 | eixos nao | tempo t;0;8;8 | var a;t<4 ? t : 8-t | cada k;0;3 > ret -2.8;0.5+k*0.95;1.8;0.8 # azul; cheio; nome {k+1|0}; se a>k+0.5 | seg -4;0;-4;4.2 # claro; grosso | seg -1.6;0;-1.6;4.2 # claro; grosso | seg -4;0;-1.6;0 # claro; grosso | cada k;0;3 > ret 4-k*1.05+(t>=4 ? floor(t-4)*1.05 : 0);1.6;0.9;0.9 # laranja; cheio; nome {k+1|0}; se t<4 ? t>k+0.5 : k>=floor(t-4) | texto -2.8;4.5;pilha # azul; grosso | texto 2.4;3;fila # laranja; grosso | fala {t<4 ? "Entram 1, 2, 3 e 4 nas duas." : "Na pilha sai o 4 primeiro. Na fila sai o 1."}
? Entram A, B, C numa pilha e saem dois. Qual sobra?
- Saem C e B. :: \text{último a entrar, primeiro a sair}
* A

## Árvores
Cada nó tem filhos. Menores à esquerda, maiores à direita: achar é descer. Pastas do computador, páginas da web e jogos usam árvores.
$ \text{altura}\approx\log_2n
% x -8;8 | y -0.6;5.4 | eixos nao | mover v;11;1;15;1;Número procurado | atos p;1.2;Começa na raiz, o 8.;Menor vai para a esquerda, maior para a direita.;Repete.;Chegou. | cada d;0;2 > cada k;0;7 > seg (2*k+1)*2^(3-d)-8;4.8-d*1.5;(2*k+0.5)*2^(3-d)-8;3.3-d*1.5 # escuro; se k<2^d | cada d;0;2 > cada k;0;7 > seg (2*k+1)*2^(3-d)-8;4.8-d*1.5;(2*k+1.5)*2^(3-d)-8;3.3-d*1.5 # escuro; se k<2^d | cada d;0;3 > cada k;0;7 > circ (2*k+1)*2^(3-d)-8;4.8-d*1.5;0.42 # cheio; nome {(2*k+1)*2^(3-d)|0}; cor (2*k+1)*2^(3-d)==v ? "ouro" : d<=p&&floor((v-0.5)/2^(4-d))==k ? "laranja" : "azul"; se k<2^d
? Quantos nós tem uma árvore binária cheia de 5 andares?
- Dobra a cada andar. :: 2^5-1
* 31
! 2^5-1 = 31

## Tabelas de espalhamento
Uma conta transforma a chave numa posição. Achar custa um passo só, não importa o tamanho. Senhas e dicionários funcionam assim.
$ \text{posição}=h(\text{chave})\bmod m
% x -0.5;12 | y -0.6;5.4 | eixos nao | mover k;37;0;99;1;Chave | mover m;8;3;11;1;Vagas | cada i;0;10 > ret i+0.6;1;0.92;1.2 # cheio; cor i==k%m ? "ouro" : "azul"; nome {i|0}; se i<m | texto 5.5;4.6;{k|0} dividido por {m|0} deixa resto {k%m|0} # branco; grosso | seta 5.5;4.1;k%m+0.6;1.8 # ouro; grosso | fala A chave {k|0} mora na vaga {k%m|0}. Duas chaves na mesma vaga é uma colisão, e vai para uma listinha.
? Em 10 vagas com $h(k)=k\bmod10$, quais colidem: 13, 27, 43?
- Restos 3, 7 e 3. :: 13\equiv43\pmod{10}
* 13 e 43
! 13%10-43%10 = 0

## Rotas e redes
Mapas, redes sociais e internet são grafos. O algoritmo de **Dijkstra** acha o caminho mais curto e é a base do GPS.
$ d(v)=\min_u\{d(u)+w(u,v)\}
%= grafo | dijkstra
? De A a C: direto custa 9, por B custa 4 + 3. Qual o menor?
- Compare. :: 4+3=7<9
* 7, por B
! 4+3 = 7
`;
