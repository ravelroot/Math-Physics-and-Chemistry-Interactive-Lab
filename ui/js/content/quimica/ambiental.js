export default String.raw`
# Química ambiental | avancado
> O ar, a água e o solo como um grande reator.

## Efeito estufa e carbono
O CO₂ deixa a luz do Sol entrar e segura o calor que sai. Passou de 280 para mais de 420 ppm desde 1750. Parte vai para o mar, que fica mais ácido.
$ \Delta F=5,35\ln\frac{C}{C_0}\ \ \text{W/m}^2
% x 280;900 | y 0;6 | eixos CO₂ no ar (ppm);Aquecimento no equilíbrio (°C) | mover C;420;285;890;5;CO₂;ppm | mover s;3;1.5;4.5;0.1;Sensibilidade;°C ao dobrar | curva s*log2(x/280) # laranja; grosso | horiz 1.5 # cinza; tracejado; nome 1,5 °C | horiz 2 # cinza; tracejado; nome 2 °C | ponto C;s*log2(C/280) # ouro; grosso; nome {s*log2(C/280)|2} °C | fala A sensibilidade diz quantos graus a Terra aquece se o CO₂ dobrar. As estimativas ficam entre 2,5 e 4 °C.
? Qual o forçamento de dobrar o CO₂?
- Aplique. :: 5,35\ln2
* 3,7 W/m²
! 5.35*ln(2) = 3.708

## Camada de ozônio e smog
Lá no alto o ozônio nos protege do ultravioleta. Os CFCs o destruíam: um átomo de cloro quebra milhares de moléculas. Cá embaixo, ozônio é poluente.
$ \text{Cl}+\text O_3\to\text{ClO}+\text O_2\qquad\text{ClO}+\text O\to\text{Cl}+\text O_2
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;2;5 | circ t<1 ? -3+3*t : 0.6+0*t;0;0.4 # verde; cheio; nome Cl | cada k;0;2 > circ (t<1 ? 1.2 : 1.2+2.2*(t-1)*(k<2 ? 1 : 0)-(k==2 ? 0.05 : 0))+0.5*(k-1)*(k==2&&t>=1 ? 0 : 1);(t<1 ? 0 : (k<2 ? 1.5*(t-1) : 0))+0.42*(k==1 ? 1 : 0);0.34 # rosa; cheio | texto 0;-1.6;{t<1 ? "O cloro encontra o ozônio" : "Leva um oxigênio e sobra O₂"} # branco; grosso | fala Depois o ClO acha outro oxigênio, solta o cloro e tudo recomeça. Em 1987 o mundo proibiu os CFCs, e a camada está se recuperando.
? No ciclo do cloro, quem é o catalisador?
- Entra e sai inteiro. :: \text{Cl}\to\text{ClO}\to\text{Cl}
* O átomo de cloro

## Tratamento de água
Coagular com sulfato de alumínio, juntar os flocos, decantar, filtrar e clorar. O esgoto passa por bactérias que comem a matéria orgânica.
$ \text{DBO}(t)=L_0(1-e^{-kt})
% x -0.5;12.5 | y -0.8;4.6 | eixos nao | tempo t;0;5;8 | cada k;0;4 > ret 1.2+k*2.4;1.6;2.1;3 # azul; cheio; luz 0.55-0.09*k | cada k;0;4 > texto 1.2+k*2.4;-0.35;{k==0 ? "coagular" : k==1 ? "flocular" : k==2 ? "decantar" : k==3 ? "filtrar" : "clorar"} # claro | cada k;0;15 > ponto 0.4+(k%4)*0.5;0.5+floor(k/4)*0.7 # laranja; fino | cada k;0;6 > ponto 2.9+(k%3)*0.65;0.6+floor(k/3)*0.95 # laranja | cada k;0;4 > ponto 5.2+(k%5)*0.42;0.35 # laranja; grosso | cada k;0;7 > seg 7.4;0.3+k*0.18;9.4;0.3+k*0.18 # ouro | seta min(11.6,0.5+t*2.3);3.7;min(12.1,1+t*2.3);3.7 # ouro; grosso | fala {t<1 ? "O coagulante gruda a sujeira miúda." : t<2 ? "Agitação lenta: os flocos crescem." : t<3 ? "Os flocos pesados descem." : t<4 ? "Areia e carvão seguram o resto." : "O cloro mata micróbios, e o flúor protege os dentes."}
? Para dosar 2 mg/L de cloro em 500 m³ de água, quanto cloro?
- 1 m³ tem 1000 L. :: 2\cdot500.000\ \text{mg}
* 1 kg
! 2*500000/1e6 = 1
`;
