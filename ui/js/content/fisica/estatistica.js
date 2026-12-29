export default String.raw`
# Física estatística | avancado
> De trilhões de partículas ao acaso surgem leis exatas.

## Distribuição de Boltzmann
Estados de energia alta são menos prováveis, e quanto menos depende da temperatura. Por isso o ar rareia com a altura e as reações aceleram no calor.
$ P(E)\propto e^{-E/k_BT}
% x 0;10 | y 0;1.1 | eixos Altura (km);Densidade do ar | mover T;288;150;600;5;Temperatura;K | curva exp(-0.029*9.8*x*1000/(8.314*288)) # cinza; tracejado; nome a 288 K | curva exp(-0.029*9.8*x*1000/(8.314*T)) # azul; grosso; nome a {T|0} K | ponto 8.8;exp(-0.029*9.8*8800/(8.314*T)) # ouro; grosso; nome Everest {100*exp(-0.029*9.8*8800/(8.314*T))|0}% | fala Ar mais quente se espalha mais para cima.
? Um estado está $0,05$ eV acima de outro a 300 K ($k_BT=0,0259$ eV). Qual a razão das populações?
- Boltzmann. :: e^{-0,05/0,0259}
* 0,145
! exp(-0.05/0.0259) = 0.145

## Velocidades moleculares: Maxwell
Nem todas as moléculas têm a mesma velocidade. No ar a 20 °C a média é perto de 470 m/s. Gases leves correm mais, e por isso a Terra perdeu o seu hidrogênio.
$ v_{rms}=\sqrt{\frac{3RT}{M}}
% x 0;2600 | y 0;0.0026 | eixos Velocidade (m/s);Fração | mover T;300;100;1000;10;Temperatura;K | mover M;28;2;44;1;Massa molar;g/mol | var a;M/1000/(2*8.314*T) | curva 4*pi*(a/pi)^1.5*x^2*exp(-a*x^2) # azul; grosso | area 4*pi*(a/pi)^1.5*x^2*exp(-a*x^2);0;2600 # azul | vert sqrt(3*8.314*T/(M/1000)) # ouro; tracejado; nome {sqrt(3*8.314*T/(M/1000))|0} m/s | fala {M<=2 ? "Hidrogênio." : M==4 ? "Hélio." : M==28 ? "Nitrogênio." : M==32 ? "Oxigênio." : M==44 ? "Gás carbônico." : "Outro gás."} Mais quente ou mais leve, mais rápido.
? Qual a velocidade média quadrática do oxigênio a 300 K?
- $M=0,032$ kg/mol. :: \sqrt{\frac{3\cdot8,314\cdot300}{0,032}}
* 484 m/s
! sqrt(3*8.314*300/0.032) = 483.6

## Entropia de Boltzmann
A entropia conta de quantas formas microscópicas o mesmo estado visível pode acontecer. A segunda lei é estatística: o provável vence.
$ S=k_B\ln\Omega
%= galton
? Um sistema passa de $10^{20}$ para $10^{22}$ microestados. Quanto varia a entropia, em $k_B$?
- $\ln100$. :: 4,6
* $4,6\,k_B$
! ln(1e22/1e20) = 4.605

## Estatísticas quânticas
**Férmions**, como elétrons, não dividem o mesmo estado: empilham. **Bósons**, como fótons, preferem ficar juntos: daí o laser e o superfluido.
$ f_{FD}=\frac{1}{e^{(E-\mu)/k_BT}+1},\qquad f_{BE}=\frac{1}{e^{(E-\mu)/k_BT}-1}
% x 0;3 | y 0;2.4 | eixos Energia (vezes a de Fermi);Ocupação | mover T;0.1;0.01;0.5;0.01;Temperatura | curva 1/(exp((x-1)/T)+1) # azul; grosso; nome férmions | curva min(3,1/(exp(max(0.001,x-0)/T)-1));0.02;3 # laranja; grosso; nome bósons | curva min(3,exp(-(x-0)/T)) # cinza; tracejado; nome clássica | vert 1 # ouro; tracejado | fala {T<0.05 ? "Frio: os férmions enchem todos os níveis até a energia de Fermi e param." : "Mais quente: a borda dos férmions fica arredondada."}
? Que valor tem a ocupação de Fermi-Dirac em $E=\mu$?
- Exponencial de zero. :: \frac{1}{1+1}
* $\frac12$
! 1/(exp(0)+1) = 0.5
`;
