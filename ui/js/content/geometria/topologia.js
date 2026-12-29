export default String.raw`
# Topologia | avancado
> A geometria de borracha: esticar pode, rasgar e colar não. Para ela, caneca e rosquinha são a mesma coisa.

## Homeomorfismo e gênero
Dois objetos são iguais para a topologia se um pode ser deformado no outro sem rasgar. O número de furos, o **gênero**, não muda.
$ \chi=V-A+F=2-2g
%% alcance 7 | cam 0.6;0.5 | mover r;0.7;0.12;1.35;0.02;Espessura do tubo | sup (1.5+r*cos(v))*cos(u);(1.5+r*cos(v))*sin(u);r*sin(v)*(1+0.5*sin(u));0;tau;0;tau;54;26 | fala Gordo, fino ou torto, continua com um furo: gênero 1 e característica 0. Virar esfera exigiria tampar o furo.
? Qual a característica de Euler de uma superfície com 3 furos?
- Use $2-2g$. :: 2-6
* −4
! 2-2*3 = -4

## Faixa de Möbius e garrafa de Klein
Dê meia volta numa tira e cole as pontas: ela passa a ter **um lado só** e uma borda só. A garrafa de Klein vai além: não tem dentro nem fora.
~ Correias industriais já usaram a faixa de Möbius para gastar os dois lados por igual.
$ x=\left(1+\tfrac v2\cos\tfrac u2\right)\cos u,\ \ z=\tfrac v2\operatorname{sen}\tfrac u2
%% alcance 6 | cam 0.7;0.55 | tempo t;0;12.5664;12 | sup (1.6+v*cos(u/2))*cos(u);(1.6+v*cos(u/2))*sin(u);v*sin(u/2);0;tau;-0.55;0.55;70;8 | bola (1.6+0.0*cos(t/2))*cos(t)+0.14*cos(t)*sin(t/2);1.6*sin(t)+0.14*sin(t)*sin(t/2);-0.14*cos(t/2);0.11 # branco | fala A bolinha anda sempre em frente. Depois de {floor(t/tau)|0} volta está {t<tau ? "a caminho do outro lado" : "do lado oposto da tira"}, e só na segunda volta retorna ao começo.
? O que acontece ao cortar uma faixa de Möbius pela linha do meio?
- A borda única vira o contorno do corte. :: 1\ \text{faixa}
* Sai uma faixa só, mais comprida, com duas voltas

## Nós
Um nó matemático é uma corda fechada no espaço. Dois nós são iguais se um vira o outro sem cortar. Provar que são diferentes exige **invariantes**, números que nenhuma deformação muda.
~ Enzimas desatam nós de DNA, e a teoria ajuda a entender como.
$ T(p,q):\ \text{nó que dá } p \text{ voltas de um jeito e } q \text{ do outro}
%% alcance 7.5 | cam 0.5;0.9 | escolha q;3;Nó;1=Sem nó,3=Trevo,5=Cinco cruzamentos,7=Sete cruzamentos | tempo t;0;1;6 | tubo (1.7+0.65*cos(q*u))*cos(2*u);(1.7+0.65*cos(q*u))*sin(2*u);0.65*sin(q*u);0;tau;0.17;220 # azul | fala {q==1 ? "Dá para desfazer: é só uma argola torcida." : q==3 ? "O trevo é o nó mais simples. Tem 3 cruzamentos e não se desfaz." : "Nó de toro com este número de cruzamentos:"} {q>3 ? q : ""}
? Quantos cruzamentos tem, no mínimo, um nó de verdade?
- Com 1 ou 2 sempre se desfaz. :: 3
* 3, o trevo

## Espaços topológicos, homotopia e homologia
A topologia geral define proximidade sem régua, só com **conjuntos abertos**. O grupo fundamental conta os laços que não se fecham num ponto: na esfera todos se fecham, na rosquinha há dois tipos que ficam presos.
$ \pi_1(S^2)=0,\qquad\pi_1(T^2)=\mathbb Z\times\mathbb Z
%% alcance 7 | cam 0.5;0.6 | tempo t;0;1;6 | sup (1.6+0.7*cos(v))*cos(u);(1.6+0.7*cos(v))*sin(u);0.7*sin(v);0;tau;0;tau;48;24 # azul; luz 0.35 | curva (1.6+0.72*cos(u))*cos(0.4+0.5*t);(1.6+0.72*cos(u))*sin(0.4+0.5*t);0.72*sin(u);0;tau # laranja; grosso | curva 2.32*cos(u);2.32*sin(u);0;0;tau # ouro; grosso | curva (1.6+0.72*cos(1.2+0.5*(1-t)*cos(u)))*cos(3.6+0.6*(1-t)*sin(u));(1.6+0.72*cos(1.2+0.5*(1-t)*cos(u)))*sin(3.6+0.6*(1-t)*sin(u));0.72*sin(1.2+0.5*(1-t)*cos(u));0;tau # rosa; grosso | fala O laço rosa encolhe até virar um ponto. O laranja e o amarelo abraçam o furo e nunca somem.
? Um laço desenhado numa esfera sempre pode encolher até um ponto?
- Nada o prende. :: \pi_1(S^2)=0
* Sim
`;
