export default String.raw`
# Transformadas de Fourier, Laplace e Z | avancado
> Mudar de língua para o problema ficar fácil, resolver, e traduzir de volta.

## Transformada de Fourier
Ela pergunta: quanto de cada frequência há neste sinal? O tempo vira frequência. Uma nota musical vira picos, e um clique curto vira todas as frequências juntas.
Quanto mais curto o sinal, mais largo o espectro.
$ \hat f(\omega)=\int_{-\infty}^{\infty}f(t)\,e^{-i\omega t}dt
% x 0;12 | y -0.2;1.3 | eixos Frequência;Intensidade | mover a;3;0.5;5;0.1;Frequência da nota grave | mover b;7;5.5;11;0.1;Frequência da nota aguda | mover L;6;1;14;0.5;Duração do sinal | curva abs(sin((x-a)*L/2)/((x-a)*L/2+0.000001))+0.6*abs(sin((x-b)*L/2)/((x-b)*L/2+0.000001)) # azul; nome espectro | vert a # ouro; tracejado | vert b # laranja; tracejado | fala Um som com duas notas mostra dois picos. Com duração {L|1}, cada pico tem largura perto de {12.566/L|1}: sinal longo, pico estreito.
? Que frequências aparecem no espectro de $\operatorname{sen}(3t)+2\operatorname{sen}(8t)$?
- Cada seno dá um pico na sua frequência. :: \omega=3,\quad\omega=8
* 3 e 8, o segundo com o dobro da altura

## Transformada de Laplace
Transforma derivadas em multiplicações por $s$. Uma equação diferencial vira uma equação algébrica, que se resolve com frações.
$ F(s)=\int_0^\infty f(t)e^{-st}dt
$ \mathcal L\{f'\}=sF(s)-f(0)
$ \mathcal L\{e^{-at}\}=\frac{1}{s+a}
% x 0;8 | y -0.2;1.3 | eixos Tempo;Valor | mover a;1;0.2;3;0.05;Constante a | mover s;0.5;0.1;3;0.05;Valor de s | curva exp(-a*x) # azul; nome sinal | curva exp(-s*x) # cinza; tracejado; nome peso | curva exp(-(a+s)*x) # laranja; nome produto | area exp(-(a+s)*x);0;8 # laranja | fala A transformada em s = {s|2} é a área laranja: 1 / ({s|2} + {a|2}) = {1/(s+a)|3}.
? Resolva $y'+2y=0$ com $y(0)=5$ por Laplace.
- Transforme. :: sY-5+2Y=0
- Isole. :: Y=\frac{5}{s+2}
- Volte. :: y=5e^{-2t}
* $5e^{-2t}$
! der(t,1,5*exp(-2*t)) = -10*exp(-2)

## Transformada Z
É a Laplace dos sinais em amostras, como os que passam por um processador. A posição dos **polos** diz se o sistema é estável: dentro do círculo de raio 1, o sinal morre. Fora, explode.
$ X(z)=\sum_{n=0}^{\infty}x[n]\,z^{-n}
% x -1;26 | y -2.2;2.4 | eixos Amostra n;Saída | mover p;0.8;-1.1;1.1;0.02;Polo p | pontos p^n;0;25 # azul | horiz 0 # cinza | fala Com polo em {p|2}, a saída é {p|2} elevado a n. {abs(p)>1.005 ? "Fora do círculo unitário: instável." : abs(p)>0.995 ? "Na borda: nem cresce nem some." : "Dentro do círculo: estável."} {p<0 ? "Polo negativo alterna o sinal." : ""}
? O filtro $y[n]=0,5y[n-1]+x[n]$ é estável?
- O polo é 0,5. :: H(z)=\frac{1}{1-0,5z^{-1}}
- Está dentro do círculo. :: |0,5|<1
* Sim

## Convolução
É a resposta de um sistema a um sinal: cada pedaço do sinal deixa um rastro, e os rastros se somam. Na frequência, ela vira uma simples multiplicação.
$ (f*g)(t)=\int f(\tau)\,g(t-\tau)\,d\tau
$ \widehat{f*g}=\hat f\cdot\hat g
% x -1;7 | y -0.2;1.6 | mover t;1.5;-0.5;6.5;0.02;Posição t | curva x>0&&x<2 ? 1 : 0 # azul; nome f: pulso | curva x<t&&x>t-2 ? 1 : 0 # laranja; nome g deslizando | area x>0&&x<2&&x<t&&x>t-2 ? 1 : 0;0;2 # ouro | curva max(0,min(x,4-x))/2;0;6.5 # rosa; nome resultado (metade) | ponto t;max(0,min(t,4-t))/2 # rosa; grosso | fala A área comum às duas é {max(0,min(t,4-t))|2}. Deslizando uma sobre a outra, dois pulsos retangulares formam um triângulo.
? Qual a duração da convolução de um pulso de 2 s com outro de 3 s?
- As durações se somam. :: 2+3=5
* 5 s
! 2+3 = 5
`;
