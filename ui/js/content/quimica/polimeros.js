export default String.raw`
# Polímeros | avancado
> Correntes de milhares de elos: plástico, borracha, náilon e DNA.

## Polimerização
Um **monômero** com dupla se abre e se liga ao próximo, e assim por diante. De etileno sai polietileno, de propileno, polipropileno. Outros se juntam soltando água: náilon, poliéster.
$ n\,\text{CH}_2=\text{CH}_2\to\text{–(CH}_2\text{–CH}_2)_n\text{–}
% x -0.5;12.5 | y -2.4;2.4 | eixos nao | tempo t;0;12;7 | cada k;0;11 > ponto t>k ? 0.6+k : 0.6+k+0.4*sin(k*3);t>k ? 0.45*(k%2*2-1) : 1.7*cos(k*2.3) # cor t>k ? "azul" : "cinza"; grosso | cada k;0;10 > seg 0.6+k;0.45*(k%2*2-1);1.6+k;-0.45*(k%2*2-1) # azul; grosso; se t>k+1 | fala {min(12,floor(t)+1)|0} unidades ligadas. Uma sacola comum tem correntes com milhares delas.
? Um polietileno tem massa 56.000 g/mol. Quantas unidades de etileno (28)?
- Divida. :: \frac{56.000}{28}
* 2.000
! 56000/28 = 2000

## Estrutura e propriedades
Correntes soltas amolecem no calor: **termoplástico**, reciclável. Presas por pontes: **termofixo**, não derrete. Poucas pontes: **elastômero**, estica e volta.
$ T<T_g:\ \text{duro},\qquad T>T_g:\ \text{flexível}
% x -5;5 | y -2.4;2.4 | eixos nao | mover s;0;0;1;0.01;Esticar | mover p;4;0;10;1;Pontes de enxofre | cada j;-2;2 > param u*(3+1.6*s);j*0.8*(1-0.25*s)+(1-0.85*s)*0.32*sin(9*u+j*1.7)+0.1*sin(3*u);-1;1 # azul; grosso | cada k;0;9 > seg (3+1.6*s)*(-0.85+0.19*k);((k%4)-2)*0.8*(1-0.25*s)+0.1;(3+1.6*s)*(-0.85+0.19*k);((k%4)-1)*0.8*(1-0.25*s)-0.1 # ouro; grosso; se k<p | fala {p==0 ? "Sem pontes: esticou, escorregou e não volta." : p<6 ? "Poucas pontes: borracha, volta ao soltar." : "Muitas pontes: fica rígido, como o pneu duro ou a baquelite."}
? Por que um pneu não pode ser derretido e refeito como uma garrafa PET?
- As pontes prendem as correntes. :: \text{termofixo}
* Porque a vulcanização cria ligações entre as correntes

## Reciclagem e bioplásticos
O número no triângulo diz o tipo: 1 PET, 2 PEAD, 3 PVC, 4 PEBD, 5 PP, 6 PS, 7 outros. Bioplástico vem da cana ou do milho, e só alguns se degradam.
$ \text{massa evitada}=\text{massa}\times\text{taxa de reciclagem}
% x 0;50 | y 0;105 | eixos Anos;Material que ainda circula (%) | mover r;0.6;0;0.98;0.01;Reciclado a cada ciclo | mover c;3;1;10;1;Duração do ciclo;anos | curva 100*r^(floor(x/c)) # azul; grosso | horiz 50 # cinza; tracejado | fala Reciclando {100*r|0}% a cada {c|0} anos, depois de 10 anos ainda circulam {100*r^floor(10/c)|1}% do material original.
? Uma cidade gera 200 t de plástico e recicla 23%. Quanto vai para o aterro?
- Sobra. :: 200\cdot0,77
* 154 t
! 200*0.77 = 154
`;
