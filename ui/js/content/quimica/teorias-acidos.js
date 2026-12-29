export default String.raw`
# Teorias ácido-base e hidrólise | intermediario
> Três jeitos de dizer o que é um ácido.

## Arrhenius, Brønsted e Lewis
**Arrhenius**: solta H⁺ na água. **Brønsted**: doa próton a alguém, que é a base. **Lewis**: recebe um par de elétrons, mesmo sem hidrogênio.
$ \text{NH}_3+\text H_2\text O\rightleftharpoons\text{NH}_4^++\text{OH}^-
%% alcance 8 | cam 0.5;0.3 | tempo t;0;1;3.6;vez | mol amonia;1.1;-1.8;0;0 | bola 1.8;0;0.1;0.62 # rosa | bola 2.5;0;0.75;0.32 # branco | bola 1.05-1.9*min(1,t*1.3);0;0.55+0.5*sin(pi*min(1,t*1.3));0.32 # ouro | fala {t<0.75 ? "O próton dourado sai da água e vai para o par de elétrons livre da amônia." : "A amônia virou amônio, NH₄⁺, e a água virou OH⁻. A amônia é a base, a água foi o ácido."}
? Qual a base conjugada de H₂SO₄?
- Tire um próton. :: \text{HSO}_4^-
* HSO₄⁻

## Força e estrutura
Quanto mais fácil soltar o próton, mais forte. Nos halogênios, o átomo maior segura menos: HI é mais forte que HF.
$ K_a\cdot K_b=K_w=10^{-14}
% x -0.6;5.6 | y -11;17 | eixos nao | mover k;2;0;5;1;Ácido | seg -0.5;0;5.5;0 # claro | barras n==0 ? -10 : n==1 ? -6 : n==2 ? 3.2 : n==3 ? 4.8 : n==4 ? 9.2 : 15.7;0;5 # azul | cada j;0;5 > texto j;j<2 ? 1.2 : -1.2;{j==0 ? "HI" : j==1 ? "HCl" : j==2 ? "HF" : j==3 ? "acético" : j==4 ? "HCN" : "água"} # branco; grosso | seta k;k==0||k==1 ? 6 : 16.6;k;k==0 ? 2.6 : k==1 ? 2.6 : k==2 ? 4.2 : k==3 ? 5.8 : k==4 ? 10.2 : 16.2 # ouro; grosso | fala pKa = {k==0 ? -10 : k==1 ? -6 : k==2 ? 3.2 : k==3 ? 4.8 : k==4 ? 9.2 : 15.7|1}. {k<2 ? "Forte: solta tudo." : k<4 ? "Fraco." : "Muito fraco."} Quanto menor o pKa, mais forte.
? $K_a$ do ácido é $10^{-5}$. Qual o $K_b$ da base conjugada?
- Divida $K_w$. :: \frac{10^{-14}}{10^{-5}}
* $10^{-9}$
! 1e-14/1e-5 = 1e-9

## Hidrólise de sais
Sal também muda o pH. De ácido fraco com base forte: básico, como bicarbonato. De ácido forte com base fraca: ácido, como sulfato de amônio no solo.
$ \text{pH}=7+\frac12(pK_a+\log C)
% x 2;10 | y 7;13 | eixos pKa do ácido de origem;pH do sal | mover p;4.75;2.2;9.8;0.05;pKa | mover c;0.1;0.01;1;0.01;Concentração do sal;mol/L | curva 7+(x+log(c))/2 # azul; grosso | ponto p;7+(p+log(c))/2 # ouro; grosso; nome {7+(p+log(c))/2|2} | fala {abs(p-4.75)<0.1 ? "Acetato de sódio." : abs(p-6.35)<0.1 ? "Bicarbonato, o antiácido." : abs(p-9.2)<0.15 ? "Cianeto." : ""} Quanto mais fraco o ácido, mais básico o seu sal.
? Qual o pH do acetato de sódio 0,1 mol/L? ($pK_a=4,75$)
- Aplique. :: 7+\frac{4,75-1}{2}
* 8,88
! 7+(4.75+log(0.1))/2 = 8.875
`;
