export default String.raw`
# Química quântica | avancado
> A ligação química vista como onda.

## Orbitais atômicos
O elétron não tem órbita, tem **orbital**: a região onde é provável achá-lo. O $s$ é esfera, o $p$ é haltere, o $d$ é trevo.
$ \psi_{n\ell m}=R_{n\ell}(r)\,Y_\ell^m(\theta,\varphi)
%% alcance 6.4 | cam 0.7;0.35 | escolha o;2;Orbital;1=s,2=p,3=d de trevo,4=d com anel | mover e;1.7;1;2.2;0.05;Tamanho | var k;e | sup k*(o==1 ? 0.75 : o==2 ? abs(sin(v)) : o==3 ? abs(cos(v)^2*sin(2*u)) : 0.5*abs(3*sin(v)^2-1))*cos(v)*cos(u);k*(o==1 ? 0.75 : o==2 ? abs(sin(v)) : o==3 ? abs(cos(v)^2*sin(2*u)) : 0.5*abs(3*sin(v)^2-1))*cos(v)*sin(u);k*(o==1 ? 0.75 : o==2 ? abs(sin(v)) : o==3 ? abs(cos(v)^2*sin(2*u)) : 0.5*abs(3*sin(v)^2-1))*sin(v);0;tau;-pi/2;pi/2;72;48 # laranja | eixos 2.2 | fala {o==1 ? "Orbital s: uma esfera, 2 elétrons." : o==2 ? "Orbital p: dois lobos. São 3, um em cada eixo." : o==3 ? "Orbital d: quatro lobos. São 5 ao todo." : "O quinto orbital d: dois lobos e um anel."}
? Quantos orbitais e elétrons cabem na camada $n=3$?
- $n^2$ orbitais. :: 1+3+5=9
* 9 orbitais, 18 elétrons
! 2*3^2 = 18

## Função de onda radial
A chance de achar o elétron do hidrogênio é máxima a 0,529 Å do núcleo, o **raio de Bohr**. Quanto maior $n$, mais longe e com mais anéis.
$ P(r)=r^2|R(r)|^2
% x 0;22 | y 0;0.6 | eixos Distância (raios de Bohr);Probabilidade | escolha n;1;Orbital;1=1s,2=2s,3=3s,4=2p | mover r;1;0;21;0.1;Distância | curva n==1 ? 4*x^2*exp(-2*x) : n==2 ? x^2/8*(2-x)^2*exp(-x) : n==3 ? 4*x^2/27*(1-2*x/3+2*x^2/27)^2*exp(-2*x/3) : x^4*exp(-x)/24 # azul; grosso | area n==1 ? 4*x^2*exp(-2*x) : n==2 ? x^2/8*(2-x)^2*exp(-x) : n==3 ? 4*x^2/27*(1-2*x/3+2*x^2/27)^2*exp(-2*x/3) : x^4*exp(-x)/24;0;r # ouro | fala Chance de estar a menos de {r|1} raios de Bohr: {100*integral(x,0,r,n==1 ? 4*x^2*exp(-2*x) : n==2 ? x^2/8*(2-x)^2*exp(-x) : n==3 ? 4*x^2/27*(1-2*x/3+2*x^2/27)^2*exp(-2*x/3) : x^4*exp(-x)/24)|1}%.
? A que distância $4r^2e^{-2r}$ é máxima?
- Derive e iguale a zero. :: 8r-8r^2=0
* 1 raio de Bohr
! der(r,1,4*r^2*exp(-2*r))+1 = 1

## Orbitais moleculares
Somando ondas, os elétrons ficam entre os núcleos: **ligante**. Subtraindo, fogem: **antiligante**. A conta diz se a molécula existe.
$ \text{ordem}=\frac{\text{ligantes}-\text{antiligantes}}{2}
% x -5;5 | y -1.3;1.7 | eixos nao | mover d;2;0.6;6;0.05;Distância entre os núcleos | escolha s;1;Combinação;1=Soma,-1=Diferença | curva exp(-abs(x+d/2)) # escuro | curva s*exp(-abs(x-d/2)) # escuro | curva (exp(-abs(x+d/2))+s*exp(-abs(x-d/2)))/sqrt(2+2*s*exp(-d)*(1+d))*1.2 # azul; grosso | area (exp(-abs(x+d/2))+s*exp(-abs(x-d/2)))/sqrt(2+2*s*exp(-d)*(1+d))*1.2;-5;5 # azul | ponto -d/2;0 # laranja; grosso | ponto d/2;0 # laranja; grosso | fala {s==1 ? "Entre os núcleos sobra onda: os elétrons colam os dois." : "No meio a onda é zero: os núcleos se repelem."}
? Qual a ordem de ligação do O₂ (10 ligantes, 6 antiligantes)?
- Aplique. :: \frac{10-6}{2}
* 2
! (10-6)/2 = 2

## Teoria de Hückel e modelagem
Para moléculas com elétrons π, uma matriz simples dá as energias. Computadores resolvem versões maiores para desenhar remédios e baterias.
$ E_k=\alpha+2\beta\cos\frac{2\pi k}{n}
% x -4;5 | y -3;3 | eq | eixos nao | mover e;6;0;10;1;Elétrons π | mover n;6;3;10;1;Átomos no anel | circ -1;0;2 # escuro | cada k;0;9 > ponto -1+2*sin(tau*k/n);-2*cos(tau*k/n) # azul; grosso; se k<n | cada k;0;9 > seg 2.2;-2*cos(tau*k/n);4;-2*cos(tau*k/n) # cor -2*cos(tau*k/n)<-0.01 ? "verde" : -2*cos(tau*k/n)<0.01 ? "claro" : "rosa"; grosso; se k<n | horiz 0 # cinza; tracejado | cada p;0;5 > cada i;1;4 > ponto p==0||2*p==n ? 2.6+0.5*i : i==1 ? 2.4 : i==2 ? 3.5 : i==3 ? 2.75 : 3.85;-2*cos(tau*p/n) # branco; se 2*p<=n&&i<=(p==0 ? clamp(e,0,2) : 2*p==n ? clamp(e-4*p+2,0,2) : clamp(e-4*p+2,0,4)) | fala {e>2*n ? "Não cabem tantos elétrons neste anel." : e==0 ? "Sem elétrons, sem ligação." : (e-2)%4==0 ? "4n + 2 elétrons: aromático, muito estável." : e%4==0 ? "4n elétrons: antiaromático, instável." : "Número ímpar: um radical."} Os pontos sobre as linhas são os elétrons, do nível mais baixo para o mais alto.
? O ânion ciclopentadienila tem 6 elétrons π. É aromático?
- $4n+2=6$ para $n=1$. :: \text{plano e cíclico}
* Sim
! 4*1+2 = 6
`;
