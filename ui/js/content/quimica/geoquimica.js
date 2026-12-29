export default String.raw`
# Geoquímica, solo e atmosfera | intermediario
> A química do chão, das rochas e dos ciclos da vida.

## Do que a Terra é feita
Oxigênio e silício são três quartos da crosta: quase toda pedra é silicato. O núcleo é ferro.
$ \text{O }46\%,\ \text{Si }28\%,\ \text{Al }8\%,\ \text{Fe }5\%
% x -3;5 | y -2.4;2.4 | eq | eixos nao | mover r;3200;0;6370;10;Profundidade;km | circ 0;0;2.2 # laranja; cheio | circ 0;0;2.18*(6371-35)/6371 # rosa; cheio | circ 0;0;2.2*3480/6371 # ouro; cheio | circ 0;0;2.2*1220/6371 # branco; cheio; luz 0.9 | seg 2.2;0;2.2*(6371-r)/6371;0 # azul; grosso | ponto 2.2*(6371-r)/6371;0 # azul; grosso | texto 3.7;1;{r<35 ? "crosta" : r<2891 ? "manto" : r<5151 ? "núcleo líquido" : "núcleo sólido"} # branco; grosso | fala {r|0} km. {r<35 ? "Rochas de silício e oxigênio." : r<2891 ? "Rocha quente que escorre centímetros por ano." : r<5151 ? "Ferro derretido: cria o campo magnético." : "Ferro sólido a 5.500 °C, espremido pela pressão."}
? Quanto alumínio há em 1 t de crosta?
- 8%. :: 0,08\cdot1000
* 80 kg
! 0.08*1000 = 80

## Ciclos do carbono e do nitrogênio
Os átomos rodam: ar, planta, bicho, solo, ar. O nitrogênio do ar só entra na vida com bactérias, raios ou fábricas de adubo.
$ \text N_2\to\text{NH}_3\to\text{NO}_3^-\to\text N_2
% x -4;4 | y -2.4;2.4 | eq | eixos nao | escolha c;1;Ciclo;1=Carbono,2=Nitrogênio | tempo t;0;4;6 | circ 0;0;1.7 # escuro | cada k;0;3 > circ 1.7*cos(pi/2-k*pi/2);1.7*sin(pi/2-k*pi/2);0.5 # cheio; cor floor(t)==k ? "ouro" : "azul"; nome {k==0 ? "ar" : c==1 ? (k==1 ? "planta" : k==2 ? "solo" : "animal") : (k==1 ? "bactéria" : k==2 ? "solo" : "planta")} | cada k;0;4 > ponto 1.7*cos(pi/2-(t+k*0.07)*pi/2);1.7*sin(pi/2-(t+k*0.07)*pi/2) # laranja | fala {c==1 ? (t<1 ? "Fotossíntese: o CO₂ vira açúcar." : t<2 ? "Folhas e restos caem." : t<3 ? "Os animais comem." : "Respiração e queima devolvem CO₂.") : (t<1 ? "Bactérias quebram o N₂ do ar." : t<2 ? "Vira amônio e nitrato." : t<3 ? "As raízes absorvem e fazem proteína." : "Decomposição devolve N₂ ao ar.")}
? Uma tonelada de carbono queimado vira quanto CO₂?
- Massa 44 para 12. :: \frac{44}{12}
* 3,67 t
! 44/12 = 3.667

## Solo e agricultura
Planta quer N, P e K, e pH perto de 6. Solo ácido prende os nutrientes: o **calcário** corrige.
$ \text{CaCO}_3+2\text H^+\to\text{Ca}^{2+}+\text H_2\text O+\text{CO}_2
% x 3.5;9 | y 0;1.1 | eixos pH do solo;Nutriente disponível | mover p;5;3.6;8.9;0.05;pH | curva exp(-((x-7)/1.6)^2) # azul; grosso; nome nitrogênio e fósforo | curva 1/(1+exp((x-6.4)*2.4)) # laranja; grosso; nome ferro | curva 1/(1+exp((x-4.9)*4)) # rosa; grosso; nome alumínio tóxico | vert p # ouro; tracejado | fala {p<5.2 ? "Ácido demais: alumínio tóxico. Precisa de calcário." : p<7 ? "Faixa boa para quase todas as culturas." : "Alcalino: falta ferro, as folhas amarelam."} Curvas ilustrativas.
? Quanto calcário (100 g/mol) neutraliza 4 mol de H⁺?
- Um para dois. :: 2\cdot100
* 200 g
! 4/2*100 = 200
`;
