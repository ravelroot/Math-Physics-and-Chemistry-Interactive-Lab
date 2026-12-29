export default String.raw`
# Produção, qualidade e manutenção | avancado
> A matemática que faz a fábrica render.

## Eficiência global (OEE)
Multiplique três: tempo ligado, velocidade e peças boas. Fábrica excelente chega a 85%.
$ \text{OEE}=D\times P\times Q
% x -0.6;3.6 | y 0;1.12 | eixos nao | mover d;0.88;0.4;1;0.01;Disponibilidade | mover p;0.9;0.4;1;0.01;Desempenho | mover q;0.97;0.6;1;0.01;Qualidade | barras n==0 ? d : n==1 ? p : n==2 ? q : d*p*q;0;3 # azul | cada k;0;3 > texto k;(k==0 ? d : k==1 ? p : k==2 ? q : d*p*q)+0.05;{100*(k==0 ? d : k==1 ? p : k==2 ? q : d*p*q)|0}% # branco; grosso | cada k;0;3 > texto k;0.05;{k==0 ? "tempo" : k==1 ? "ritmo" : k==2 ? "peças boas" : "OEE"} # ouro; grosso | fala Três notas altas ainda dão {100*d*p*q|0}%. {d*p*q>0.85 ? "Nível mundial." : d*p*q>0.6 ? "Típico, com espaço para melhorar." : "Muita perda."}
? Turno de 480 min com 60 parada, 90% de ritmo e 95% de peças boas. Qual o OEE?
- Disponibilidade 0,875. :: 0,875\cdot0,9\cdot0,95
* 74,8%
! 420/480*0.9*0.95 = 0.748

## Controle estatístico
Medir algumas peças e ver se o processo está no centro e estável. **Seis sigma** significa 3,4 defeitos por milhão.
$ C_{pk}=\min\left(\frac{LS-\mu}{3\sigma},\frac{\mu-LI}{3\sigma}\right)
% x 9.7;10.3 | y 0;14 | eixos base;Medida da peça (mm);Frequência | mover m;10;9.88;10.12;0.005;Média;mm | mover s;0.04;0.015;0.09;0.001;Desvio;mm | curva exp(-((x-m)/s)^2/2)/(s*2.5066) # azul; grosso | area exp(-((x-m)/s)^2/2)/(s*2.5066);9.7;9.85 # rosa | area exp(-((x-m)/s)^2/2)/(s*2.5066);10.15;10.3 # rosa | vert 9.85 # ouro; nome mínimo | vert 10.15 # ouro; nome máximo | fala Cpk {min(10.15-m,m-9.85)/(3*s)|2}, defeitos por milhão: {1e6*(1-0.5*(erf((10.15-m)/s/1.41421)+erf((m-9.85)/s/1.41421)))|0}. {min(10.15-m,m-9.85)/(3*s)>1.33 ? "Processo capaz." : "Precisa centrar ou variar menos."}
? Limites 20 ± 0,3, média 20,06 e desvio 0,06. Qual o Cpk?
- Lado mais perto. :: \frac{0,24}{0,18}
* 1,33
! (20.3-20.06)/(3*0.06) = 1.333

## Confiabilidade e manutenção
Peças falham muito no começo, pouco no meio e de novo no fim: a **curva da banheira**. Trocar antes sai mais barato que parar a linha.
$ R(t)=e^{-(t/\eta)^\beta},\qquad A=\frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}
% x 0;20 | y 0;1.05 | eixos Milhares de horas;Peças ainda boas | mover b;2.5;0.5;5;0.1;Forma β | mover e;10;3;18;0.5;Vida típica;mil h | mover t;5;0;19.5;0.5;Hoje;mil h | curva exp(-(x/e)^b) # azul; grosso | ponto t;exp(-(t/e)^b) # ouro; grosso; nome {100*exp(-(t/e)^b)|0}% | fala {b<0.9 ? "Falhas de infância: teste antes de vender." : b<1.2 ? "Falhas ao acaso: trocar antes não adianta." : "Desgaste: troque antes do joelho da curva."}
? Uma máquina roda 190 h entre falhas e leva 10 h para consertar. Qual a disponibilidade?
- Aplique. :: \frac{190}{200}
* 95%
! 190/(190+10) = 0.95

## Filas, estoque e gargalos
A linha anda no passo da etapa mais lenta. Perto de 100% de uso, a fila explode. O **lote econômico** equilibra pedir muito e guardar muito.
$ L=\frac{\rho}{1-\rho},\qquad Q^*=\sqrt{\frac{2DS}{H}}
% x 0;1 | y 0;20 | eixos Uso da máquina;Peças esperando | mover r;0.8;0.05;0.95;0.01;Uso | curva min(30,x/(1-x));0;0.99 # azul; grosso | ponto r;r/(1-r) # ouro; grosso; nome {r/(1-r)|1} | fala A {100*r|0}% de uso há {r/(1-r)|1} peças na espera, em média. {r>0.88 ? "Mais um pouco e trava." : "Uma folga evita a fila."}
? Demanda 10.000 por ano, pedido custa 50 e guardar custa 4 por peça. Qual o lote?
- Aplique. :: \sqrt{\frac{2\cdot10.000\cdot50}{4}}
* 500 peças
! sqrt(2*10000*50/4) = 500
`;
