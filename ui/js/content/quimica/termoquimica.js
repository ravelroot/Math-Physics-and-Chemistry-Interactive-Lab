export default String.raw`
# Termoquímica | intermediario
> Por que umas reações esquentam e outras gelam.

## Entalpia e reações
**Exotérmica** solta calor: queima, neutralização. **Endotérmica** absorve: fotossíntese, bolsa de gelo instantânea.
$ \Delta H=H_{\text{produtos}}-H_{\text{reagentes}}
% x 0;10 | y 0;10 | eixos Andamento da reação;Energia | mover d;-3;-4;4;0.1;ΔH | mover a;3;0.5;4.5;0.1;Ativação | tempo t;0;10;5 | curva 5+(max(0,d)+a)*exp(-(x-5)^2/1.6)+d/(1+exp(-(x-5.6)*2.2))*(1-exp(-(x-5)^2/1.6)) # azul; grosso | ponto t;5+(max(0,d)+a)*exp(-(t-5)^2/1.6)+d/(1+exp(-(t-5.6)*2.2))*(1-exp(-(t-5)^2/1.6)) # ouro; grosso | texto 1.2;5.7;reagentes # claro | texto 8.8;5.7+d;produtos # claro | fala {d<0 ? "Exotérmica: os produtos ficam mais baixos e a diferença sai como calor." : "Endotérmica: é preciso fornecer energia."} O morro é a energia de ativação.
? Os reagentes têm 120 kJ e os produtos 45 kJ. Qual o ΔH?
- Subtraia. :: 45-120
* −75 kJ, exotérmica
! 45-120 = -75

## Entalpia de formação e lei de Hess
A energia só depende do começo e do fim. Somando reações conhecidas, acha-se a energia de uma difícil de medir.
$ \Delta H=\sum n\,\Delta H_f(\text{prod})-\sum n\,\Delta H_f(\text{reag})
% x -1;11 | y -440;60 | eixos nao | atos p;2.4;Partida: carbono e oxigênio, com energia zero.;Caminho direto: C + O₂ → CO₂ libera 394 kJ.;Por etapas: C + ½O₂ → CO libera 111 kJ.;Depois CO + ½O₂ → CO₂ libera 283 kJ.;A soma é a mesma: 111 + 283 = 394 kJ. | seg 0;0;10;0 # claro; grosso | texto 5;30;C + O₂ # claro | seg 0;-394;10;-394 # claro; grosso | texto 5;-425;CO₂ # claro | seta 2;0;2;-394*clamp(p-1,0,1) # laranja; grosso; se p>1 | texto 3.2;-190;−394 kJ # laranja; se p>1.6 | seg 5.6;-111;10;-111 # claro; se p>2 | seta 7;0;7;-111*clamp(p-2,0,1) # azul; grosso; se p>2 | texto 8.2;-60;−111 kJ # azul; se p>2.6 | seta 7;-111;7;-111-283*clamp(p-3,0,1) # verde; grosso; se p>3 | texto 8.2;-250;−283 kJ # verde; se p>3.6
? Calcule o ΔH de CH₄ + 2O₂ → CO₂ + 2H₂O(l). ($\Delta H_f$: CH₄ −74,8; CO₂ −393,5; H₂O −285,8)
- Produtos menos reagentes. :: -393,5-571,6+74,8
* −890,3 kJ
! -393.5+2*-285.8+74.8 = -890.3

## Energia de ligação
Quebrar ligação custa energia, formar devolve. O saldo é o calor da reação.
$ \Delta H\approx\sum E_{\text{quebradas}}-\sum E_{\text{formadas}}
% x -0.5;10 | y -200;3000 | eixos nao | tempo t;0;1;4;vez | ret 2;1368*min(1,2*t)/2;1.6;1368*min(1,2*t)+1 # rosa; cheio | ret 5;1852*max(0,2*t-1)/2;1.6;1852*max(0,2*t-1)+1 # azul; cheio | ret 8;242*max(0,2*t-1);1.6;484*max(0,2*t-1)+1 # ouro; cheio | texto 2;-110;quebrar # rosa | texto 5;-110;formar # azul | texto 8;-110;sobra # ouro | texto 2;1368*min(1,2*t)+130;{1370*min(1,2*t)|0} kJ # branco | texto 5;1852*max(0,2*t-1)+130;{1856*max(0,2*t-1)|0} kJ # branco; se t>0.5 | texto 8;484*max(0,2*t-1)+130;{486*max(0,2*t-1)|0} kJ # branco; se t>0.5 | fala 2H₂ + O₂ → 2H₂O: quebram-se 2 H–H (436) e 1 O=O (498), formam-se 4 O–H (464).
? Estime o ΔH de H₂ + Cl₂ → 2HCl. (H–H 436, Cl–Cl 243, H–Cl 432)
- Quebradas menos formadas. :: 436+243-864
* −185 kJ
! 436+243-2*432 = -185

## Entropia e espontaneidade
A natureza gosta de baixar energia e de espalhar. A **energia livre de Gibbs** pesa os dois. Se for negativa, a reação vai sozinha.
$ \Delta G=\Delta H-T\Delta S
% x 0;800 | y -120;120 | eixos Temperatura (K);ΔG (kJ/mol) | mover H;40;-80;80;2;ΔH;kJ/mol | mover S;100;-200;200;5;ΔS;J/(mol K) | curva H-x*S/1000 # azul; grosso | horiz 0 # claro | ponto S!=0&&H/S>0 ? min(800,1000*H/S) : 0;S!=0&&H/S>0 ? 0 : H # ouro; grosso | fala {H<0&&S>0 ? "Espontânea em qualquer temperatura." : H>0&&S<0 ? "Nunca é espontânea." : S==0 ? (H<0 ? "Espontânea em qualquer temperatura." : "Não é espontânea.") : H==0 ? "No limite." : S>0 ? "Só vai sozinha no calor, acima de " + num(1000*H/S,0) + " K." : "Só vai sozinha no frio, abaixo de " + num(1000*H/S,0) + " K."}
? Se $\Delta H=60$ kJ e $\Delta S=150$ J/K, a partir de que temperatura é espontânea?
- $\Delta G=0$. :: T=\frac{60.000}{150}
* 400 K
! 60000/150 = 400
`;
