export default String.raw`
# Mecanismos e síntese orgânica | avancado
> O filme em câmera lenta de cada reação.

## SN1 e SN2
**SN2**: um entra enquanto o outro sai, pelas costas, e a molécula vira do avesso como guarda-chuva. **SN1**: primeiro sai, depois entra.
$ v_{SN2}=k[\text{RX}][\text{Nu}],\qquad v_{SN1}=k[\text{RX}]
% x -5;5 | y -2.4;2.4 | eq | eixos nao | escolha s;2;Mecanismo;2=SN2,1=SN1 | tempo t;0;1;4;vez | circ 0;0;0.45 # cinza; cheio; nome C | var g;s==2 ? 0.9*(1-2*t) : t<0.45 ? 0.9*(1-t/0.45) : -0.9*max(0,(t-0.55)/0.45) | cada k;0;2 > seg 0;0;-g*0.8;1.5*cos(k*tau/3) # claro; grosso | cada k;0;2 > circ -g*0.8;1.5*cos(k*tau/3);0.26 # branco; cheio; luz 0.6 | circ s==2 ? 1.5+2.6*max(0,t-0.35) : 1.5+3*min(1,t/0.5);0;0.48 # verde; cheio; nome Br | circ s==2 ? min(-1.5,-4.2+5*t) : t<0.55 ? -4.2 : min(-1.5,-4.2+6*(t-0.55));0;0.42 # rosa; cheio; nome OH | fala {s==2 ? (t<0.4 ? "O OH⁻ ataca por trás." : t<0.6 ? "Estado de transição: ligação metade formada, metade quebrada." : "O bromo saiu e a molécula inverteu.") : (t<0.5 ? "O bromo sai sozinho: etapa lenta." : t<0.6 ? "Sobra um carbocátion plano." : "O OH⁻ entra por qualquer lado: mistura de espelhos.")}
? Dobrar o nucleófilo dobra a velocidade. SN1 ou SN2?
- Depende dos dois. :: v=k[\text{RX}][\text{Nu}]
* SN2

## Substituição aromática
O anel é atacado por algo com fome de elétrons e depois recupera a estabilidade. O grupo que já está lá decide onde o próximo entra.
$ \text C_6\text H_6+\text{Br}_2\xrightarrow{\text{FeBr}_3}\text C_6\text H_5\text{Br}+\text{HBr}
% x -4;4 | y -2.4;2.4 | eq | eixos nao | escolha g;1;Grupo já no anel;1=OH (doa),0=NO₂ (puxa) | tempo t;0;1;2.4 | regular 0;0;1.3;6;pi/2 # claro; grosso | circ 0;0;0.75 # azul | texto 0;1.9;{g==1 ? "OH" : "NO₂"} # ouro; grosso | cada k;1;5 > ponto 1.3*sin(k*pi/3);1.3*cos(k*pi/3) # grosso; cor g==1 ? (k==1||k==5||k==3 ? "verde" : "rosa") : (k==2||k==4 ? "verde" : "rosa") | texto 2;0.9;orto # cor g==1 ? "verde" : "rosa" | texto 2;-0.9;meta # cor g==0 ? "verde" : "rosa" | texto 0;-1.8;para # cor g==1 ? "verde" : "rosa" | ponto g==1 ? 0 : 1.13+1.6*(1-t);g==1 ? -1.3-1*(1-t) : -0.65-0.5*(1-t) # laranja; grosso | fala {g==1 ? "Grupo que doa elétrons: acelera e manda para orto e para." : "Grupo que puxa: desacelera e manda para meta."}
? Onde entra o próximo grupo no nitrobenzeno?
- O NO₂ puxa elétrons. :: \text{meta}
* Meta

## Adições e Diels-Alder
Duas moléculas se fecham num anel num passo só, trocando seis elétrons em roda. Muito usada para montar remédios.
$ \text{dieno}+\text{dienófilo}\to\text{cicloexeno}
% x -4;4 | y -2.2;2.4 | eq | eixos nao | tempo t;0;1;3.6;vez | var s;1.3*(1-min(1,1.3*t)) | seg -0.35;1.1+s*0.4;-1.1;0.35+s*0.4 # claro; grosso | seg -0.35;1.1+s*0.4;0.35;1.1+s*0.4 # claro; grosso | seg 0.35;1.1+s*0.4;1.1;0.35+s*0.4 # claro; grosso | seg -0.6;-0.7-s*0.5;0.6;-0.7-s*0.5 # claro; grosso | seg -0.3;1.0+s*0.4;0.3;1.0+s*0.4 # laranja; grosso; se s<=0.02 | seg -0.42;0.95+s*0.4;-0.98;0.4+s*0.4 # laranja; grosso; se s>0.02 | seg 0.42;0.95+s*0.4;0.98;0.4+s*0.4 # laranja; grosso; se s>0.02 | seg -0.5;-0.55-s*0.5;0.5;-0.55-s*0.5 # laranja; grosso; se s>0.02 | seg -1.1;0.35+s*0.4;-0.6;-0.7-s*0.5 # verde; grosso; luz min(1,1.3*t) | seg 1.1;0.35+s*0.4;0.6;-0.7-s*0.5 # verde; grosso; luz min(1,1.3*t) | cada k;0;1 > ponto (k*2-1)*1.1;0.35+s*0.4 # azul; grosso | cada k;0;1 > ponto (k*2-1)*0.35;1.1+s*0.4 # azul; grosso | cada k;0;1 > ponto (k*2-1)*0.6;-0.7-s*0.5 # azul; grosso | fala {s>0.05 ? "Quatro elétrons de cima e dois de baixo se movem juntos." : "Nasceu um anel de seis com uma dupla só, e duas ligações novas em verde."}
? Quantas ligações simples novas entre as moléculas surgem?
- Uma em cada ponta. :: 2
* 2
! 1+1 = 2

## Planejar uma síntese
Comece pelo fim: que última ligação formar? E de onde veio essa peça? É a **retrossíntese**. O rendimento de cada etapa se multiplica.
$ \eta_{\text{total}}=\prod\eta_i
% x 0;20 | y 0;105 | eixos Etapas;Rendimento total (%) | mover r;85;40;99;1;Rendimento por etapa;% | mover n;8;1;19;1;Etapas | curva 100*(r/100)^x # azul; grosso | ponto n;100*(r/100)^n # ouro; grosso; nome {100*(r/100)^n|1}% | fala {n|0} etapas de {r|0}% deixam só {100*(r/100)^n|1}%. Por isso se prefere caminhos curtos e com ramos que se juntam.
? Três etapas de 80%, 90% e 50%. Qual o total?
- Multiplique. :: 0,8\cdot0,9\cdot0,5
* 36%
! 0.8*0.9*0.5 = 0.36
`;
