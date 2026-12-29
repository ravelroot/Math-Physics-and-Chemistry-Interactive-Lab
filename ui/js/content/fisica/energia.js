export default String.raw`
# Trabalho, energia e potência | basico
> Uma moeda que troca de forma e nunca some.

## Trabalho de uma força
Trabalho é força vezes deslocamento **na mesma direção**. Carregar uma mala na horizontal cansa, mas o peso não realiza trabalho.
$ W=F\,d\cos\theta
% x -1;11 | y -0.8;4 | eq | eixos nao | mover t;30;0;120;1;Ângulo da força;° | tempo k;0;1;4 | var x;2+4.5*k | seg -1;0;11;0 # claro; grosso | ret x;0.5;1.4;1 # azul; cheio | seta x+0.5;0.6;x+0.5+2.2*cosd(t);0.6+2.2*sind(t) # laranja; grosso; nome F | seta x+0.5;0.6;x+0.5+2.2*cosd(t);0.6 # ouro; grosso | seta 2;-0.35;x;-0.35 # verde | fala Só a parte amarela trabalha. Com 100 N em 5 m a {t|0}°: {500*cosd(t)|1} J. {abs(t-90)<1 ? "Perpendicular: trabalho zero." : t>90 ? "Contra o movimento: trabalho negativo." : ""}
? Uma força de 50 N a 60° arrasta uma caixa por 8 m. Qual o trabalho?
- Aplique. :: 50\cdot8\cdot0,5
* 200 J
! 50*8*cosd(60) = 200

## Energia cinética e potencial
Cinética é a energia do movimento: dobrar a velocidade **quadruplica** a energia, e a distância de frenagem. Potencial é a energia guardada pela posição ou por uma mola.
$ E_c=\frac{mv^2}{2},\qquad E_p=mgh,\qquad E_{el}=\frac{kx^2}{2}
% x 0;130 | y 0;900 | eixos Velocidade (km/h);Energia (kJ) | mover v;60;0;125;1;Velocidade;km/h | curva 0.5*(x/3.6)^2;0;130 # azul | ponto v;0.5*(v/3.6)^2 # ouro; grosso; nome {0.5*(v/3.6)^2|0} kJ | horiz 0.5*(v/3.6)^2 # cinza; tracejado | fala Um carro de 1.000 kg a {v|0} km/h tem {0.5*(v/3.6)^2|0} kJ, o mesmo que cair de {(v/3.6)^2/19.6|1} m de altura.
? De que altura é preciso cair para chegar ao chão a 36 km/h? ($g=10$)
- 36 km/h são 10 m/s. Iguale as energias. :: gh=\frac{v^2}{2}
* 5 m
! 10^2/(2*10) = 5

## Conservação da energia mecânica
Sem atrito, a soma da cinética com a potencial não muda. Numa montanha-russa, altura vira velocidade e velocidade vira altura.
$ E_c+E_p=\text{constante}
% x 0;12 | y -0.5;6 | eixos nao | tempo k;0;1;6 | var x;0.6+10.6*(0.5-0.5*cos(tau*k)) | curva 2.4+2*cos(x*0.95)+0.6*cos(x*1.9)*0.8;0.3;11.6 # azul; grosso | var h;2.4+2*cos(x*0.95)+0.48*cos(x*1.9) | var H;4.95 | ponto x;h+0.16 # ouro; grosso | ret 11.4;0.2+(h-0.2)*0.4;0.35;0.8*(h-0.2)+0.01 # laranja; cheio | ret 11.4;0.2+0.8*(h-0.2)+(H-h)*0.4;0.35;0.8*(H-h)+0.01 # verde; cheio | horiz H # cinza; tracejado | fala Laranja é potencial, verde é cinética. A soma nunca muda. Velocidade {sqrt(2*9.8*max(0,H-h))|1} m/s, com a altura em metros.
? Um carrinho parte do repouso a 20 m de altura. Qual a velocidade ao passar por 5 m? ($g=10$)
- A diferença vira cinética. :: v=\sqrt{2\cdot10\cdot15}
* 17,3 m/s
! sqrt(2*10*15) = 17.32

## Potência e rendimento
Potência é a rapidez com que se faz trabalho. Subir a mesma escada correndo gasta a mesma energia, mas exige mais potência. O rendimento diz quanto da energia vira o que se quer.
$ P=\frac{W}{\Delta t}=Fv,\qquad\eta=\frac{E_{\text{útil}}}{E_{\text{total}}}
% x 0;22 | y 0;2600 | eixos Tempo para subir (s);Potência (W) | mover t;8;2;21;0.5;Tempo;s | curva 70*9.8*6/x;1.5;22 # azul | ponto t;70*9.8*6/t # ouro; grosso; nome {70*9.8*6/t|0} W | horiz 735.5 # cinza; tracejado; nome 1 cavalo-vapor | fala Uma pessoa de 70 kg sobe 6 m em {t|1} s: {70*9.8*6/t|0} W, ou {70*9.8*6/t/735.5|2} cv.
? Um elevador ergue 600 kg a 2 m/s com rendimento de 80%. Qual a potência do motor? ($g=10$)
- Potência útil. :: 6000\cdot2=12.000\ \text W
- Divida pelo rendimento. :: \frac{12.000}{0,8}
* 15 kW
! 6000*2/0.8 = 15000
`;
