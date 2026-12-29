export default String.raw`
# Química dos materiais | avancado
> A mesma química, arrumada de outro jeito, muda tudo.

## Alótropos do carbono
Grafite risca, diamante corta vidro, grafeno conduz melhor que o cobre. São todos carbono puro.
$ \text{diamante }sp^3,\qquad\text{grafite }sp^2
%% alcance 8 | cam 0.6;0.35 | escolha r;diamante;Forma;diamante=Diamante,grafite=Grafite | mover n;2;1;3;1;Tamanho | rede r;n | fala {r=="diamante" ? "Cada carbono preso a 4 em todas as direções: o material natural mais duro." : "Folhas que escorregam umas sobre as outras: lápis e lubrificante."}
%% alcance 7.4 | cam 0.6;0.35 | mover e;0.9;0.5;1.2;0.02;Tamanho | mol fulereno;e | fala Fulereno, C₆₀: 12 pentágonos e 20 hexágonos, o mesmo desenho da bola de futebol.
? Por que o grafite conduz e o diamante não?
- No grafite sobra 1 elétron por átomo. :: sp^2+1\,e^-\ \text{livre}
* Porque só o grafite tem elétrons livres entre os átomos

## Ligas metálicas e diagrama de fases
Misturar metais muda a resistência e a fusão. Ferro com até 2% de carbono é **aço**. Cobre com estanho é bronze, com zinco é latão. O **eutético** é a mistura que funde na menor temperatura.
$ f_\alpha=\frac{C_L-C_0}{C_L-C_\alpha}
% x 0;100 | y 100;350 | eixos Estanho (%);Temperatura (°C) | mover c;40;2;98;1;Estanho;% | mover T;230;110;340;1;Temperatura;°C | curva x<61.9 ? 327-2.326*x : 183+1.286*(x-61.9) # azul; grosso; nome líquido acima | curva 183;19;97.5 # laranja; grosso; nome eutético | curva x<19 ? 327-7.58*x : 183;0;19 # rosa; nome sólido abaixo | ponto c;T # ouro; grosso | fala {T>(c<61.9 ? 327-2.326*c : 183+1.286*(c-61.9)) ? "Tudo líquido." : T>183&&c>19&&c<97.5 ? "Pasta: sólido e líquido juntos." : "Sólido."} Chumbo com estanho, a solda antiga. Com 61,9% de estanho funde a só 183 °C.
? Uma liga de 40% de Sn está em T onde o sólido tem 15% e o líquido 55%. Qual a fração líquida?
- Regra da alavanca. :: \frac{40-15}{55-15}
* 62,5%
! (40-15)/(55-15) = 0.625

## Cerâmicas, vidros e semicondutores
**Cerâmica**: dura, isolante, aguenta calor. **Vidro**: líquido que esfriou sem se organizar. **Silício dopado**: base de todo chip.
$ \text{SiO}_2\ \text{cristal}\ \text{contra}\ \text{SiO}_2\ \text{vidro}
% x -4;4 | y -2.6;2.6 | eq | eixos nao | mover d;0;0;1;0.01;Desordem | cada i;-3;3 > cada j;-2;2 > seg i*1.1+d*0.35*sin(i*7.1+j*3.3);j*1.05+d*0.35*cos(i*4.7+j*5.9);(i+1)*1.1+d*0.35*sin((i+1)*7.1+j*3.3);j*1.05+d*0.35*cos((i+1)*4.7+j*5.9) # cinza | cada i;-3;3 > cada j;-2;1 > seg i*1.1+d*0.35*sin(i*7.1+j*3.3);j*1.05+d*0.35*cos(i*4.7+j*5.9);i*1.1+d*0.35*sin(i*7.1+(j+1)*3.3);(j+1)*1.05+d*0.35*cos(i*4.7+(j+1)*5.9) # cinza | cada i;-3;3 > cada j;-2;2 > ponto i*1.1+d*0.35*sin(i*7.1+j*3.3);j*1.05+d*0.35*cos(i*4.7+j*5.9) # azul; grosso | fala {d<0.1 ? "Cristal: ordem que se repete. Quartzo." : d<0.6 ? "Perdendo a ordem." : "Vidro: as mesmas ligações, sem padrão. Não tem temperatura exata de fusão."}
? O silício tem 4 elétrons de valência. Dopar com fósforo (5) cria que tipo?
- Sobra um elétron. :: 5-4=1
* Tipo N
! 5-4 = 1
`;
