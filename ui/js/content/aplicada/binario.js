export default String.raw`
# Números dentro do computador | basico
> Tudo o que o computador sabe são zeros e uns. Fotos, músicas e este texto também.

## Bits, bytes e bases
Um **bit** é 0 ou 1. Oito fazem um **byte**, que guarda 256 valores. Hexadecimal é um atalho: cada dígito vale 4 bits.
$ (1011)_2=1\cdot8+0\cdot4+1\cdot2+1=11
%= bases | 217 | 8
? Escreva 77 em binário.
- Some potências de 2. :: 64+8+4+1
* 1001101
! 64+8+4+1 = 77

## Inteiros negativos
O primeiro bit vale negativo: é o **complemento de dois**. Assim, somar e subtrair usam o mesmo circuito. Passou do limite, dá a volta: **overflow**.
$ x=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i
% x -1.6;1.6 | y -1.5;1.5 | eq | eixos nao | mover n;3;0;15;1;Bits lidos como número | circ 0;0;1 # cinza | cada k;0;15 > ponto sin(tau*k/16);cos(tau*k/16) # cor k==n ? "ouro" : k<8 ? "azul" : "laranja"; grosso | cada k;0;15 > texto 1.24*sin(tau*k/16);1.24*cos(tau*k/16);{k<8 ? k : k-16|0} # cor k==n ? "ouro" : "claro" | seta 0;0;0.85*sin(tau*n/16);0.85*cos(tau*n/16) # ouro; grosso | fala Com 4 bits, o padrão {floor(n/8)|0}{floor(n/4)%2|0}{floor(n/2)%2|0}{n%2|0} vale {n<8 ? n : n-16|0}. Depois do 7 vem o −8.
? Quanto vale 11110110 em 8 bits com sinal?
- 246 sem sinal. :: 246-256
* −10
! 246-256 = -10

## Ponto flutuante
Números com vírgula são guardados em notação científica binária: sinal, expoente e fração. Por isso 0,1 + 0,2 dá 0,30000000000000004.
$ x=(-1)^s\cdot1{,}f\cdot2^{e-127}
% x -0.3;8.3 | y -1;1.4 | razao 3 | eixos nao | mover m;2;1;4;1;Bits da fração | mover e;3;1;3;1;Expoente máximo | seg 0;0;8;0 # claro | cada p;0;3 > cada k;0;15 > seg 2^(p-1)*(1+k/2^m);-0.25;2^(p-1)*(1+k/2^m);0.25 # azul; grosso; se k<2^m&&p<=e | cada k;0;8 > texto k;-0.6;{k|0} # claro | fala Perto do zero os números cabem bem juntos. Longe, ficam espaçados: a precisão é relativa. Aqui há {2^m|0} valores em cada dobra.
? Qual o menor passo do float de 32 bits perto de 1 (23 bits de fração)?
- $2^{-23}$. :: 1,19\cdot10^{-7}
* Cerca de $1,2\cdot10^{-7}$
! 2^-23 = 1.192e-7

## Texto, imagem e som em números
Letra vira código (A = 65). Imagem vira três números por ponto. Som vira 44.100 medidas por segundo.
$ \text{tamanho}=\text{largura}\times\text{altura}\times3\ \text{bytes}
% x 0;1 | y -1.25;1.25 | eixos Tempo;Som | mover r;12;4;60;1;Medidas por segundo | mover b;3;1;6;1;Bits por medida | curva sin(tau*2*x)*0.9 # cinza; tracejado | curva round((sin(tau*2*floor(x*r)/r)*0.9)*2^(b-1))/2^(b-1) # azul; grosso | fala {r|0} medidas com {2^b|0} níveis: {r*b|0} bits por segundo. {r<5 ? "Medidas de menos: a onda se perde." : "Mais medidas e mais bits, mais fiel."}
? Quantos megabytes ocupa uma foto de 4000 × 3000 sem compressão?
- 3 bytes por ponto. :: 4000\cdot3000\cdot3
* 36 MB
! 4000*3000*3/1e6 = 36
`;
