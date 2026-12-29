export default String.raw`
# Fundamentos: infinito, axiomas e provas | avancado
> Do que a matemática é feita, e até onde ela vai.

## Métodos de demonstração
**Direta**: do que se sabe ao que se quer. **Absurdo**: suponha o contrário e ache uma contradição. **Contrapositiva**: negue o fim para negar o começo. **Indução**: dominós.
$ (P\Rightarrow Q)\iff(\lnot Q\Rightarrow\lnot P)
%= verdade | implica,(¬B→¬A)=(!(!B))||(!A)
? Prove que $\sqrt2$ não é fração: se $\sqrt2=\frac pq$ irredutível, o que dá errado?
- Eleve ao quadrado. :: p^2=2q^2
- Então $p$ é par, e $q$ também. :: \text{não era irredutível}
* Contradição, logo é irracional

## Tamanhos do infinito
Há tantos pares quantos naturais. Mas os reais são **mais**: Cantor mostrou que qualquer lista deixa um de fora.
$ |\mathbb N|=|\mathbb Z|=|\mathbb Q|=\aleph_0<|\mathbb R|=2^{\aleph_0}
% x -0.6;10 | y -0.6;6.4 | eixos nao | atos p;2;Suponha uma lista com todos os números entre 0 e 1.;Olhe a diagonal.;Troque cada algarismo dela.;O número novo difere do 1º na 1ª casa, do 2º na 2ª…;Ele não está na lista. Nenhuma lista basta. | cada i;0;4 > cada j;0;7 > texto 1.6+j;5.6-i;{(i*7+j*3+i*j)%10|0} # cor i==j&&p>=1 ? "ouro" : "claro"; grosso; se p>=i*0.14 | cada i;0;4 > texto 0.3;5.6-i;0, # claro; grosso; se p>=i*0.14 | cada j;0;4 > circ 1.6+j;5.72-j;0.36 # ouro; se p>=1+j*0.18&&p<3 | texto 0.3;0;0, # laranja; grosso; se p>=2 | cada j;0;4 > texto 1.6+j;0;{((j*7+j*3+j*j)%10+1)%10|0} # laranja; grosso; se p>=2+j*0.18 | circ 1.6+floor(5*p-15);5.72-floor(5*p-15);0.36 # ouro; se p>=3&&p<4 | circ 1.6+floor(5*p-15);0.12;0.36 # laranja; se p>=3&&p<4 | ret 4.5;0.12;9.6;0.95 # rosa; se p>=4
? O hotel de infinitos quartos está cheio e chega mais um hóspede. Cabe?
- Todos mudam para o quarto seguinte. :: n\to n+1
* Sim, no quarto 1

## Axiomas, paradoxos e limites
A matemática parte de regras aceitas, os **axiomas**. O barbeiro que barbeia quem não se barbeia mostrou o perigo de regras frouxas. Gödel provou que sempre haverá verdades sem prova.
$ R=\{x:x\notin x\}\ \Rightarrow\ R\in R\iff R\notin R
% x -4;4 | y -2.4;2.4 | eq | eixos nao | tempo t;0;4;5 | circ 0;0;2.1 # azul; nome verdades | circ -0.4;-0.2;1.3 # laranja; cheio; nome prováveis | ponto 1.5;0.9 # ouro; grosso; nome esta frase não tem prova | circ 0;0;2.1*(t/4) # escuro | fala {t<2 ? "Tudo o que se prova é verdade." : "Mas há verdades do lado de fora: aumentar os axiomas só empurra o problema."}
? "Esta frase é falsa." É verdadeira ou falsa?
- Se for verdade, é falsa. Se for falsa, é verdade. :: V\iff F
* Nenhuma das duas: é um paradoxo
`;
