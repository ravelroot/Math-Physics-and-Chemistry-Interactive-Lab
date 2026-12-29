export default String.raw`
# Cinética química | intermediario
> Algumas reações levam milésimos, outras levam milênios.

## Velocidade e colisões
Para reagir, as partículas precisam bater com força e na posição certa. Mais concentração, mais calor e mais superfície: mais rápido.
~ Guardar comida na geladeira reduz a velocidade das reações que a estragam.
$ v=-\frac1a\frac{\Delta[\text A]}{\Delta t}
% x 0;60 | y 0;1.1 | eixos Tempo (s);Concentração (mol/L) | mover k;0.05;0.01;0.2;0.005;Rapidez da reação | mover t;12;0;58;0.5;Instante;s | curva exp(-k*x) # rosa; grosso; nome reagente | curva 1-exp(-k*x) # azul; grosso; nome produto | tangente exp(-k*x);t # ouro; tracejado | ponto t;exp(-k*t) # ouro; grosso | fala Em {t|1} s a velocidade é {k*exp(-k*t)*1000|1} · 10⁻³ mol/(L·s). Começa rápido e vai parando.
? A concentração cai de 0,80 para 0,50 mol/L em 60 s. Qual a velocidade média?
- Variação sobre tempo. :: \frac{0,30}{60}
* 0,005 mol/(L·s)
! 0.3/60 = 0.005

## Lei de velocidade e ordem
A experiência mostra quanto cada reagente pesa. Ordem 1: dobrar dobra. Ordem 2: dobrar quadruplica. Ordem 0: tanto faz.
$ v=k[\text A]^m[\text B]^n
% x 0;40 | y 0;1.1 | eixos Tempo;Concentração | mover k;0.08;0.02;0.2;0.005;Constante k | curva max(0,1-k*x/2) # laranja; grosso; nome ordem 0 | curva exp(-k*x) # azul; grosso; nome ordem 1 | curva 1/(1+k*x) # rosa; grosso; nome ordem 2 | horiz 0.5 # cinza; tracejado | ponto ln(2)/k;0.5 # ouro; grosso; nome meia-vida {ln(2)/k|1} | fala Só na ordem 1 a meia-vida é sempre a mesma, como no decaimento radioativo.
? Dobrar [A] multiplica a velocidade por 4. Dobrar [B] não muda nada. Qual a lei?
- $2^m=4$ e $2^n=1$. :: m=2,\ n=0
* $v=k[\text A]^2$
! log2(4) = 2

## Temperatura e Arrhenius
Poucos graus a mais e muito mais moléculas passam o morro da ativação. Regra prática: 10 °C dobram a velocidade.
$ k=A\,e^{-E_a/RT}
% x 0;60 | y 0;0.045 | eixos Energia (kJ/mol);Fração de moléculas | mover T;300;200;1200;10;Temperatura;K | mover E;20;5;55;1;Energia de ativação;kJ/mol | var b;8.314*T/1000 | curva 2/sqrt(pi)*b^-1.5*sqrt(x)*exp(-x/b)*0.2 # azul; grosso | area 2/sqrt(pi)*b^-1.5*sqrt(x)*exp(-x/b)*0.2;E;60 # laranja; luz 0.7 | vert E # ouro; tracejado; nome barreira | fala Só a parte laranja consegue reagir: e^(−Ea/RT) = {exp(-E/b)*1e6|1} em cada milhão.
? Com $E_a=50$ kJ/mol, quantas vezes a reação acelera de 298 K para 308 K?
- Razão de Arrhenius. :: e^{\frac{50000}{8,314}\left(\frac1{298}-\frac1{308}\right)}
* 1,93 vez
! exp(50000/8.314*(1/298-1/308)) = 1.926

## Catalisadores
Abrem um caminho com morro menor e saem inteiros. O carro tem um no escapamento. O corpo tem milhares: as **enzimas**.
$ v=\frac{v_{\max}[S]}{K_M+[S]}
% x 0;10 | y 0;10 | eixos Andamento;Energia | mover c;0.55;0;0.8;0.01;Força do catalisador | tempo t;0;10;5 | curva 4+4.5*exp(-(x-5)^2/1.6)-2/(1+exp(-(x-5.6)*2.2)) # cinza; grosso; nome sem catalisador | curva 4+4.5*(1-c)*exp(-(x-5)^2/1.6)-2/(1+exp(-(x-5.6)*2.2)) # verde; grosso; nome com catalisador | ponto t;4+4.5*(1-c)*exp(-(t-5)^2/1.6)-2/(1+exp(-(t-5.6)*2.2)) # ouro; grosso | fala O morro caiu {100*c|0}%. O começo e o fim não mudam, então o ΔH é o mesmo.
? O catalisador muda o ΔH?
- Compare início e fim. :: \Delta H_{\text{com}}=\Delta H_{\text{sem}}
* Não
`;
