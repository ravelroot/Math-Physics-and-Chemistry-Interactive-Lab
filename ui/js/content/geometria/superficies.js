export default String.raw`
# Superfícies especiais | avancado
> Películas de sabão, telhados tortos e chips de batata.

## Superfícies regradas
Feitas só de retas, apesar de curvas. Torres de usina e telhados de concreto são assim: dá para montar com vigas retas.
$ S(u,v)=\vec c(u)+v\,\vec d(u)
%% alcance 7.6 | cam 0.6;0.25 | mover t;100;0;170;1;Torção;° | cada k;0;35 > seg 1.4*cos(k*tau/36);1.4*sin(k*tau/36);-1.7;1.4*cos(k*tau/36+t*pi/180);1.4*sin(k*tau/36+t*pi/180);1.7 # azul; grosso | curva 1.4*cos(u);1.4*sin(u);-1.7;0;tau # ouro; grosso | curva 1.4*cos(u);1.4*sin(u);1.7;0;tau # ouro; grosso | fala {t<2 ? "Cilindro: retas em pé." : t>168 ? "Quase um cone duplo." : "Hiperboloide: todas as linhas são retas."}
? Na torção de 180°, por onde passam todas as retas?
- Pontos opostos ligados. :: (0;0;0)
* Pelo centro

## Superfícies mínimas
A película de sabão usa a menor área possível. Entre dois anéis nasce o **catenoide**. Puxe demais e ela arrebenta.
$ H=\frac{k_1+k_2}{2}=0
%% alcance 6.8 | cam 0.6;0.25 | mover h;0.7;0.1;0.92;0.01;Meia distância entre os anéis | var b;root(c,0.8395,1.41,c*cosh(h/c)-1.4) | sup b*cosh(v/b)*cos(u);b*cosh(v/b)*sin(u);v;0;tau;-h;h;48;20 # laranja; luz 0.8 | curva 1.4*cos(u);1.4*sin(u);h;0;tau # ouro; grosso | curva 1.4*cos(u);1.4*sin(u);-h;0;tau # ouro; grosso | fala Cintura de {b|2} contra anéis de 1,40. Afastando mais que 0,93, a película se rompe em dois discos.
? Num ponto de uma superfície mínima, $k_1=2$. Quanto vale $k_2$?
- A soma é zero. :: k_1+k_2=0
* −2
! 2-2+1 = 1

## Helicoide e deformações
A rampa de estacionamento é um **helicoide**. Ela pode ser entortada até virar um catenoide sem esticar nada.
$ S=\cos\theta\,S_{\text{hel}}+\operatorname{sen}\theta\,S_{\text{cat}}
%% alcance 8 | cam 0.7;0.4 | mover q;0;0;90;1;De helicoide a catenoide;° | sup cosd(q)*sinh(v)*sin(u)+sind(q)*cosh(v)*cos(u);-cosd(q)*sinh(v)*cos(u)+sind(q)*cosh(v)*sin(u);(u-pi)*cosd(q)*0.8+v*sind(q);0;tau;-1.1;1.1;60;16 # azul | fala {q<2 ? "Helicoide." : q>88 ? "Catenoide." : "No meio do caminho. As distâncias sobre a superfície continuam as mesmas."}
? Qual a curvatura média de um helicoide?
- É superfície mínima. :: H=0
* Zero
`;
