export default String.raw`
# Tabela periódica | basico
> 118 elementos arrumados de um jeito que prevê o comportamento de cada um.

## Como ler a tabela
Cada **linha** é uma camada a mais. Cada **coluna** tem a mesma quantidade de elétrons na última camada, e por isso reage de forma parecida.
$ \text{período}=\text{número de camadas},\qquad\text{grupo}\to\text{elétrons de valência}
%= periodica
? Em que período e grupo está o elemento de $Z=20$?
- $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$. :: 4\ \text{camadas},\ 2\ \text{na última}
* 4º período, grupo 2: cálcio

## Raio atômico
Para baixo, cresce: mais camadas. Para a direita, encolhe: mais prótons puxando os mesmos elétrons para perto.
$ r\ \text{cresce}\ \downarrow\ \text{e}\ \leftarrow
% x -0.8;8.8 | y -0.8;4.8 | eq | eixos nao | mover e;1;0.4;1.3;0.01;Ampliação | cada j;0;4 > cada i;0;7 > circ i*1.15;4.3-j*1.1;e*(0.2+0.085*j)*(1.45-0.115*i) # azul; cheio; luz 0.25+0.08*(7-i) | seta 8.2;4.7;8.2;0 # laranja; grosso | seta 7.6;-0.65;0;-0.65 # laranja; grosso | fala O maior fica embaixo à esquerda, e o menor em cima à direita. As setas mostram para onde o raio cresce.
? Qual é maior: sódio ou cloro?
- Mesmo período. O sódio está à esquerda. :: 186\ \text{pm}>99\ \text{pm}
* Sódio

## Energia de ionização e eletronegatividade
Energia de ionização: quanto custa arrancar um elétron. **Eletronegatividade**: quanto o átomo puxa os elétrons da ligação. As duas crescem ao contrário do raio. O flúor é o campeão.
$ \chi_{\text F}=3,98,\quad\chi_{\text O}=3,44,\quad\chi_{\text{Cs}}=0,79
% x 0;21 | y 0;27 | eixos Número atômico;Energia para tirar 1 elétron (eV) | mover z;11;1;20;1;Elemento | var a;0 | cada k;1;20 > seg k;0;k;k==1 ? 13.6 : k==2 ? 24.6 : k==3 ? 5.4 : k==4 ? 9.3 : k==5 ? 8.3 : k==6 ? 11.3 : k==7 ? 14.5 : k==8 ? 13.6 : k==9 ? 17.4 : k==10 ? 21.6 : k==11 ? 5.1 : k==12 ? 7.6 : k==13 ? 6 : k==14 ? 8.2 : k==15 ? 10.5 : k==16 ? 10.4 : k==17 ? 13 : k==18 ? 15.8 : k==19 ? 4.3 : 6.1 # azul; grosso | vert z # ouro; tracejado | fala {z==2||z==10||z==18 ? "Gás nobre: camada cheia, muito difícil de arrancar." : z==3||z==11||z==19 ? "Metal alcalino: um elétron sozinho na última camada, fácil de perder." : "A energia sobe ao longo da linha e despenca quando começa uma camada nova."}
? Na molécula HF, que átomo fica com a carga negativa?
- Compare. :: 3,98>2,20
* O flúor
`;
