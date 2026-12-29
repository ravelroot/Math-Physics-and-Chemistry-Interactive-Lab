export default String.raw`
# Química industrial | avancado
> Da bancada para mil toneladas por dia.

## Balanço de massa e reciclo
O que entra menos o que sai é o que acumula. Reagente que sobra volta para o começo: é o **reciclo**, que aproveita quase tudo.
$ \text{entra}-\text{sai}+\text{gerado}-\text{consumido}=\text{acúmulo}
% x -1;11 | y -1.6;3.4 | eixos nao | mover x;0.3;0.05;0.95;0.01;Conversão por passagem | mover r;0.9;0;0.99;0.01;Fração reciclada | tempo t;0;1;1.6 | ret 4;1;2;1.8 # azul; cheio; nome reator | ret 7.6;1;1.6;1.8 # laranja; cheio; nome separa | seta -0.6;1;2.9;1 # claro; grosso | seta 5.1;1;6.7;1 # claro; grosso | seta 8.5;1;10.6;1 # verde; grosso; nome produto | seg 7.6;1.9;7.6;2.9 # ouro; grosso | seg 7.6;2.9;1.4;2.9 # ouro; grosso | seta 1.4;2.9;1.4;1.15 # ouro; grosso | cada k;0;5 > ponto 7.6-6.2*((t+k/6)%1);2.9 # branco | seta 7.6;0.05;7.6;-1.2 # rosa; nome purga | texto 9.7;1.75;{100*x/(1-r*(1-x))|0}% # verde; grosso | texto 4;-0.4;{100*x|0}% por passagem # claro | texto 4.5;2.5;recicla {100*r|0}% # ouro | fala Por passagem converte {100*x|0}%, mas com o reciclo o total sobe para {100*x/(1-r*(1-x))|1}%.
? Um reator converte 25% por passagem e recicla 96% do resto. Qual a conversão total?
- Aplique. :: \frac{0,25}{1-0,96\cdot0,75}
* 89%
! 0.25/(1-0.96*0.75) = 0.893

## Reatores químicos
**Batelada**: põe tudo, espera, tira. **CSTR**: tanque agitado contínuo. **PFR**: um tubo. Para a mesma produção, o tubo costuma ser menor.
$ X_{\text{CSTR}}=\frac{k\tau}{1+k\tau},\qquad X_{\text{PFR}}=1-e^{-k\tau}
% x 0;8 | y 0;1.05 | eixos Tempo de residência (vezes 1/k);Conversão | mover T;2;0;7.8;0.05;Tempo de residência | mover n;3;1;10;1;Tanques em série | curva 1-exp(-x) # azul; grosso; nome tubo | curva x/(1+x) # laranja; grosso; nome um tanque | curva 1-1/(1+x/n)^n # verde; nome {n|0} tanques em série | ponto T;1-exp(-T) # ouro; grosso | ponto T;T/(1+T) # ouro; grosso | fala Tubo {100*(1-exp(-T))|0}%, um tanque {100*T/(1+T)|0}%, {n|0} tanques {100*(1-1/(1+T/n)^n)|0}%. Muitos tanques imitam o tubo.
? Que tempo de residência um CSTR precisa para 80% com $k=0,5$ min⁻¹?
- Isole. :: \tau=\frac{X}{k(1-X)}
* 8 min
! 0.8/(0.5*0.2) = 8

## Grandes processos
**Haber-Bosch**: amônia, que alimenta metade do mundo em adubo. **Contato**: ácido sulfúrico. **Cloro-soda**: cloro e soda da água salgada. **Alto-forno**: ferro a partir do minério.
$ \text N_2+3\text H_2\rightleftharpoons2\text{NH}_3\quad\text{Fe}_2\text O_3+3\text{CO}\to2\text{Fe}+3\text{CO}_2
% x -5;6 | y -0.6;6.4 | eixos nao | tempo t;0;1;2.4 | poli -1.4;6;1.4;6;2.2;1.8;1.5;0;-1.5;0;-2.2;1.8 # cinza; cheio | poli -2;2.2;2;2.2;1.5;0.6;-1.5;0.6 # laranja; cheio; luz 0.6 | ret 0;0.3;2.9;0.55 # ouro; cheio | cada k;0;9 > ponto (k%4-1.5)*0.7;6-((t+k/10)%1)*3.6 # rosa | cada k;0;7 > ponto (k%4-1.5)*0.75;2+((t+k/8)%1)*4 # azul; fino | seta 4.2;2;2.3;1.6 # azul; grosso; nome ar quente | texto 3.6;5.5;minério e carvão # rosa | texto 3.7;0.3;ferro líquido # ouro | texto -3.6;4;200 °C # claro | texto -3.8;1.4;1 900 °C # laranja | fala O carvão vira CO, que tira o oxigênio do minério. O ferro líquido junta embaixo, e a escória boia sobre ele.
? Quanto ferro (56) sai de 1 t de Fe₂O₃ (160)?
- 2 Fe por fórmula. :: \frac{112}{160}\cdot1000
* 700 kg
! 112/160*1000 = 700
`;
