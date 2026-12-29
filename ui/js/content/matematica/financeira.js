export default String.raw`
# Matemática financeira | intermediario
> O dinheiro tem preço, e o preço é o juro. Aqui está a conta que os bancos fazem.

## Juros simples e compostos
No juro simples, a taxa incide sempre sobre o valor inicial. No composto, incide sobre o total acumulado: juros sobre juros.
No começo parecem iguais. Com o tempo, o composto dispara.
$ M_{\text{simples}}=C(1+in)
$ M_{\text{composto}}=C(1+i)^n
@ C | capital inicial
@ i | taxa por período
@ n | número de períodos
% x 0;40 | y 0;12000 | eixos Meses;Montante (R$) | mover i;5;1;8;0.1;Taxa ao mês;% | mover n;24;0;40;1;Meses | curva 1000*(1+i*x/100);0;40 # azul; nome simples | curva 1000*(1+i/100)^x;0;40 # laranja; nome composto | ponto n;1000*(1+i*n/100) # azul | ponto n;min(12000,1000*(1+i/100)^n) # laranja | fala Depois de {n|0} meses, R$ 1.000 viram R$ {1000*(1+i*n/100)|2} no simples e R$ {1000*(1+i/100)^n|2} no composto.
= Juros compostos | in c;1000;0;1000000000;Capital;R$ | in i;1;0;100;Taxa por período;% | in n;12;0;1200;Períodos | in d;0;0;10000000;Depósito por período;R$ | out Montante ; c*(1+i/100)^n+(i==0 ? d*n : d*((1+i/100)^n-1)/(i/100)) ; reais ; 2 | out Taxa equivalente em 12 períodos ; 100*((1+i/100)^12-1) ; % ; 2
? Quanto rendem 5.000 reais a 1% ao mês por 12 meses, em juros compostos?
- Aplique a fórmula. :: 5000\cdot1,01^{12}\approx5634,13
- Subtraia o capital. :: 634,13
* 634,13 reais de juros
! 5000*1.01^12-5000 = 634.13

## Taxas equivalentes
Taxa mensal de 2% não é 24% ao ano: os juros se compõem. Duas taxas são equivalentes quando levam o mesmo capital ao mesmo montante no mesmo tempo.
$ 1+i_a=(1+i_m)^{12}
% x 0;15 | y 0;450 | eixos Taxa mensal (%);Taxa anual (%) | mover m;8;0.5;15;0.1;Taxa ao mês;% | curva 12*x;0;15 # cinza; tracejado; nome multiplicando por 12 | curva 100*((1+x/100)^12-1);0;15 # laranja; nome taxa de verdade | ponto m;100*((1+m/100)^12-1) # ouro; nome {100*((1+m/100)^12-1)|1}% | fala {m|1}% ao mês são {100*((1+m/100)^12-1)|1}% ao ano, e não {12*m|1}%.
? Qual a taxa anual equivalente a 2% ao mês?
- Componha 12 meses. :: 1,02^{12}\approx1,2682
* 26,82% ao ano
! 1.02^12-1 = 0.2682

## Prestações: tabela Price e SAC
Na **Price**, a parcela é fixa: no começo quase tudo é juro. No **SAC**, a amortização é fixa: a parcela começa maior e cai todo mês, e o total de juros é menor.
$ P_{\text{Price}}=C\cdot\frac{i(1+i)^n}{(1+i)^n-1}
$ P_{\text{SAC}}(k)=\frac Cn+i\left(C-\frac{(k-1)C}{n}\right)
% x 0;25 | y 0;80 | eixos Mês;Parcela para cada R$ 1.000 | mover i;1.5;0.2;3;0.1;Juros ao mês;% | mover n;24;12;24;1;Parcelas | var t;i/100 | var P;1000*t*(1+t)^n/((1+t)^n-1) | cada k;1;n > ret k;(1000*t-(P-1000*t)*((1+t)^(k-1)-1))/2;0.7;1000*t-(P-1000*t)*((1+t)^(k-1)-1) # rosa; cheio; fino | curva P;1;n # azul; nome Price | curva 1000/n+t*(1000-(x-1)*1000/n);1;n # laranja; nome SAC | fala Price: {n|0} parcelas de R$ {P|2}, total R$ {P*n|2}. SAC: de R$ {1000/n+t*1000|2} até R$ {1000/n*(1+t)|2}, total R$ {1000+t*1000*(n+1)/2|2}.
= Financiamento | in C;200000;1;1000000000;Valor financiado;R$ | in i;0.8;0.0001;50;Juros por mês;% | in n;360;1;600;Parcelas;;inteiro | out Parcela na Price ; C*(i/100)*(1+i/100)^n/((1+i/100)^n-1) ; reais ; 2 | out Total na Price ; n*C*(i/100)*(1+i/100)^n/((1+i/100)^n-1) ; reais ; 2 | out Primeira parcela no SAC ; C/n+C*i/100 ; reais ; 2 | out Total no SAC ; C+C*i/100*(n+1)/2 ; reais ; 2
? Um empréstimo de 10.000 reais em 12 parcelas iguais a 2% ao mês. Qual a parcela?
- Calcule $1,02^{12}=1,2682$. :: P=10.000\cdot\frac{0,02\cdot1,2682}{0,2682}
* 945,60 reais
! 10000*0.02*1.02^12/(1.02^12-1) = 945.6

## Inflação, desconto e valor presente
Trazer um valor futuro para hoje é dividir pelos juros. Com inflação, o ganho **real** é menor que o anunciado.
$ VP=\frac{VF}{(1+i)^n}
$ 1+i_{\text{real}}=\frac{1+i}{1+\pi}
% x 0;20 | y 0;2600 | eixos Anos;Valor (R$) | mover r;10;0;15;0.5;Rendimento ao ano;% | mover f;5;0;15;0.5;Inflação ao ano;% | curva min(2600,1000*(1+r/100)^x);0;20 # azul; nome no extrato | curva min(2600,1000*((1+r/100)/(1+f/100))^x);0;20 # ouro; nome poder de compra | horiz 1000 # cinza; tracejado | fala Rendendo {r|1}% com inflação de {f|1}%, o ganho real é de {100*((1+r/100)/(1+f/100)-1)|2}% ao ano.
? Uma aplicação rende 12% num ano em que a inflação foi 5%. Qual o ganho real?
- Divida os fatores. :: \frac{1,12}{1,05}\approx1,0667
* 6,67%, e não 7%
! 1.12/1.05-1 = 0.0667
`;
