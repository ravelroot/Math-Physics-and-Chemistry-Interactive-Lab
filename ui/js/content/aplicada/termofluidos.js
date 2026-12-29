export default String.raw`
# Trocadores, bombas e tubulações | avancado
> O sangue e os pulmões da indústria.

## Trocadores de calor
Dois fluidos passam lado a lado sem se misturar. Em **contracorrente** troca-se mais. É o radiador, a serpentina e a caldeira.
$ Q=UA\,\Delta T_{ml},\qquad\Delta T_{ml}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}
% x 0;1 | y 0;105 | eixos Comprimento do tubo;Temperatura (°C) | mover N;1.5;0.1;5;0.1;Tamanho do trocador | escolha c;1;Sentido;1=Contracorrente,0=Mesmo sentido | var e;c==1 ? N/(1+N) : (1-exp(-2*N))/2 | curva c==1 ? 90-70*N*x/(1+N) : 90-35*(1-exp(-2*N*x)) # laranja; grosso; nome quente | curva c==1 ? 20+70*N*(1-x)/(1+N) : 20+35*(1-exp(-2*N*x)) # azul; grosso; nome frio | fala Aproveita {100*e|0}% do máximo. {c==1 ? "O frio pode sair mais quente que a saída do quente." : "No mesmo sentido, nunca passa de 50%."}
? $\Delta T_1=40$ e $\Delta T_2=20$ °C. Qual a média logarítmica?
- Aplique. :: \frac{20}{\ln2}
* 28,9 °C
! 20/ln(2) = 28.85

## Perda de carga
O atrito no cano rouba pressão. Cai com a **quinta potência** do diâmetro: um cano um pouco maior economiza muita energia.
$ h_f=f\,\frac LD\,\frac{v^2}{2g}
% x 15;110 | y 0;42 | eixos Diâmetro (mm);Perda em 100 m (m) | mover Q;5;1;20;0.5;Vazão;m³/h | mover d;50;20;108;1;Diâmetro;mm | curva min(60,0.02*100/(x/1000)*(Q/3600/(pi*(x/1000)^2/4))^2/19.62) # azul; grosso | ponto d;min(42,0.02*100/(d/1000)*(Q/3600/(pi*(d/1000)^2/4))^2/19.62) # ouro; grosso; nome {0.02*100/(d/1000)*(Q/3600/(pi*(d/1000)^2/4))^2/19.62|2} m | fala Velocidade de {Q/3600/(pi*(d/1000)^2/4)|2} m/s. {Q/3600/(pi*(d/1000)^2/4)>3 ? "Alta demais: barulho e desgaste." : "Dentro do usual, até 3 m/s."}
? Trocar um cano de 50 por 60 mm reduz a perda para quanto?
- Quinta potência. :: \left(\frac{50}{60}\right)^5
* 40%
! (50/60)^5 = 0.4019

## Isolamento e aletas
Isolar guarda calor. **Aletas** fazem o contrário: aumentam a área para soltar mais, como no motor da moto e no processador.
$ \frac{T-T_\infty}{T_b-T_\infty}=\frac{\cosh m(L-x)}{\cosh mL}
% x 0;60 | y 0;105 | eixos Distância da base (mm);Temperatura (°C) | mover k;200;15;400;5;Condução do metal;W/(m K) | mover L;50;10;60;1;Comprimento;mm | var m;sqrt(4*50/(k*0.003)) | curva x<=L ? 25+70*cosh(m*(L-x)/1000)/cosh(m*L/1000) : 0/0 # laranja; grosso | fala {k<40 ? "Inox: a ponta fica quase fria e não ajuda." : k<250 ? "Alumínio: bom e barato." : "Cobre: a aleta inteira trabalha."} Eficiência de {100*tanh(m*L/1000)/(m*L/1000)|0}%.
? Uma aleta tem $mL=1$. Qual a eficiência?
- Aplique. :: \frac{\tanh1}{1}
* 76%
! tanh(1) = 0.7616
`;
