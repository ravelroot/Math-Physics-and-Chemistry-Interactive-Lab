export default String.raw`
# Controle e automação | avancado
> Máquinas que se corrigem sozinhas.

## Realimentação
Medir, comparar com o desejado, corrigir. O termostato, o piloto automático e o seu próprio equilíbrio funcionam assim.
$ e(t)=r(t)-y(t)
% x -5;5.4 | y -2.2;2.2 | eixos nao | tempo t;0;1;2.6 | circ -2.8;0.6;0.35 # ouro; cheio; nome Σ | ret -0.6;0.6;1.9;0.9 # azul; cheio; nome controlador | ret 2.4;0.6;1.9;0.9 # laranja; cheio; nome processo | ret 0.9;-1.3;1.9;0.8 # verde; cheio; nome sensor | seta -4.8;0.6;-3.15;0.6 # claro; nome desejado | seta -2.45;0.6;-1.55;0.6 # claro; nome erro | seta 0.35;0.6;1.45;0.6 # claro | seta 3.35;0.6;5.2;0.6 # claro; nome saída | seg 4.2;0.6;4.2;-1.3 # claro | seta 4.2;-1.3;1.85;-1.3 # claro | seg -0.05;-1.3;-2.8;-1.3 # claro | seta -2.8;-1.3;-2.8;0.25 # claro | cada k;0;3 > ponto ((t+k/4)%1)<0.5 ? -2.8+14*((t+k/4)%1) : ((t+k/4)%1)<0.6 ? 4.2 : ((t+k/4)%1)<0.92 ? 4.2-21.9*(((t+k/4)%1)-0.6) : -2.8;((t+k/4)%1)<0.5 ? 0.6 : ((t+k/4)%1)<0.6 ? 0.6-19*(((t+k/4)%1)-0.5) : ((t+k/4)%1)<0.92 ? -1.3 : -1.3+23*(((t+k/4)%1)-0.92) # branco | fala O sinal dá a volta sem parar: saída medida, comparada e corrigida.
? O forno deve ficar a 200 °C e está a 185. Qual o erro?
- Desejado menos medido. :: 200-185
* 15 °C
! 200-185 = 15

## Controlador PID
**P** reage ao erro de agora, **I** ao acumulado, **D** à velocidade com que muda. É o controle mais usado na indústria.
$ u=K_pe+K_i\int e\,dt+K_d\frac{de}{dt}
% x 0;12 | y 0;1.8 | eixos Tempo;Saída | mover p;4;0;12;0.1;Kp | mover i;1.5;0;6;0.1;Ki | mover d;1;0;5;0.1;Kd | horiz 1 # cinza; tracejado; nome desejado | edo t,y,v,s;0;0;0;0;1;v;p*(1-y)+i*s-d*v-1*v-1*y;1-y;12;t;y # azul; grosso | fala {i<0.05 ? "Sem I sobra um erro que nunca some." : d<0.3 ? "Sem D passa do ponto e balança." : p>9 ? "P alto: rápido e nervoso." : "Bem ajustado: chega logo e fica."}
? Num controle só P com $K_p=4$ e processo de ganho 1, qual o erro final?
- Erro permanente. :: \frac{1}{1+4}
* 20%
! 1/(1+4) = 0.2

## Função de transferência e estabilidade
Com Laplace, o sistema vira uma fração. Os zeros do denominador são os **polos**: à esquerda some, à direita explode.
$ G(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}
% x 0;14 | y -0.6;2.2 | eixos Tempo;Resposta | mover z;0.3;-0.1;1.6;0.01;Amortecimento ζ | mover w;1.5;0.5;3;0.05;Frequência natural | horiz 1 # cinza; tracejado | curva z<0.999 ? 1-exp(-z*w*x)*(cos(w*sqrt(max(1e-6,1-z^2))*x)+z/sqrt(max(1e-6,1-z^2))*sin(w*sqrt(max(1e-6,1-z^2))*x)) : z<1.001 ? 1-exp(-w*x)*(1+w*x) : 1-((z+sqrt(z^2-1))*exp(-w*(z-sqrt(z^2-1))*x)-(z-sqrt(z^2-1))*exp(-w*(z+sqrt(z^2-1))*x))/(2*sqrt(z^2-1)) # azul; grosso | fala Polos com parte real {-z*w|2}. {z<0 ? "Positiva: instável, cresce até quebrar." : z<0.05 ? "Balança para sempre." : z<1 ? "Balança e assenta. Passa " + num(100*exp(-pi*z/sqrt(max(1e-6,1-z^2))),0) + "% do ponto." : "Chega sem passar do ponto."}
? Os polos são $-2$ e $+1$. O sistema é estável?
- Um está à direita. :: +1>0
* Não

## CLP e lógica de contatos
O **CLP** é o computador da fábrica. Lê sensores, resolve a lógica e aciona motores, milhares de vezes por minuto, por anos sem parar.
$ M=(L+M)\cdot\overline D
%= ladder
? Na lógica $M=(L+M)\cdot\overline D$, o motor está ligado e ninguém aperta nada. Continua ligado?
- $L=0$, $M=1$, $D=0$. :: (0+1)\cdot1=1
* Sim, é o contato de selo
! (0+1)*1 = 1
`;
