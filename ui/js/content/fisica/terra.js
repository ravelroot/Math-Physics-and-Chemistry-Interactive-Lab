export default String.raw`
# Física da Terra e da atmosfera | intermediario
> Terremotos, ventos, chuva e raios.

## Estações do ano e dias
A Terra gira inclinada 23,4°. Não é a distância ao Sol: é o **ângulo** com que a luz chega.
$ \text{sol ao meio-dia}=90°-|\varphi-\delta|
% x -90;90 | y 0;25 | eixos Latitude (° sul é negativo);Horas de luz | tempo d;0;365;8 | var s;23.44*sin(tau*(d-80)/365) | curva 24/pi*acos(clamp(-tan(x*pi/180)*tan(s*pi/180),-1,1)) # azul; grosso | vert -23 # ouro; tracejado; nome Rio de Janeiro | ponto -23;24/pi*acos(clamp(-tan(-23*pi/180)*tan(s*pi/180),-1,1)) # ouro; grosso | horiz 12 # cinza; tracejado | fala {d<31 ? "Janeiro" : d<59 ? "Fevereiro" : d<90 ? "Março" : d<120 ? "Abril" : d<151 ? "Maio" : d<181 ? "Junho" : d<212 ? "Julho" : d<243 ? "Agosto" : d<273 ? "Setembro" : d<304 ? "Outubro" : d<334 ? "Novembro" : "Dezembro"}: na latitude 23° sul o dia tem {24/pi*acos(clamp(-tan(-23*pi/180)*tan(s*pi/180),-1,1))|1} horas.
? No solstício de dezembro, qual a altura do Sol ao meio-dia na latitude −23,4°?
- $\delta=-23,4°$. :: 90-0
* 90°, a pino
! 90-abs(-23.4+23.4) = 90

## Umidade, nuvens e chuva
Ar quente guarda mais vapor. Subindo, esfria até o **ponto de orvalho**, e o vapor vira gotinhas: nuvem.
$ UR=\frac{e}{e_s(T)}
% x 0;40 | y 0;75 | eixos Temperatura (°C);Vapor que cabe (hPa) | mover T;30;2;39;0.5;Temperatura;°C | mover e;22;3;60;0.5;Vapor no ar;hPa | curva 6.112*exp(17.62*x/(243.12+x)) # azul; grosso; nome limite | ponto T;min(e,6.112*exp(17.62*T/(243.12+T))) # ouro; grosso | seg T;min(e,6.112*exp(17.62*T/(243.12+T)));243.12*ln(e/6.112)/(17.62-ln(e/6.112));e # laranja; tracejado; se e<6.112*exp(17.62*T/(243.12+T)) | fala Umidade {min(100,100*e/(6.112*exp(17.62*T/(243.12+T))))|0}%. {e>=6.112*exp(17.62*T/(243.12+T)) ? "Saturado: neblina." : "Esfriando até " + num(243.12*ln(e/6.112)/(17.62-ln(e/6.112)),1) + " °C, forma orvalho."}
? O ar a 25 °C comporta 23 g/m³ e tem 11,5. Qual a umidade relativa?
- Divida. :: \frac{11,5}{23}
* 50%
! 11.5/23 = 0.5

## Terremotos
As placas travam, acumulam energia e soltam de repente. Cada ponto a mais na magnitude é **32 vezes** mais energia.
$ \log E=4,8+1,5M
% x 2;9.6 | y 7;20 | eixos Magnitude;Energia (log J) | mover M;6;2.2;9.5;0.1;Magnitude | curva 4.8+1.5*x # laranja; grosso | ponto M;4.8+1.5*M # ouro; grosso | fala {M<3 ? "Quase ninguém sente." : M<5 ? "Balança lustres." : M<6 ? "Racha paredes fracas." : M<7 ? "Forte: derruba construções ruins." : M<8 ? "Grande: destruição séria." : "Gigante, com risco de tsunami."} Energia de {10^(4.8+1.5*M)/4.184e12|3} mil toneladas de TNT.
? Um terremoto 7 libera quantas vezes mais energia que um 5?
- Diferença 2. :: 10^{1,5\cdot2}
* 1.000 vezes
! 10^(1.5*2) = 1000

## Raios e campo elétrico
Nuvens separam cargas até o ar não aguentar: 3 milhões de volts por metro. O canal chega a 30.000 °C, 5 vezes a superfície do Sol. O trovão atrasa 3 segundos por quilômetro.
$ d\approx\frac{t}{3}\ \text{km}
% x 0;16 | y 0;5.6 | eixos Segundos até o trovão;Distância (km) | mover t;6;0;15.5;0.1;Contagem;s | curva 0.34*x # azul; grosso | ponto t;0.34*t # ouro; grosso; nome {0.34*t|1} km | fala {t<9 ? "Perto demais: abrigue-se num carro fechado ou dentro de casa." : "Mais longe, mas o próximo pode cair perto."}
? O trovão demora 9 s. A que distância caiu o raio?
- Velocidade do som. :: 0,34\cdot9
* 3,1 km
! 0.34*9 = 3.06
`;
