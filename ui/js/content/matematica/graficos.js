export default String.raw`
# Tabelas e gráficos | basico
> Ler um gráfico é não ser enganado por ele.

## Barras, linhas e setores
**Barras** comparam, **linhas** mostram a mudança no tempo, **setores** mostram partes de um todo.
$ \text{ângulo do setor}=\frac{\text{parte}}{\text{total}}\cdot360°
% x -5;5 | y -2.4;2.4 | eq | eixos nao | mover a;40;5;80;1;Futebol;% | mover b;25;0;60;1;Vôlei;% | var c;max(0,100-a-b) | fatia -2.4;0;1.9;pi/2;pi/2-a*pi/50 # azul | fatia -2.4;0;1.9;pi/2-a*pi/50;pi/2-(a+min(b,100-a))*pi/50 # laranja | fatia -2.4;0;1.9;pi/2-(a+min(b,100-a))*pi/50;-3*pi/2 # ouro | ret 1.6;-1.8+a*0.02;0.8;a*0.04 # azul; cheio | ret 2.8;-1.8+min(b,100-a)*0.02;0.8;min(b,100-a)*0.04 # laranja; cheio | ret 4;-1.8+c*0.02;0.8;c*0.04+0.01 # ouro; cheio | texto 1.6;-2.15;futebol # azul | texto 2.8;-2.15;vôlei # laranja | texto 4;-2.15;outros # ouro | fala O futebol ocupa {a*3.6|0}° da pizza. Os mesmos dados em barras são mais fáceis de comparar.
? 45 de 180 alunos vão a pé. Quantos graus tem esse setor?
- Fração do círculo. :: \frac{45}{180}\cdot360
* 90°
! 45/180*360 = 90

## Gráfico que engana
Cortar o eixo faz uma diferença pequena parecer enorme. Olhe sempre onde o eixo **começa**.
$ \text{variação}=\frac{\text{novo}-\text{velho}}{\text{velho}}
% x -0.7;3.7 | y -0.1;1.15 | eixos nao | mover z;0;0;48;1;Onde o eixo começa | seg -0.6;0;3.6;0 # claro; grosso | ret 0.5;(50-z)/(54-z)/2;0.9;(50-z)/(54-z) # azul; cheio | ret 2.5;0.5;0.9;1 # laranja; cheio | texto 0.5;(50-z)/(54-z)+0.06;50 # branco; grosso | texto 2.5;1.06;54 # branco; grosso | fala A diferença real é de 8%. Com o eixo começando em {z|0}, a segunda barra parece {(54-z)/(50-z)|1} vezes maior.
? As vendas foram de 200 para 230. Qual o aumento?
- Diferença sobre o inicial. :: \frac{30}{200}
* 15%
! 30/200*100 = 15

## Histograma e distribuição
Agrupe os dados em faixas e conte. A forma mostra se é simétrico, torto ou com dois picos.
$ \text{amplitude da faixa}=\frac{\text{maior}-\text{menor}}{\text{número de faixas}}
% x 0;100 | y 0;0.6 | eixos Nota;Fração dos alunos | mover w;10;4;25;1;Largura da faixa | cada k;0;24 > ret (k+0.5)*w;0.5*(0.5*(erf(((k+1)*w-60)/22.6)-erf((k*w-60)/22.6)));w*0.94;0.5*(erf(((k+1)*w-60)/22.6)-erf((k*w-60)/22.6)) # azul; cheio; se k*w<100 | curva w*exp(-((x-60)/16)^2/2)/40.1 # ouro; grosso | fala Faixas de {w|0} pontos. {w<6 ? "Finas demais: muito detalhe." : w>18 ? "Largas demais: some a forma." : "Boa largura para ver a forma."}
? Dados de 12 a 60 em 6 faixas. Qual a largura?
- Amplitude dividida. :: \frac{60-12}{6}
* 8
! (60-12)/6 = 8
`;
