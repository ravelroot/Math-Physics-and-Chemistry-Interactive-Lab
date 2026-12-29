export default String.raw`
# Impulso e quantidade de movimento | basico
> O que se conserva em toda batida, explosão e recuo.

## Impulso e variação do momento
Momento é massa vezes velocidade. Para mudá-lo é preciso força durante um tempo. Mais tempo, menos força: é por isso que existem airbag, capacete e joelhos dobrados.
$ \vec p=m\vec v,\qquad\vec F\,\Delta t=\Delta\vec p
% x 0;0.32 | y 0;34000 | eixos Tempo da batida (s);Força (N) | mover t;0.05;0.04;0.3;0.005;Duração da batida;s | curva 1050/x*1.0;0.03;0.32 # azul | ret t/2;525/t;t;1050/t # laranja; cheio; luz 0.3 | ponto t;1050/t # ouro; grosso; nome {1050/t|0} N | fala Parar uma pessoa de 70 kg a 54 km/h em {t|3} s exige {1050/t|0} N, o peso de {1050/t/9.8|0} kg. A área é sempre 1.050 N·s.
? Uma bola de 0,4 kg chega a 20 m/s e volta a 15 m/s. O contato dura 0,01 s. Qual a força média?
- Variação do momento. :: 0,4\cdot(20+15)=14
- Divida pelo tempo. :: \frac{14}{0,01}
* 1.400 N
! 0.4*35/0.01 = 1400

## Conservação do momento
Se nenhuma força de fora age, o momento total não muda. Vale para bilhar, para canhões que recuam e para foguetes no vácuo.
$ m_1\vec v_1+m_2\vec v_2=m_1\vec v_1'+m_2\vec v_2'
% x -6;6 | y -1.2;2.4 | eq | eixos nao | mover m1;2;0.5;5;0.1;Massa da azul;kg | mover m2;1;0.5;5;0.1;Massa da laranja;kg | mover e;1;0;1;0.05;Elasticidade | tempo t;-1.6;2.4;5 | var u;2.4 | var v1;u*(m1-e*m2)/(m1+m2) | var v2;u*m1*(1+e)/(m1+m2) | var r1;0.3*cbrt(m1) | var r2;0.3*cbrt(m2) | seg -6;-0.55;6;-0.55 # claro; grosso | var x1;t<0 ? -r1*1+u*t : v1*t-r1 | var x2;t<0 ? r2 : r2+v2*t | ponto x1;0 # azul; grosso | circ x1;-0.55+0.55;r1 # azul; cheio; luz 0.6 | circ x2;0;r2 # laranja; cheio; luz 0.6 | seta x1;1.1;x1+0.5*(t<0 ? u : v1);1.1 # azul; grosso | seta x2;1.1;x2+0.5*(t<0 ? 0 : v2);1.1 # laranja; grosso | fala Antes: {m1*u|2}. Depois: {m1*v1|2} + {m2*v2|2} = {m1*v1+m2*v2|2} kg·m/s. {e<0.03 ? "Batida inelástica: saem grudadas." : e>0.97 ? "Batida elástica: a energia também se conserva." : "Energia perdida em calor e som, em joules:"} {e<0.03 || e>0.97 ? "" : 0.5*m1*u^2-0.5*m1*v1^2-0.5*m2*v2^2}
? Um vagão de 20 t a 3 m/s engata num parado de 10 t. Qual a velocidade depois?
- Conserve o momento. :: 20\cdot3=30v
* 2 m/s
! 20*3/30 = 2

## Centro de massa
É o ponto onde o corpo se equilibra e que se move como se toda a massa estivesse ali. Numa explosão, os pedaços voam, mas o centro de massa segue a mesma parábola.
$ x_{CM}=\frac{m_1x_1+m_2x_2+\cdots}{m_1+m_2+\cdots}
% x -1;13 | y -0.6;5.4 | eq | eixos nao | tempo t;0;3;5 | var x;1+3.4*t | var y;0.2+5*t-1.7*t^2 | param 1+3.4*u;0.2+5*u-1.7*u^2;0;2.94 # cinza; tracejado | var k;max(0,t-1.47) | ponto x;y # ouro; grosso; nome CM | circ x-1.3*k;y+0.5*k;0.28 # azul; cheio | circ x+2.6*k;y-1*k;0.18 # laranja; cheio | fala {t<1.47 ? "O projétil sobe inteiro." : "Explodiu. Um pedaço de massa 2 vai para trás e um de massa 1 vai para a frente, com o dobro da velocidade. O centro de massa não percebe."}
? Massas de 3 kg em $x=0$ e 1 kg em $x=8$ m. Onde fica o centro de massa?
- Média ponderada. :: \frac{0+8}{4}
* 2 m
! 8/4 = 2
`;
