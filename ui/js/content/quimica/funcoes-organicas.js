export default String.raw`
# Funções orgânicas | intermediario
> Um pedacinho da molécula decide o que ela faz.

## Oxigenadas: álcool, éter, aldeído, cetona
**Álcool** (–OH) está no combustível, **éter** (–O–) foi anestésico, **aldeído** (–CHO) dá cheiro à baunilha, **cetona** (C=O no meio) tira esmalte.
$ \text R\text{–OH}\quad\text R\text{–O–R}'\quad\text R\text{–CHO}\quad\text R\text{–CO–R}'
%% alcance 7.4 | cam 0.5;0.35 | escolha m;etanol;Função;etanol=Álcool,eter=Éter,formaldeido=Aldeído,acetona=Cetona | mover e;1.35;0.8;1.8;0.05;Tamanho | mol m;e | fala {m=="etanol" ? "Etanol, C₂H₆O: o OH se mistura com a água." : m=="eter" ? "Éter dimetílico, C₂H₆O: mesma fórmula, sem OH." : m=="formaldeido" ? "Formaldeído, CH₂O: conserva tecidos." : "Acetona, C₃H₆O: C=O entre dois carbonos."}
? Que função tem CH₃–CO–CH₃?
- C=O entre dois carbonos. :: \text{propanona}
* Cetona

## Ácidos carboxílicos e ésteres
**Ácido** (–COOH): vinagre, vitamina C. Com álcool, forma **éster**: cheiro de frutas, gorduras, poliéster.
$ \text{RCOOH}+\text R'\text{OH}\rightleftharpoons\text{RCOOR}'+\text H_2\text O
%% alcance 7.4 | cam 0.4;0.3 | escolha m;acetico;Molécula;acetico=Ácido acético,etanol=Etanol,agua=Água formada | mover e;1.35;0.8;1.8;0.05;Tamanho | mol m;e | fala {m=="acetico" ? "O ácido do vinagre: C=O e OH no mesmo carbono." : m=="etanol" ? "O álcool perde o H do OH." : "Sai uma molécula de água por éster formado."}
? Que éster se forma do ácido acético com etanol?
- Junte e tire água. :: \text{CH}_3\text{COOCH}_2\text{CH}_3
* Acetato de etila

## Nitrogenadas e outras
**Amina** (–NH₂): cheiro de peixe, adrenalina. **Amida** (–CONH₂): ureia, náilon, proteínas. Há ainda haletos, tióis (gás de cozinha) e nitrilas.
$ \text R\text{–NH}_2\qquad\text R\text{–CONH}_2
%% alcance 7.4 | cam 0.6;0.35 | escolha m;metilamina;Molécula;metilamina=Amina,ureia=Amida,glicina=Aminoácido | mover e;1.35;0.8;1.8;0.05;Tamanho | mol m;e | fala {m=="metilamina" ? "Metilamina: o N rouba H⁺ da água, é uma base." : m=="ureia" ? "Ureia: a primeira molécula da vida feita em laboratório, em 1828." : "Glicina: amina e ácido na mesma molécula. É um tijolo das proteínas."}
? A aspirina tem –COOH e –COO–. Quais as funções?
- Identifique os grupos. :: \text{–COOH e –COOR}
* Ácido carboxílico e éster
`;
