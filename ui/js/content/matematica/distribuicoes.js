export default String.raw`
# Distribuições de probabilidade | avancado
> Cada tipo de acaso tem a sua curva.

## Poisson
Conta coisas raras num intervalo: ligações por hora, defeitos por metro, gols por jogo.
$ P(X=k)=\frac{\lambda^ke^{-\lambda}}{k!}
% x -0.6;15.6 | y 0;max(0.2,1.2*L^g*exp(-L)/fact(g)) | eixos Ocorrências;Probabilidade | mover L;3;0.5;10;0.1;Média λ | var g;floor(L) | barras L^n*exp(-L)/fact(n);0;15 # azul | vert L # ouro; tracejado; nome média | fala Chance de nenhuma: {100*exp(-L)|1}%. Chance de exatamente 3: {100*L^3*exp(-L)/6|1}%. Média e variância são iguais.
? Chegam 2 clientes por minuto. Qual a chance de não chegar nenhum em 1 minuto?
- Poisson com $k=0$. :: e^{-2}
* 13,5%
! exp(-2) = 0.1353

## Uniforme e exponencial
**Uniforme**: tudo igualmente provável. **Exponencial**: tempo até o próximo evento, sem memória.
$ f(x)=\lambda e^{-\lambda x},\qquad P(X>t)=e^{-\lambda t}
% x 0;10 | y 0;1.05 | eixos Tempo de espera;Densidade | mover L;0.5;0.1;1;0.01;Eventos por minuto | mover t;3;0;9.8;0.1;Já esperei | curva L*exp(-L*x) # azul; grosso | area L*exp(-L*x);t;10 # laranja | vert t # ouro; tracejado | fala Chance de esperar mais de {t|1} min: {100*exp(-L*t)|1}%. A espera média é {1/L|1} min, e não diminui por já ter esperado.
? Uma lâmpada dura em média 1.000 h (exponencial). Qual a chance de passar de 2.000 h?
- Aplique. :: e^{-2}
* 13,5%
! exp(-2) = 0.1353

## Teorema central do limite
Some muitas coisas aleatórias, de qualquer tipo, e nasce a curva do **sino**. É por isso que ela aparece em toda parte.
$ \bar X\approx N\left(\mu,\frac{\sigma^2}{n}\right)
% x 1;6 | y 0;2.2 | eixos Média dos dados;Densidade | mover n;2;1;20;1;Dados lançados | var s;1.7078/sqrt(n) | curva exp(-((x-3.5)/s)^2/2)/(s*2.5066) # laranja; grosso | cada k;0;100 > ret (n+k)/n;n/6^n*sum(j,0,floor(k/6),(-1)^j*comb(n,j)*comb(k-6*j+n-1,n-1))/2;0.9/n;n/6^n*sum(j,0,floor(k/6),(-1)^j*comb(n,j)*comb(k-6*j+n-1,n-1)) # azul; cheio; se k<=5*n&&n<=9 | fala {n==1 ? "Um dado: tudo igual." : n==2 ? "Dois dados: já vira um triângulo." : "Quanto mais dados, mais estreito e mais parecido com o sino."} Desvio da média: {s|2}.
? Peso médio 70 kg e desvio 15. Qual o desvio da média de 25 pessoas?
- Divida pela raiz. :: \frac{15}{5}
* 3 kg
! 15/sqrt(25) = 3

## Qui-quadrado, t e outras
Servem para testes. A **t** é um sino de cauda gorda para poucas amostras. O **qui-quadrado** compara o observado com o esperado.
$ \chi^2=\sum\frac{(O-E)^2}{E}
% x 0;20 | y 0;0.5 | eixos Valor de qui-quadrado;Densidade | mover k;4;1;12;1;Graus de liberdade | mover q;9.5;0.5;19.5;0.1;Valor obtido | curva min(1,x^(k/2-1)*exp(-x/2)/(2^(k/2)*gamma(k/2)));0.02;20 # azul; grosso | area min(1,x^(k/2-1)*exp(-x/2)/(2^(k/2)*gamma(k/2)));q;20 # laranja | vert q # ouro; tracejado | fala Chance de dar isso ou mais por acaso: {100*(1-integral(x,0.0001,q,x^(k/2-1)*exp(-x/2)/(2^(k/2)*gamma(k/2))))|1}%. Abaixo de 5% costuma-se desconfiar do acaso.
? Um dado em 60 lances deu 6 vezes o 1 e 14 vezes o 6 (esperado 10 cada). Qual a soma desses dois termos?
- $\frac{16}{10}$ cada. :: 1,6+1,6
* 3,2
! (6-10)^2/10+(14-10)^2/10 = 3.2
`;
