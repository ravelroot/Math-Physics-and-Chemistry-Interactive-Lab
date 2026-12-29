export default String.raw`
# Eletroquímica | intermediario
> Reações que dão eletricidade, e eletricidade que faz reações.

## Oxirredução
**Oxidar** é perder elétrons, **reduzir** é ganhar. Um não acontece sem o outro. Ferrugem, pilha, respiração e fogo são todos assim.
$ \text{Zn}\to\text{Zn}^{2+}+2e^-\qquad\text{Cu}^{2+}+2e^-\to\text{Cu}
% x -5;5 | y -2.4;2.4 | eq | eixos nao | tempo t;0;1;3.4;vez | circ -2.2;0;0.95-0.25*t # azul; cheio; nome {t>0.8 ? "Zn²⁺" : "Zn"} | circ 2.2;0;0.65+0.25*t # laranja; cheio; nome {t>0.8 ? "Cu" : "Cu²⁺"} | ponto -1.3+2.8*t;0.35+0.9*sin(pi*t) # ouro; grosso; nome e⁻ | ponto -1.3+2.8*max(0,t-0.08);-0.35-0.9*sin(pi*max(0,t-0.08)) # ouro; grosso; nome e⁻ | texto -2.2;-1.7;oxida # azul; grosso | texto 2.2;-1.7;reduz # laranja; grosso | fala O zinco perde dois elétrons e entra na solução. O cobre ganha os dois e vira metal.
? Em 2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu, quantos elétrons passam?
- Cada Al perde 3. :: 2\cdot3
* 6
! 2*3 = 6

## Pilhas
Separe a oxidação da redução e faça os elétrons irem por um fio: é uma pilha. A tensão é a diferença dos potenciais.
$ E=E^\circ_{\text{cátodo}}-E^\circ_{\text{ânodo}}
% x -5;5 | y -2.6;2.8 | eq | eixos nao | tempo t;0;1;2.4 | ret -2.6;-1.2;2.8;2.2 # azul; cheio; luz 0.25 | ret 2.6;-1.2;2.8;2.2 # azul; cheio; luz 0.55 | ret -2.6;-0.4;0.5;2.6 # cinza; cheio; nome Zn | ret 2.6;-0.4;0.5;2.6 # laranja; cheio; nome Cu | seg -2.6;0.9;-2.6;2.2 # claro; grosso | seg -2.6;2.2;2.6;2.2 # claro; grosso | seg 2.6;2.2;2.6;0.9 # claro; grosso | circ 0;2.2;0.42 # ouro; cheio; luz 0.9 | cada k;0;6 > ponto -2.6+5.2*((t+k/7)%1);2.2 # ouro | param u;-0.1+0.5*sqrt(max(0,1-(u/1.6)^2));-1.6;1.6 # claro; grosso | seg -1.6;-0.1;-1.6;-1.2 # claro; grosso | seg 1.6;-0.1;1.6;-1.2 # claro; grosso | seta -2.2;-1.4;-1.4;-1.7 # rosa; nome Zn²⁺ | seta 1.6;-1.7;2.3;-1.4 # rosa; nome Cu²⁺ | fala Os elétrons saem do zinco (ânodo), acendem a lâmpada e chegam ao cobre (cátodo). A ponte salina fecha o circuito. Tensão: 1,10 V.
? Qual a tensão da pilha Zn/Ag? ($E^\circ$: Zn −0,76, Ag +0,80)
- Maior menos menor. :: 0,80-(-0,76)
* 1,56 V
! 0.8+0.76 = 1.56

## Equação de Nernst
A tensão cai conforme os reagentes acabam. Quando chega a zero, a pilha morreu: está em equilíbrio.
$ E=E^\circ-\frac{0,0592}{n}\log Q
% x -10;40 | y 0;1.5 | eixos Quociente Q (log);Tensão (V) | mover q;0;-9;37;0.5;log Q | mover n;2;1;3;1;Elétrons trocados | curva max(0,1.1-0.0592/n*x) # azul; grosso | ponto q;max(0,1.1-0.0592/n*q) # ouro; grosso; nome {max(0,1.1-0.0592/n*q)|2} V | fala {1.1-0.0592/n*q<=0.01 ? "Pilha descarregada: equilíbrio." : "Ainda entrega energia."} Equilíbrio em log K = {1.1*n/0.0592|1}.
? A pilha de Daniell (1,10 V) tem [Zn²⁺]=1 e [Cu²⁺]=0,01. Qual a tensão?
- $Q=100$. :: 1,10-0,0296\cdot2
* 1,04 V
! 1.1-0.0592/2*log(100) = 1.0408

## Eletrólise e corrosão
Forçando corrente, faz-se a reação contrária: alumínio, cloro, soda e banho de ouro vêm daí. Já a corrosão é uma pilha indesejada, e o zinco se sacrifica no lugar do ferro.
$ m=\frac{Q\,M}{n\,F},\qquad Q=it,\quad F=96.485\ \text{C/mol}
% x 0;60 | y 0;60 | eixos Tempo (min);Cobre depositado (g) | mover i;20;1;50;1;Corrente;A | mover t;30;1;59;1;Tempo;min | curva i*x*60*63.55/(2*96485) # laranja; grosso | ponto t;i*t*60*63.55/(2*96485) # ouro; grosso; nome {i*t*60*63.55/(2*96485)|2} g | fala {i|0} A por {t|0} min passam {i*t*60/96485|3} mol de elétrons. Cada cobre precisa de 2.
? Quanto cobre se deposita com 10 A por 965 s?
- Carga. :: 9650\ \text C=0,1\ \text{mol de elétrons}
- Cobre. :: 0,05\cdot63,5
* 3,2 g
! 9650/96485/2*63.55 = 3.178
`;
