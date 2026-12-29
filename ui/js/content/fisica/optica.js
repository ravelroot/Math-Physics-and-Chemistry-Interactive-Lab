export default String.raw`
# Óptica geométrica | intermediario
> A luz em linha reta, até encontrar algo no caminho.

## Reflexão e espelho plano
O ângulo de saída é igual ao de chegada, medidos a partir da perpendicular. No espelho plano a imagem aparece atrás, à mesma distância e do mesmo tamanho.
$ \theta_i=\theta_r
% x -5;5 | y -1.6;3.6 | eq | eixos nao | mover t;40;5;80;1;Ângulo de chegada;° | tempo k;0;1;3 | seg -4;0;4;0 # azul; grosso | seg 0;0;0;3 # cinza; tracejado | seg -3*sind(t);3*cosd(t);-3*sind(t)*(1-min(1,2*k));3*cosd(t)*(1-min(1,2*k)) # laranja; grosso | seg 0;0;3*sind(t)*clamp(2*k-1,0,1);3*cosd(t)*clamp(2*k-1,0,1) # ouro; grosso; se k>0.5 | arco 0;0;0.8;pi/2;pi/2+t*pi/180 # laranja; nome {t|0}° | arco 0;0;0.8;pi/2-t*pi/180;pi/2 # ouro; nome {t|0}° | seg 0;0;-1.4*sind(t);-1.4*cosd(t) # cinza; tracejado | fala Chega a {t|0}° e sai a {t|0}°. Quem olha o raio refletido vê a imagem no prolongamento tracejado.
? Que altura mínima deve ter um espelho para uma pessoa de 1,80 m se ver inteira?
- Os raios do pé e da cabeça chegam na metade do caminho. :: \frac{1,80}{2}
* 0,90 m
! 1.8/2 = 0.9

## Refração e lei de Snell
Ao mudar de meio, a luz muda de velocidade e entorta. Indo para um meio mais lento, aproxima-se da perpendicular. No sentido contrário, passa de um ângulo limite e **não sai mais**: é a reflexão total, que guia a luz na fibra óptica.
$ n_1\operatorname{sen}\theta_1=n_2\operatorname{sen}\theta_2
$ \operatorname{sen}\theta_L=\frac{n_2}{n_1}
% x -5;5 | y -2.6;2.6 | eq | eixos nao | mover t;45;0;88;1;Ângulo de chegada;° | mover a;1;1;2.4;0.01;Índice do meio de cima | mover b;1.33;1;2.4;0.01;Índice do meio de baixo | var s;a*sind(t)/b | ret 0;-1.5;14;3 # azul; cheio; luz 0.25 | ret 0;1.5;14;3 # azul; cheio; luz 0.25*(a-1) | seg 0;-2.6;0;2.6 # cinza; tracejado | seta -3*sind(t);3*cosd(t);0;0 # laranja; grosso | seta 0;0;3*s;-3*sqrt(max(0,1-s^2)) # ouro; grosso; se s<1; nome {asind(min(1,s))|1}° | seta 0;0;3*sind(t);3*cosd(t) # rosa; luz s>=1 ? 1 : 0.25 | fala {s>=1 ? "Reflexão total: nada atravessa." : "A luz passa e entorta."} {a>b ? "Ângulo limite:" : "Velocidade no meio de baixo, em milhões de km/s:"} {a>b ? asind(b/a) : 0.3/b|3}
? A luz vai do ar para a água ($n=1,33$) a 60°. Qual o ângulo na água?
- Snell. :: \operatorname{sen}\theta=\frac{0,866}{1,33}=0,651
* 40,6°
! asind(sind(60)/1.33) = 40.6

## Lentes e espelhos esféricos
A lente convergente junta os raios. A divergente espalha. Dois raios bastam para achar a imagem: um paralelo ao eixo e um pelo centro.
$ \frac1f=\frac1p+\frac1{p'},\qquad A=-\frac{p'}{p}
%= lente | convergente
? Um objeto está a 30 cm de uma lente de foco 10 cm. Onde fica a imagem?
- Equação dos pontos conjugados. :: \frac1{p'}=\frac1{10}-\frac1{30}
* A 15 cm, invertida e com metade do tamanho
! 1/(1/10-1/30) = 15

## Olho, lupa e instrumentos
O olho muda a forma do cristalino para focar. Se a imagem cai antes da retina é miopia, corrigida com lente divergente. Se cairia depois, é hipermetropia, corrigida com convergente. O grau da lente é o inverso do foco em metros.
$ V=\frac{1}{f(\text{m})}\ \text{dioptrias}
% x -6;4 | y -2;2 | eq | eixos nao | mover d;-2;-5;4;0.25;Erro do olho;graus | mover l;0;-5;4;0.25;Lente dos óculos;graus | circ 1.6;0;1.5 # claro | elipse 0.2;0;0.18;0.7 # azul; cheio | elipse -1.6;0;0.08+0.03*abs(l);0.9 # ouro; cheio; se abs(l)>0.1 | var f;2.9+(d-l)*0.3 | cada k;-1;1 > seg -6;0.5*k;-1.6;0.5*k # laranja | cada k;-1;1 > seg -1.6;0.5*k;0.2;0.5*k*(1-0.03*l) # laranja | cada k;-1;1 > seg 0.2;0.5*k*(1-0.03*l);0.2+f*1.0;0 # laranja | cada k;-1;1 > seg 0.2+f;0;3.1;-0.5*k*(3.1-0.2-f)/f # laranja; se f<2.9 | ponto 3.1;0 # rosa; nome retina | fala {abs(d-l)<0.13 ? "Foco na retina: visão nítida." : d<l ? "A imagem se forma antes da retina: embaça ao longe." : "A imagem se formaria depois da retina: embaça de perto."}
? Uma pessoa míope só vê bem até 50 cm. Que lente corrige?
- A lente deve trazer o infinito para 50 cm. :: V=-\frac{1}{0,5}
* −2 graus
! -1/0.5 = -2
`;
