export default String.raw`
# Funções inorgânicas | basico
> Ácidos, bases, sais e óxidos: as quatro grandes famílias.

## Ácidos e bases
**Ácido** solta H⁺ na água, é azedo e corrói metais. **Base** solta OH⁻, é escorregadia e limpa gordura. Limão e vinagre são ácidos. Sabão e leite de magnésia são bases.
$ \text{HCl}\to\text H^++\text{Cl}^-\qquad\text{NaOH}\to\text{Na}^++\text{OH}^-
% x -0.6;14.6 | y -1.6;3 | razao 3 | eixos nao | mover p;7;0;14;0.1;pH | cada k;0;13 > ret k+0.5;0.5;1;1 # cheio; luz 0.35+0.09*abs(k-6.5); cor k<4 ? "rosa" : k<6 ? "laranja" : k<8 ? "verde" : "azul" | cada k;0;14 > texto k;-0.35;{k|0} # claro | seta p;2.2;p;1.1 # ouro; grosso | texto p;2.6;{p<1.5 ? "suco gástrico" : p<2.8 ? "limão" : p<3.6 ? "refrigerante" : p<5.3 ? "café" : p<6.6 ? "chuva" : p<7.2 ? "água pura" : p<8 ? "sangue" : p<9.2 ? "água do mar" : p<11 ? "sabão" : p<12.7 ? "amônia" : "soda cáustica"} # branco; grosso | texto 2;-1.2;ácido # rosa; grosso | texto 7;-1.2;neutro # verde; grosso | texto 12;-1.2;básico # azul; grosso | fala Cada passo na escala vale 10 vezes. Em pH {p|1} há {10^abs(7-p)|0} vezes {p<=7 ? "o H⁺" : "o OH⁻"} da água pura.
? Dê nome ao H₂SO₄ e diga quantos H⁺ ele libera.
- Dois hidrogênios ionizáveis. :: \text H_2\text{SO}_4\to2\text H^++\text{SO}_4^{2-}
* Ácido sulfúrico, 2
! 2 = 2

## Sais e neutralização
Ácido com base dá **sal e água**. É o que o antiácido faz no estômago e o calcário no solo.
$ \text{HCl}+\text{NaOH}\to\text{NaCl}+\text H_2\text O
% x -5;5 | y -2.2;2.2 | eq | eixos nao | tempo t;0;1;4;vez | cada k;0;3 > circ -4+3*t+0.4*k*(1-t)+0.2*k;1.5-k;0.28 # rosa; cheio; nome H⁺ | cada k;0;3 > circ 4-4.2*t+0.2*k-0.4*k*(1-t);1.5-k;0.4 # azul; cheio; nome OH⁻ | cada k;0;3 > circ 2.6+0.6*(k%2);1.5-k;0.25 # ouro; cheio; nome Na⁺ | cada k;0;3 > circ -2.9-0.5*(k%2)+0.0;1.5-k;0.3 # verde; cheio; nome Cl⁻ | fala {t<0.85 ? "H⁺ e OH⁻ se procuram." : "Viraram água. Sobram na solução Na⁺ e Cl⁻: sal de cozinha."}
? Que sal se forma de HNO₃ com Ca(OH)₂?
- Dois ácidos para cada base. :: 2\text{HNO}_3+\text{Ca(OH)}_2\to\text{Ca(NO}_3)_2+2\text H_2\text O
* Nitrato de cálcio
! 2*1 = 2

## Óxidos e chuva ácida
Óxido é um elemento com oxigênio. Os de metal viram base na água, os de não metal viram ácido. Queimar carvão com enxofre gera chuva ácida.
$ \text{SO}_3+\text H_2\text O\to\text H_2\text{SO}_4\qquad\text{CaO}+\text H_2\text O\to\text{Ca(OH)}_2
% x -0.5;10 | y -0.5;5.4 | eixos nao | tempo t;0;1;5 | seg -0.5;0;10;0 # claro; grosso | ret 1.2;0.9;0.9;1.8 # cinza; cheio | cada k;0;6 > ponto 1.2+((t+k/7)%1)*4.5;1.8+2.4*((t+k/7)%1)^0.6 # laranja | elipse 6.4;4.4;1.9;0.6 # cinza; cheio | cada k;0;9 > seg 5+0.32*k;3.7-((t*3+k*0.37)%1)*3.4;4.95+0.32*k;3.45-((t*3+k*0.37)%1)*3.4 # azul; grosso | texto 3.2;4.6;SO₂ + O₂ # laranja | texto 8.9;4.4;H₂SO₄ # rosa | poli 7.4;0;7.9;1.5;8.4;0 # verde; cheio | fala O enxofre queimado sobe, reage com oxigênio e água nas nuvens e volta como ácido sulfúrico diluído.
? O gás carbônico na água gera ácido ou base?
- Óxido de não metal. :: \text{CO}_2+\text H_2\text O\rightleftharpoons\text H_2\text{CO}_3
* Ácido, o da água com gás

## Número de oxidação
É a carga que o átomo teria se todas as ligações fossem iônicas. Serve para achar quem ganhou e quem perdeu elétrons.
$ \sum\text{nox}=\text{carga da espécie}
%= balanco | Fe2O3 + CO = Fe + CO2 | Cu + O2 = CuO | Zn + HCl = ZnCl2 + H2
? Qual o nox do Mn no KMnO₄?
- K é +1 e O é −2. :: 1+x-8=0
* +7
! 8-1 = 7
`;
