export default String.raw`
# Reações e balanceamento | basico
> Os átomos não somem nem aparecem: só trocam de par.

## O que é uma reação
Ligações se quebram e outras se formam. Sinais comuns: cor nova, gás, sólido que aparece, calor. Lavoisier mostrou que a massa total não muda.
$ 2\text H_2+\text O_2\to2\text H_2\text O
%% alcance 7.6 | cam 0.3;0.35 | tempo t;0;1;4;vez | bola -2.2+1.2*t;-0.35+0.0*t;0.8;0.3 # branco | bola -2.2+0.45*t;0.35;0.8-0.0*t;0.3 # branco | bola 2.2-1.2*t;-0.35;0.8;0.3 # branco; luz 0.9 | bola 2.2-0.45*t;0.35;0.8;0.3 # branco; luz 0.9 | bola -0.4-1.0*t*1.0;0.0-0.1*t;-0.4+0.75*t;0.5 # rosa | bola 0.4+1.0*t;0.0-0.1*t;-0.4+0.75*t;0.5 # rosa | seg -2.2;-0.35;0.8;-2.2;0.35;0.8 # claro; se t<0.12 | seg 2.2;-0.35;0.8;2.2;0.35;0.8 # claro; se t<0.12 | seg -0.4;0;-0.4;0.4;0;-0.4 # claro; se t<0.12 | fala {t<0.12 ? "Duas moléculas de hidrogênio e uma de oxigênio." : t<0.9 ? "As ligações se quebram e os átomos se procuram." : "Duas moléculas de água: os mesmos 6 átomos."}
? 8 g de hidrogênio reagem com 64 g de oxigênio. Quanta água se forma?
- Conserve a massa. :: 8+64
* 72 g
! 8+64 = 72

## Balanceamento
Acerte os **coeficientes**, nunca as fórmulas, até cada elemento ter o mesmo número de átomos dos dois lados.
$ a\,\text{Fe}+b\,\text O_2\to c\,\text{Fe}_2\text O_3
%= balanco
? Balanceie C₃H₈ + O₂ → CO₂ + H₂O.
- Carbono e hidrogênio primeiro. :: 3\,\text{CO}_2,\ 4\,\text H_2\text O
- Oxigênio por último. :: \frac{3\cdot2+4}{2}=5
* 1, 5, 3, 4
! (3*2+4)/2 = 5

## Tipos de reação
**Síntese**: juntam-se. **Decomposição**: separa. **Simples troca**: um toma o lugar do outro. **Dupla troca**: trocam de par. **Combustão**: queima com oxigênio.
$ \text A+\text B\to\text{AB}\qquad\text{AB}+\text{CD}\to\text{AD}+\text{CB}
% x -5;5 | y -2;2 | eq | eixos nao | escolha k;1;Tipo;1=Síntese,2=Decomposição,3=Simples troca,4=Dupla troca | tempo t;0;1;3 | var s;0.5-0.5*cos(pi*min(1,1.3*t)) | circ k==1 ? -3+2.4*s : k==2 ? -0.6-2.4*s : -2.8+0.6*s*0;k>=3 ? -0.5+0*s : 0;0.6 # azul; cheio; nome A | circ k==1 ? 3-2.4*s : k==2 ? 0.6+2.4*s : k==3 ? -1.6+4.2*s : -1.6+3.2*s;k>=3 ? -0.5+1.2*sin(pi*s) : 0;0.6 # laranja; cheio; nome B | circ k==3 ? 2.6-4.2*s : 1.6+1.2*0;k==3 ? -0.5-1.2*sin(pi*s) : -0.5;0.6 # verde; cheio; nome C; se k>=3 | circ 2.8-4.4*s;-0.5-1.2*sin(pi*s);0.6 # rosa; cheio; nome D; se k==4 | fala {k==1 ? "A + B → AB" : k==2 ? "AB → A + B" : k==3 ? "AB + C → AC + B: o C toma o lugar do B." : "AB + CD → AD + CB: trocam de par."}
? Que tipo de reação é Zn + 2HCl → ZnCl₂ + H₂?
- O zinco toma o lugar do hidrogênio. :: \text{Zn}\to\text{Zn}^{2+}
* Simples troca
`;
