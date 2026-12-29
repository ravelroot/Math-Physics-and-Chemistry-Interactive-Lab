export default String.raw`
# Física de partículas | avancado
> Os tijolos do universo e as quatro forças que os colam.

## O Modelo Padrão
São 12 partículas de matéria, seis **quarks** e seis **léptons**, em três famílias. As forças são trocas de outras partículas, os bósons. O de Higgs dá massa a boa parte delas.
$ \text{matéria}:\ u,d,e,\nu\quad\text{forças}:\ \gamma,g,W,Z\quad H
% x -0.8;10 | y -0.6;5 | eixos nao | mover s;1;0;16;1;Partícula | cada i;0;2 > cada j;0;3 > ret 0.6+i*1.7;4-j*1.15;1.5;1 # azul; cheio; luz j<2 ? 0.55 : 0.25 | cada j;0;3 > ret 0.6+3*1.7;4-j*1.15;1.5;1 # laranja; cheio; luz 0.5 | ret 0.6+4*1.7;4;1.5;1 # ouro; cheio; luz 0.6; nome Higgs | texto 0.6;3.9;up # branco | texto 2.3;3.9;charm # branco | texto 4;3.9;top # branco | texto 0.6;2.75;down # branco | texto 2.3;2.75;strange # branco | texto 4;2.75;bottom # branco | texto 0.6;1.6;elétron # branco | texto 2.3;1.6;múon # branco | texto 4;1.6;tau # branco | texto 0.6;0.45;ν e # branco | texto 2.3;0.45;ν μ # branco | texto 4;0.45;ν τ # branco | texto 5.7;3.9;fóton # branco | texto 5.7;2.75;glúon # branco | texto 5.7;1.6;Z # branco | texto 5.7;0.45;W # branco | ret 0.6+floor(s/4)*1.7;4-(s%4)*1.15;1.6;1.1 # rosa; grosso | texto 8.6;2.2;{s==16 ? "dá massa às outras" : s>=12 ? "transmite uma força" : s%4<2 ? "quark: forma prótons" : "lépton: anda solto"} # rosa | fala Toda a matéria do dia a dia usa só a primeira coluna: up, down, elétron e seu neutrino.
? De que quarks é feito o próton (carga +1)?
- up tem $+\frac23$ e down $-\frac13$. :: \frac23+\frac23-\frac13
* Dois up e um down
! 2/3+2/3-1/3 = 1

## As quatro interações
**Forte**: cola os quarks e o núcleo. **Eletromagnética**: luz, química, contato. **Fraca**: muda um quark em outro. **Gravidade**: a mais fraca de todas, mas a única que soma sempre.
$ \frac{F_{\text{elétrica}}}{F_{\text{grav}}}\approx10^{36}\ \text{(entre dois prótons)}
% x -40;4 | y -0.5;4.6 | eixos nao | mover n;1;1;4;1;Interação | seg -39;0;1;0 # claro | cada k;0;4 > texto -40+10*k;-0.35;{-40+10*k|0} # claro | ret -19.5;3.6;39;0.7 # laranja; cheio; se n>=1; nome forte | ret -20.5;2.7;37;0.7 # azul; cheio; se n>=2; nome eletromagnética | ret -22.5;1.8;33;0.7 # ouro; cheio; se n>=3; nome fraca | ret -38.6;0.9;0.8;0.7 # rosa; cheio; se n>=4 | texto -35;0.85;gravidade # rosa; se n>=4 | fala Intensidade em potências de 10, comparada com a força forte. {n==4 ? "A gravidade perde por 38 ordens de grandeza." : ""}
? Qual interação segura o núcleo, apesar da repulsão entre os prótons?
- Tem alcance curto, perto de $10^{-15}$ m. :: \text{forte}
* A interação forte

## Antimatéria e conservação
Cada partícula tem uma gêmea de carga oposta. Quando se encontram, somem e viram luz. Exames de PET usam isso para ver tumores. Em qualquer reação, conservam-se energia, carga, número de bárions e de léptons.
$ e^-+e^+\to\gamma+\gamma,\qquad E=2m_ec^2=1,022\ \text{MeV}
% x -6;6 | y -2.4;2.4 | eq | eixos nao | tempo t;0;1;3 | ponto -4.5*(1-min(1,2*t));0 # azul; grosso; nome e⁻; se t<0.5 | ponto 4.5*(1-min(1,2*t));0 # rosa; grosso; nome e⁺; se t<0.5 | circ 0;0;1.4*max(0,1-abs(2*t-1)*6) # ouro; cheio | param u*0.6*(2*t-1)*4+0.0;u*0.8*(2*t-1)*2+0.2*sin(u*30)*(t>0.5 ? 1 : 0);0.4;1 # ouro; grosso; se t>0.5 | param -u*0.6*(2*t-1)*4;-u*0.8*(2*t-1)*2+0.2*sin(u*30);0.4;1 # ouro; grosso; se t>0.5 | fala {t<0.5 ? "Elétron e pósitron se atraem." : "Aniquilação: dois fótons de 511 keV saem em sentidos opostos."}
? A reação $n\to p+e^-+\bar\nu_e$ conserva a carga?
- Some dos dois lados. :: 0=1-1+0
* Sim
! 1-1 = 0

## Aceleradores e detectores
Quanto maior a energia, menor o detalhe visível e mais pesadas as partículas que podem nascer. No LHC, prótons a 99,999999% da luz batem 1 bilhão de vezes por segundo, e o rastro curvo no campo magnético revela a carga e o momento.
$ p=0,3\,B\,r\ \ (\text{GeV/c, T, m})
% x -4;4 | y -2.2;2.2 | eq | eixos nao | mover p;2;0.4;6;0.1;Momento;GeV/c | tempo t;0;1;2.4 | circ 0;0;2 # cinza | circ 0;0;1.3 # escuro | circ 0;0;0.6 # escuro | cada k;0;6 > param (p+k*0.4)*0.6*(sin(k*0.9)-sin(k*0.9-(k%2*2-1)*u/((p+k*0.4)*0.6)));(k%2*2-1)*0+(p+k*0.4)*0.6*(cos(k*0.9-(k%2*2-1)*u/((p+k*0.4)*0.6))-cos(k*0.9));0;1.9*t+0.01 # azul | ponto 0;0 # ouro; grosso | fala Trilhas mais curvas são de partículas lentas. O lado da curva dá o sinal da carga.
? Num campo de 4 T, uma trilha tem 5 m de raio. Qual o momento?
- Aplique. :: 0,3\cdot4\cdot5
* 6 GeV/c
! 0.3*4*5 = 6
`;
