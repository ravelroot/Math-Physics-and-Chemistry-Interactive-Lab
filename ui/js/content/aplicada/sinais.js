export default String.raw`
# Sinais e imagens digitais | avancado
> Fourier no fone de ouvido e na câmera.

## Amostragem e Nyquist
Para guardar um som é preciso medir pelo menos **duas vezes** por onda. Menos do que isso cria um som falso. É por isso que rodas parecem girar para trás no cinema.
$ f_s>2f_{\max}
% x 0;1 | y -1.3;1.3 | eixos Tempo (s);Sinal | mover f;5;1;11;0.1;Frequência do som;Hz | mover s;12;4;40;1;Medidas por segundo;Hz | curva sin(tau*f*x) # azul | curva sin(tau*(f-s*round(f/s))*x) # laranja; grosso; nome o que se ouve | cada k;0;40 > ponto k/s;sin(tau*f*k/s) # ouro; grosso; se k<=s | fala {s>2*f ? "Medidas suficientes: as duas curvas coincidem em " + num(f,1) + " Hz." : "Medidas de menos. As mesmas bolinhas servem para uma onda falsa de " + num(abs(f-s*round(f/s)),1) + " Hz."}
? Por que o CD usa 44.100 medidas por segundo?
- Ouvimos até 20.000 Hz. :: 2\cdot20.000<44.100
* Porque passa do dobro da maior frequência audível
! 2*20000 = 40000

## Filtros
Tirar o grave, tirar o chiado, isolar a voz. Cada filtro multiplica as frequências por um peso.
$ |H(f)|=\frac{1}{\sqrt{1+(f/f_c)^{2n}}}
% x 0;1 | y -2;2 | eixos Tempo;Sinal | mover c;8;1;40;0.5;Corte do filtro;Hz | mover n;2;1;6;1;Ordem | curva sin(tau*2*x)+0.5*sin(tau*22*x) # cinza; nome com chiado | curva sin(tau*2*x)/sqrt(1+(2/c)^(2*n))+0.5*sin(tau*22*x)/sqrt(1+(22/c)^(2*n)) # azul; grosso; nome filtrado | fala O filtro deixa passar {100/sqrt(1+(2/c)^(2*n))|0}% da onda lenta e {100/sqrt(1+(22/c)^(2*n))|0}% do chiado.
? No corte, quanto da amplitude passa?
- $f=f_c$. :: \frac{1}{\sqrt2}
* 70,7%
! 1/sqrt(2) = 0.7071

## Imagens e convolução
Uma janelinha de pesos passeia pela imagem. Conforme os pesos, ela borra, afia ou acha bordas. Redes que veem fazem isso em camadas.
$ (I*K)(x,y)=\sum_{i,j}I(x-i,y-j)K(i,j)
%= convolucao
? Um filtro de média 3×3 passa em 9 pontos com soma 540. Qual o resultado?
- Média. :: \frac{540}{9}
* 60
! 540/9 = 60

## Compressão com perda
O JPEG troca a imagem por ondas e joga fora as que o olho não vê. O MP3 faz o mesmo com sons escondidos por outros.
$ X_k=\sum_nx_n\cos\left[\frac\pi N\left(n+\tfrac12\right)k\right]
% x 0;1 | y -0.2;1.3 | eixos Posição;Brilho | mover n;6;1;40;1;Ondas guardadas | curva x<0.3 ? 0.2 : x<0.7 ? 1 : 0.5 # cinza; tracejado; nome original | curva 0.61+sum(k,1,n,2/(k*pi)*((0.2-1)*sin(k*pi*0.3)+(1-0.5)*sin(k*pi*0.7))*cos(k*pi*x)) # azul; grosso; nome guardada | fala Com {n|0} de 40 ondas usa-se {n*2.5|0}% dos dados. {n<5 ? "Fica borrado." : n<20 ? "Aparecem ondinhas nas bordas, como no JPEG muito comprimido." : "Quase igual."}
? Uma foto de 36 MB vira JPEG de 3 MB. Qual a taxa?
- Divida. :: \frac{36}{3}
* 12 para 1
! 36/3 = 12
`;
