export default String.raw`
# Geometrias não euclidianas | avancado
> E se por um ponto fora da reta passasse nenhuma paralela? Ou infinitas? As duas geometrias existem.

## Geometria esférica
Na esfera, as retas são os círculos máximos, como o Equador. Duas sempre se cruzam: não há paralelas. A soma dos ângulos de um triângulo **passa** de 180°.
~ Aviões seguem círculos máximos. Por isso a rota de São Paulo a Tóquio parece torta no mapa plano.
$ \alpha+\beta+\gamma=\pi+\frac{A}{R^2}
%% alcance 5.4 | cam 0.7;0.45 | mover t;90;20;175;1;Ângulo no polo;° | sup 1.5*cos(u)*cos(v);1.5*sin(u)*cos(v);1.5*sin(v);0;tau;-pi/2;pi/2;36;20 # azul; luz 0.55 | sup 1.58*cos(u)*cos(v);1.58*sin(u)*cos(v);1.58*sin(v);0;t*pi/180;0;pi/2;18;14 # ouro; luz 0.8 | curva 1.6*cos(u);1.6*sin(u);0;0;t*pi/180 # laranja; grosso | curva 1.6*cos(u);0;1.6*sin(u);0;pi/2 # laranja; grosso | curva 1.6*cos(u)*cosd(t);1.6*cos(u)*sind(t);1.6*sin(u);0;pi/2 # laranja; grosso | fala Dois ângulos retos no Equador e {t|0}° no polo: soma {180+t|0}°. O excesso de {t|0}° é proporcional à área.
? Num globo de raio 1, um triângulo tem três ângulos retos. Qual a área?
- Excesso. :: \frac{3\pi}{2}-\pi=\frac\pi2
* $\frac\pi2$, um oitavo da esfera
! 4*pi/8 = pi/2

## Geometria hiperbólica
Por um ponto fora de uma reta passam infinitas paralelas. A soma dos ângulos fica **abaixo** de 180°. No disco de Poincaré, as retas são arcos perpendiculares à borda, e a borda está infinitamente longe.
$ \alpha+\beta+\gamma=\pi-\frac{A}{R^2}
%= poincare
? Um triângulo hiperbólico ($R=1$) tem ângulos de 60°, 45° e 30°. Qual a área?
- Falta para 180°. :: 180-135=45°
- Em radianos. :: \frac\pi4
* $\frac\pi4\approx0,785$
! 45*pi/180 = pi/4

## Curvatura e o quinto postulado
Euclides supôs que existe uma única paralela. Isso equivale a dizer que o espaço é plano. Curvatura positiva fecha, negativa abre, zero é a escola.
$ K>0:\ \text{esfera}\quad K=0:\ \text{plano}\quad K<0:\ \text{sela}
%% alcance 6.5 | cam 0.7;0.5 | mover k;0.8;-0.8;0.8;0.05;Curvatura K | graf k>=0 ? 0.6-k*0.42*(x^2+y^2) : k*0.42*(x^2-y^2);-1.7;1.7;-1.7;1.7;26 | curva 1.1*cos(u);1.1*sin(u);k>=0 ? 0.62-k*0.42*1.21 : k*0.42*1.21*cos(2*u)+0.02;0;tau # branco; grosso | fala {k>0.03 ? "Positiva: o contorno do círculo é menor que 2πr." : k<-0.03 ? "Negativa: o contorno do círculo é maior que 2πr." : "Zero: vale a geometria de Euclides."}
? O universo observável tem curvatura medida perto de zero. Que geometria isso indica em grande escala?
- $K\approx0$. :: \alpha+\beta+\gamma\approx180°
* Euclidiana, plana
`;
