export default String.raw`
# pH, tampões e Kps | intermediario
> A acidez que o sangue controla com três casas decimais.

## Escala de pH
O pH é o expoente da concentração de H⁺. Uma unidade a menos é 10 vezes mais ácido.
$ \text{pH}=-\log[\text H^+],\qquad\text{pH}+\text{pOH}=14
% x -8;0 | y 0;14 | eixos Concentração de H⁺ (log);pH | mover c;-3;-14;0;0.1;[H⁺] em potência de 10 | curva -x # azul; grosso | ponto max(-8,c);min(8,-c) # ouro; grosso; nome {-c|1} | fala [H⁺] = 10^{c|1} mol/L: pH {-c|1}, pOH {14+c|1}. {-c<6.9 ? "Ácido." : -c>7.1 ? "Básico." : "Neutro."}
= Escala de pH | in c;0.001;0.00000000000001;10;Concentração de H⁺;mol/L | out pH ; -log(c) ;; 2 | out pOH ; 14+log(c) ;; 2 | out Concentração de OH⁻ ; 1e-14/c ; mol/L ; 3
? Qual o pH do HCl 0,02 mol/L?
- Ácido forte: tudo se ioniza. :: -\log0,02
* 1,70
! -log(0.02) = 1.699

## Ácidos e bases fracos
Só uma parte se ioniza, e $K_a$ mede quanto. Vinagre tem $K_a=1,8\cdot10^{-5}$: de cada mil moléculas, só umas 13 soltam H⁺ a 0,1 mol/L.
$ K_a=\frac{[\text H^+][\text A^-]}{[\text{HA}]},\qquad[\text H^+]\approx\sqrt{K_aC}
% x -5;0.4 | y 0;105 | eixos Concentração do ácido (log);Ionizado (%) | mover c;-1;-4.8;0.3;0.05;Concentração, em potência de 10 | mover p;4.75;2;9;0.05;pKa | curva 100*(-10^-p+sqrt(10^(-2*p)+4*10^-p*10^x))/(2*10^x) # azul; grosso | ponto c;100*(-10^-p+sqrt(10^(-2*p)+4*10^-p*10^c))/(2*10^c) # ouro; grosso; nome {100*(-10^-p+sqrt(10^(-2*p)+4*10^-p*10^c))/(2*10^c)|2}% | fala pH = {-log((-10^-p+sqrt(10^(-2*p)+4*10^-p*10^c))/2)|2}. Quanto mais diluído, maior a fração ionizada: é a lei de Ostwald.
? Qual o pH do ácido acético 0,1 mol/L? ($K_a=1,8\cdot10^{-5}$)
- Aproxime. :: \sqrt{1,8\cdot10^{-6}}=1,34\cdot10^{-3}
* 2,87
! -log(sqrt(1.8e-6)) = 2.872

## Solução tampão
Mistura de um ácido fraco com seu sal. Absorve ácido ou base quase sem mexer no pH. O sangue fica entre 7,35 e 7,45 assim.
$ \text{pH}=pK_a+\log\frac{[\text A^-]}{[\text{HA}]}
% x -0.09;0.09 | y 2;12 | eixos Ácido (−) ou base (+) adicionada (mol);pH | mover n;0.03;-0.088;0.088;0.002;Adicionado;mol | curva 4.75+log((0.1+x)/(0.1-x)) # azul; grosso; nome tampão | curva x<-0.00001 ? -log(-x) : x>0.00001 ? 14+log(x) : 7 # rosa; tracejado; nome água pura | ponto n;4.75+log((0.1+n)/(0.1-n)) # ouro; grosso; nome {4.75+log((0.1+n)/(0.1-n))|2} | fala Na água, uma gota já leva o pH ao extremo. No tampão, {abs(n)|3} mol muda só {abs(log((0.1+n)/(0.1-n)))|2}.
? Tampão com 0,2 mol/L de acetato e 0,1 de ácido acético ($pK_a=4,75$). Qual o pH?
- Aplique. :: 4,75+\log2
* 5,05
! 4.75+log(2) = 5.051

## Produto de solubilidade
Até o sal "insolúvel" dissolve um pouco. $K_{ps}$ é o limite: passou, precipita. Explica estalactites, cálculo renal e dureza da água.
$ K_{ps}=[\text A^{+}]^a[\text B^{-}]^b
% x 0;5 | y 0;5 | eixos [Ag⁺] (10⁻⁵ mol/L);[Cl⁻] (10⁻⁵ mol/L) | mover a;2;0.3;4.8;0.05;Prata | mover b;2;0.3;4.8;0.05;Cloreto | curva min(9,1.77/x);0.2;5 # azul; grosso; nome limite do AgCl | area min(9,1.77/x);0.2;5 # azul | ponto a;b # ouro; grosso | fala Produto {a*b|2} contra 1,77 (vezes 10⁻¹⁰). {a*b>1.77 ? "Passou do limite: forma um sólido branco." : "Abaixo do limite: tudo dissolvido."}
? Qual a solubilidade do AgCl em água? ($K_{ps}=1,77\cdot10^{-10}$)
- $s^2=K_{ps}$. :: s=\sqrt{1,77\cdot10^{-10}}
* $1,33\cdot10^{-5}$ mol/L
! sqrt(1.77e-10) = 1.33e-5
`;
