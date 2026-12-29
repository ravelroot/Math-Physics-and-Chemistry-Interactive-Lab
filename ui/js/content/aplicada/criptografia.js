export default String.raw`
# Criptografia | avancado
> Números primos guardando o seu dinheiro.

## Cifras simples
**César** anda letras no alfabeto. Fácil de quebrar: só 25 tentativas. Misturar a mensagem com uma chave aleatória do mesmo tamanho é inquebrável.
$ c=(m+k)\bmod26
%= cifra | 3
? Cifre MAR com deslocamento 3.
- M→P, A→D, R→U. :: +3
* PDU

## Chave pública: RSA
Multiplicar dois primos enormes é fácil, separar de volta é quase impossível. Você publica uma chave para trancar e guarda a que abre.
$ c=m^e\bmod n,\qquad m=c^d\bmod n,\qquad ed\equiv1\pmod{\varphi(n)}
% x 0;33 | y 0;33 | eixos Mensagem;Cifrada | mover m;7;0;32;1;Mensagem | pontos iter(v,1,3,(v*n)%33);0;32 # azul | ponto m;iter(v,1,3,(v*m)%33) # ouro; grosso; nome {iter(v,1,3,(v*m)%33)|0} | var c;iter(v,1,3,(v*m)%33) | fala Primos 3 e 11, n = 33, e = 3, d = 7. A mensagem {m|0} vira {c|0}, e elevando a 7 volta a {iter(v,1,7,(v*c)%33)|0}. Olhando os pontos, não há padrão visível.
? Com $n=33$ e $e=3$, cifre $m=5$.
- $125\bmod33$. :: 125-99
* 26
! 5^3%33 = 26

## Troca de chaves e curvas elípticas
Duas pessoas combinam um segredo falando em público. Cada uma guarda um número e troca o resultado de uma conta sem volta. É o cadeado do navegador.
$ (g^a)^b=(g^b)^a=g^{ab}\pmod p
% x -3;4 | y -4;4 | eixos limpo | mover u;-1.2;-1.7;0.5;0.02;Ponto P | mover v;0.9;0.62;2;0.02;Ponto Q | implicita y^2-x^3+2*x-2 # azul; grosso | var a;sqrt(max(0,u^3-2*u+2)) | var b;sqrt(max(0,v^3-2*v+2)) | var s;(b-a)/(v-u) | var r;s^2-u-v | var q;s*(r-u)+a | seg u;a;r;q # cinza | seg v;b;r;q # cinza | seg r;q;r;-q # cinza; tracejado | ponto u;a # laranja; grosso; nome P | ponto v;b # laranja; grosso; nome Q | ponto r;-q # ouro; grosso; nome P+Q | fala Somar pontos: a reta por P e Q corta a curva num terceiro ponto, que se espelha. Repetir a soma é fácil, desfazer não.
? Com $p=23$ e $g=5$, Ana escolhe 6 e Beto 15. O que Ana envia?
- $5^6=15625$. :: 15625\bmod23
* 8
! 5^6%23 = 8

## Hash e assinatura
Um **hash** resume qualquer arquivo num número de tamanho fixo. Mude uma vírgula e muda tudo. Serve para conferir downloads, guardar senhas e assinar documentos.
$ P(\text{colisão})\approx1-e^{-k^2/2N}
% x 0;80 | y 0;1.05 | eixos Pessoas;Chance de repetir aniversário | mover k;23;2;79;1;Pessoas | mover N;365;50;1000;5;Dias possíveis | curva 1-exp(-x*(x-1)/(2*N)) # azul; grosso | horiz 0.5 # cinza; tracejado | ponto k;1-exp(-k*(k-1)/(2*N)) # ouro; grosso; nome {100*(1-exp(-k*(k-1)/(2*N)))|0}% | fala Com 23 pessoas a chance já passa de metade. Por isso um hash precisa de muitos bits: 256 dão folga de sobra.
? Quantas tentativas, em média, para achar colisão num hash de 64 bits?
- Raiz do total. :: \sqrt{2^{64}}
* Cerca de $2^{32}$, 4 bilhões
! sqrt(2^64) = 4294967296
`;
