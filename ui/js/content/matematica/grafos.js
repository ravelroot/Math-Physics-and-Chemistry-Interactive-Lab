export default String.raw`
# Matemática discreta e grafos | avancado
> Pontos e ligações. Serve para mapas, redes sociais, circuitos e tarefas.

## Grafos e graus
Um grafo é um conjunto de vértices ligados por arestas. O **grau** conta as arestas de cada vértice. Somar todos os graus conta cada aresta duas vezes.
$ \sum_{v}\operatorname{grau}(v)=2|E|
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover n;5;2;10;1;Vértices | cada i;0;n-1 > cada j;0;n-1 > seg 1.2*cos(i*tau/n);1.2*sin(i*tau/n);1.2*cos(j*tau/n);1.2*sin(j*tau/n) # cinza; fino; se i<j | cada i;0;n-1 > ponto 1.2*cos(i*tau/n);1.2*sin(i*tau/n) # azul; grosso | fala No grafo completo com {n|0} vértices, cada um tem grau {n-1|0}. São {n*(n-1)/2|0} arestas.
? Numa festa com 8 pessoas todos se cumprimentam. Quantos apertos de mão?
- Cada par conta uma vez. :: \frac{8\cdot7}{2}=28
* 28
! 8*7/2 = 28

## Caminhos de Euler e de Hamilton
Dá para percorrer **toda aresta** uma vez só se houver zero ou dois vértices de grau ímpar. Foi assim que Euler resolveu o problema das pontes de Königsberg, em 1736.
Passar por **todo vértice** uma vez é outro problema, muito mais difícil.
$ \text{circuito de Euler}\iff\text{todos os graus são pares}
% x -0.2;6.2 | y -0.4;4.2 | eq | eixos nao | tempo t;0;8;10 | var s;floor(t) | seg 1.5;0;4.5;0 # cinza | seg 4.5;0;4.5;2.2 # cinza | seg 4.5;2.2;1.5;2.2 # cinza | seg 1.5;2.2;1.5;0 # cinza | seg 1.5;0;4.5;2.2 # cinza | seg 4.5;0;1.5;2.2 # cinza | seg 1.5;2.2;3;3.6 # cinza | seg 3;3.6;4.5;2.2 # cinza | seg 1.5;0;4.5;0 # ouro; grosso; se t>=1 | seg 4.5;0;1.5;2.2 # ouro; grosso; se t>=2 | seg 1.5;2.2;3;3.6 # ouro; grosso; se t>=3 | seg 3;3.6;4.5;2.2 # ouro; grosso; se t>=4 | seg 4.5;2.2;1.5;2.2 # ouro; grosso; se t>=5 | seg 1.5;2.2;1.5;0 # ouro; grosso; se t>=6 | seg 1.5;0;4.5;2.2 # ouro; grosso; se t>=7 | seg 4.5;2.2;4.5;0 # ouro; grosso; se t>=7.9 | ponto 1.5;0 # laranja; grosso; nome 3 | ponto 4.5;0 # laranja; grosso; nome 3 | ponto 1.5;2.2 # azul; grosso; nome 4 | ponto 4.5;2.2 # azul; grosso; nome 4 | ponto 3;3.6 # azul; grosso; nome 2 | fala A casinha sai sem levantar o lápis, porque só dois vértices têm grau ímpar. É preciso começar num deles e terminar no outro.
? Um grafo com graus 2, 4, 4, 2 e 2 tem circuito de Euler?
- Todos são pares. :: 2,\,4,\,4,\,2,\,2
* Sim, se for conexo

## Percursos e caminho mínimo
**Largura** explora em ondas e acha o caminho com menos paradas. **Dijkstra** acha o de menor custo, sempre fechando o vértice mais barato. A **árvore mínima** liga todos gastando o menor total.
$ d(v)=\min_{u}\,[d(u)+w(u,v)]
%= grafo | dijkstra
? No grafo da figura, qual o custo mínimo de A até D?
- Vá por C e depois B. :: 2+1+5=8
- Compare com A-B-D e A-C-D. :: 4+5=9,\quad2+7=9
* 8
! 2+1+5 = 8

## Planaridade e coloração
Um grafo é planar se dá para desenhar sem cruzar linhas. Todo mapa pode ser pintado com no máximo **quatro cores** sem que vizinhos fiquem iguais.
$ V-E+F=2
% x -3;3 | y -1.5;1.5 | eq | eixos nao | mover s;0;0;1;0.02;Mover o vértice D | seg 0;1.2;-1.4;-0.9 # azul | seg 0;1.2;1.4;-0.9 # azul | seg -1.4;-0.9;1.4;-0.9 # azul | seg 0;1.2;2.2-2.2*s;0.9-1.1*s # laranja | seg -1.4;-0.9;2.2-2.2*s;0.9-1.1*s # laranja | seg 1.4;-0.9;2.2-2.2*s;0.9-1.1*s # laranja | ponto 0;1.2 # ouro; grosso; nome A | ponto -1.4;-0.9 # verde; grosso; nome B | ponto 1.4;-0.9 # rosa; grosso; nome C | ponto 2.2-2.2*s;0.9-1.1*s # branco; grosso; nome D | fala {s<0.45 ? "Assim as linhas se cruzam." : "Com D no meio, nada se cruza: o grafo é planar."} V − E + F = 4 − 6 + 4 = 2.
? Um grafo planar conexo tem 7 vértices e 10 arestas. Quantas regiões formam o desenho?
- Use a fórmula de Euler. :: 7-10+F=2
* 5
! 7-10+5 = 2

## Recorrência e funções geradoras
Uma recorrência define cada termo pelos anteriores. A equação característica dá uma fórmula direta. A Torre de Hanói é o exemplo clássico: mover $n$ discos exige $2^n-1$ passos.
$ T(n)=2T(n-1)+1\ \Rightarrow\ T(n)=2^n-1
% x -0.6;10 | y -0.3;4.6 | eixos nao | tempo t;0;7.99;9 | var s;floor(t) | seg 0.3;0;9.3;0 # claro; grosso | cada k;0;2 > seg 1.8+3*k;0;1.8+3*k;3 # claro | var c;s==0 ? 0 : s<4 ? 2 : s<5 ? 2 : s<6 ? 0 : 2 | var p1;s==0 ? 0 : s==1 ? 2 : s==2 ? 2 : s==3 ? 1 : s==4 ? 1 : s==5 ? 0 : s==6 ? 0 : 2 | var p2;s<2 ? 0 : s<6 ? 1 : 2 | var p3;s<4 ? 0 : 2 | ret 1.8+3*p3;0.35;2.6;0.6 # azul; cheio | ret 1.8+3*p2;p2==p3 ? 1 : 0.35;1.9;0.6 # laranja; cheio | ret 1.8+3*p1;p1==p2&&p2==p3 ? 1.65 : p1==p2 || p1==p3 ? 1 : 0.35;1.2;0.6 # ouro; cheio | fala Passo {s|0} de 7. Com 3 discos bastam 2³ − 1 = 7 movimentos.
? Quantos passos exige a Torre de Hanói com 10 discos?
- Use a fórmula. :: 2^{10}-1
* 1.023
! 2^10-1 = 1023
`;
