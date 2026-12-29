export default String.raw`
# Aprendizado de máquina | avancado
> Em vez de escrever as regras, mostre exemplos.

## Regressão e descida do gradiente
O modelo chuta, mede o erro e ajusta cada peso um pouquinho morro abaixo. Repete milhões de vezes. É assim que toda rede aprende.
$ w\leftarrow w-\eta\,\frac{\partial E}{\partial w}
% x -3;5 | y -0.5;11 | eixos Peso;Erro | mover e;0.2;0.02;1.7;0.02;Tamanho do passo | tempo p;0;12;7;vez | var g;1-1.2*e | curva (x-1.5)^2*0.6+0.4 # azul; grosso | cada k;0;11 > seg 1.5-4*g^k;(4*g^k)^2*0.6+0.4;1.5-4*g^(k+1);(4*g^(k+1))^2*0.6+0.4 # laranja; se k<p&&abs(g^k)<=1.0001&&abs(g^(k+1))<=1.05 | ponto clamp(1.5-4*g^floor(p),-3,5);min(11,(4*g^floor(p))^2*0.6+0.4) # ouro; grosso | fala Passo {floor(p)|0}: peso {1.5-4*g^floor(p)|2}, erro {(4*g^floor(p))^2*0.6+0.4|2}. {e>1.66 ? "Passo grande demais: diverge." : e>0.85 ? "Pula de um lado para o outro." : e<0.06 ? "Lento demais." : "Desce bem."}
? $E=(w-3)^2$, $w=0$ e $\eta=0,1$. Qual o próximo peso?
- Derivada $2(w-3)=-6$. :: 0-0,1\cdot(-6)
* 0,6
! 0+0.1*6 = 0.6

## Redes neurais
Camadas de contas simples: cada neurônio soma as entradas com pesos e passa por uma curva. Muitas camadas reconhecem rostos, traduzem e conversam.
$ a=\sigma(Wx+b)
%= neuronios
? Um neurônio tem pesos 0,5 e −1, viés 1 e entradas 2 e 1. Quanto entra na ativação?
- Some. :: 0,5\cdot2-1\cdot1+1
* 1
! 0.5*2-1+1 = 1

## Classificação e métricas
Acertar 99% pode ser péssimo se a doença atinge 1%. **Precisão**: dos que apontei, quantos eram. **Revocação**: dos que eram, quantos achei.
$ P=\frac{VP}{VP+FP},\qquad R=\frac{VP}{VP+FN}
% x -4;6 | y 0;0.5 | eixos Nota do modelo;Quantidade | mover c;1;-2.5;4.5;0.05;Corte | curva exp(-x^2/2)/2.507 # azul; grosso; nome saudáveis | curva exp(-(x-2)^2/2)/2.507 # rosa; grosso; nome doentes | area exp(-x^2/2)/2.507;c;6 # azul | area exp(-(x-2)^2/2)/2.507;c;6 # rosa | vert c # ouro; tracejado | var v;0.5-0.5*erf((c-2)/1.41421) | var f;0.5-0.5*erf(c/1.41421) | fala Revocação {100*v|0}%, alarmes falsos {100*f|0}%, precisão {100*v/(v+f)|0}% com grupos iguais. Baixar o corte acha mais doentes e assusta mais saudáveis.
? VP = 80, FP = 20, FN = 40. Qual a precisão e a revocação?
- Aplique. :: \frac{80}{100}\ \text{e}\ \frac{80}{120}
* 80% e 66,7%
! 80/120*100 = 66.67

## Agrupar e reduzir dimensões
Sem rótulos, a máquina acha grupos sozinha (**k-médias**) ou acha as direções que mais importam (**PCA**, com autovetores).
$ \min\sum_i\lVert x_i-\mu_{c(i)}\rVert^2
% x -4;4 | y -3;3 | eq | eixos nao | mover a;0.5;0;1.57;0.01;Direção da projeção | cada k;0;59 > ponto 2.2*cos(0.6)*sin(k*k*2.4+k)-0.5*sin(0.6)*cos(k*k*1.7);2.2*sin(0.6)*sin(k*k*2.4+k)+0.5*cos(0.6)*cos(k*k*1.7) # azul | seg -3.6*cos(a);-3.6*sin(a);3.6*cos(a);3.6*sin(a) # ouro; grosso | cada k;0;59 > ponto (2.2*sin(k*k*2.4+k)*cos(0.6-a)-0.5*cos(k*k*1.7)*sin(0.6-a))*cos(a);(2.2*sin(k*k*2.4+k)*cos(0.6-a)-0.5*cos(k*k*1.7)*sin(0.6-a))*sin(a) # laranja; fino | fala Projetando nesta direção guardamos {100*(2.42*cos(0.6-a)^2+0.125*sin(0.6-a)^2)/2.545|0}% da variação. {abs(a-0.6)<0.06 ? "É a primeira componente principal." : "Gire até o máximo."}
? Os autovalores da covariância são 8 e 2. Quanto a primeira direção explica?
- Fração do total. :: \frac{8}{10}
* 80%
! 8/10 = 0.8
`;
