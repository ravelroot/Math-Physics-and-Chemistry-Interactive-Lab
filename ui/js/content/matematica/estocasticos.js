export default String.raw`
# Processos estocásticos | avancado
> O acaso que se move no tempo.

## Passeio aleatório
A cada passo, uma moeda decide: esquerda ou direita. Depois de $n$ passos, a distância típica é $\sqrt n$. Fumaça, bolsa e moléculas andam assim.
$ E[X_n^2]=n
% x 0;100 | y -26;26 | eixos Passos;Posição | mover s;1;1;30;1;Outro sorteio | tempo t;1;100;6 | curva 2*sqrt(x) # cinza; tracejado | curva -2*sqrt(x) # cinza; tracejado | cada k;0;99 > seg k;sum(j,1,k,(sin(j*j*1.7+s*2.3+j)*1000%1)<0.5 ? -1 : 1);k+1;sum(j,1,k+1,(sin(j*j*1.7+s*2.3+j)*1000%1)<0.5 ? -1 : 1) # azul; grosso; se k<t | cada k;0;99 > seg k;sum(j,1,k,(sin(j*j*2.9+s*5.1+j)*1000%1)<0.5 ? -1 : 1);k+1;sum(j,1,k+1,(sin(j*j*2.9+s*5.1+j)*1000%1)<0.5 ? -1 : 1) # laranja; se k<t | fala As linhas tracejadas são ±2√n: em 95% das vezes o passeio fica dentro delas.
? Quão longe, em média, vai um bêbado após 400 passos de 1 m?
- Raiz. :: \sqrt{400}
* Cerca de 20 m
! sqrt(400) = 20

## Cadeias de Markov
O futuro só depende de **agora**, não do passado. Com o tempo, as chances se acomodam num equilíbrio. O buscador da internet nasceu assim.
$ \pi P=\pi
% x 0;12 | y 0;1.1 | eixos Dia;Chance de sol | mover a;0.8;0.05;0.95;0.01;Sol depois de sol | mover b;0.4;0.05;0.95;0.01;Sol depois de chuva | pontos iter(p,1,n,p*a+(1-p)*b);0;12 # azul | pontos iter(p,0,n,p*a+(1-p)*b);0;12 # laranja | horiz b/(1-a+b) # ouro; tracejado; nome {b/(1-a+b)|2} | fala Começando com sol (azul) ou com chuva (laranja), dá no mesmo depois de alguns dias: {100*b/(1-a+b)|0}% de sol.
? Sol→sol 0,9 e chuva→sol 0,5. Qual a fração de dias de sol a longo prazo?
- Equilíbrio. :: \frac{0,5}{0,1+0,5}
* 83%
! 0.5/(0.1+0.5) = 0.8333

## Nascimento, morte e filas
Clientes chegam ao acaso e são atendidos ao acaso. Se chegam mais rápido do que saem, a fila cresce sem fim.
$ p_n=(1-\rho)\rho^n
% x -0.6;15.6 | y 0;max(0.2,1.15*(1-r)) | eixos Pessoas na fila;Probabilidade | mover r;0.7;0.05;0.97;0.01;Chegada / atendimento | barras (1-r)*r^n;0;15 # azul | vert r/(1-r) # ouro; tracejado; nome média {r/(1-r)|1} | fala {100*(1-r)|0}% do tempo não há ninguém. Em média há {r/(1-r)|1} pessoas.
? Com $\rho=0,75$, qual a chance de achar a fila vazia?
- $n=0$. :: 1-0,75
* 25%
! 1-0.75 = 0.25
`;
