import functools
import http.server
import os
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "docs" / "images"
PALETA = "if (location.protocol !== 'about:') localStorage.setItem('eixo.paleta', JSON.stringify('bento'))"
ARGUMENTOS = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def topico(nome, parte=0.5):
    def mostrar(pagina):
        figura = pagina.locator(f"#parte-{nome} .figure").first
        if figura.count():
            pagina.evaluate("(nome) => document.getElementById(`parte-${nome}`).scrollIntoView()", nome)
            botao = figura.locator(".player-toggle")
            if botao.count() and "Pausar" in botao.inner_text():
                botao.click()
            linha = figura.locator(".player input[type=range]")
            if linha.count():
                linha.fill(str(int(parte * 1000)))
                linha.blur()
        pagina.wait_for_timeout(900)
    return mostrar


def solucao(pagina):
    pagina.get_by_role("button", name="Ver o primeiro passo").click()
    proximo = pagina.get_by_role("button", name="Próximo passo")
    while proximo.count():
        proximo.click()
    pagina.wait_for_timeout(500)


def calculadora(pagina):
    pagina.evaluate("document.querySelector('.calculator').scrollIntoView({ block: 'center' })")
    pagina.wait_for_timeout(900)


def busca(pagina):
    pagina.keyboard.press("/")
    pagina.keyboard.type("onda")
    pagina.wait_for_timeout(500)


def paletas(pagina):
    pagina.get_by_role("button", name="Paleta de cores").click()
    pagina.wait_for_timeout(500)


def escuro(pagina):
    pagina.get_by_role("button", name="Trocar entre tema claro e escuro").click()
    pagina.wait_for_timeout(900)


def ajustes(pagina):
    pagina.get_by_role("button", name="Mostrar ou esconder os ajustes").click()
    pagina.wait_for_timeout(500)


def esperar(tempo):
    return lambda pagina: pagina.wait_for_timeout(tempo)


TELAS = [
    ("laboratorio", "#/laboratorio/ondulacao", None),
    ("simulacoes", "#/laboratorio/toro", None),
    ("robo", "#/laboratorio/robo", esperar(3500)),
    ("motor", "#/laboratorio/motor", esperar(700)),
    ("lorenz", "#/laboratorio/lorenz", esperar(26000)),
    ("dna", "#/laboratorio/dna", None),
    ("materias", "#/estudar", None),
    ("topico", "#/estudar/matematica/afim-quadratica", None),
    ("figura-derivada", "#/estudar/matematica/derivadas", topico("derivada-como-inclinacao", 0.3)),
    ("figura-geometria", "#/estudar/geometria/curvas-famosas", topico("cicloide-e-familia", 0.8)),
    ("figura-fisica", "#/estudar/fisica/optica-ondulatoria", topico("interferencia-e-fenda-dupla")),
    ("figura-quimica", "#/estudar/quimica/tabela", topico("como-ler-a-tabela")),
    ("figura-computacao", "#/estudar/aplicada/estruturas", topico("arvores", 0.8)),
    ("figura-maquinas", "#/estudar/aplicada/transmissoes", topico("trens-de-engrenagens-e-planetarias", 0.4)),
    ("exercicio", "#/exercicios/matematica/financeira", solucao),
    ("calculadora", "#/estudar/fisica/relatividade", calculadora),
    ("busca", "#/estudar", busca),
    ("paletas", "#/estudar/geometria/conicas", paletas),
    ("escuro", "#/laboratorio/ondulacao", escuro),
    ("escuro-aula", "#/estudar/fisica/relatividade", topico("massa-e-energia", 0.7)),
]


CELULAR = [
    ("celular-laboratorio", "#/laboratorio/ondulacao", None),
    ("celular-ajustes", "#/laboratorio/toro", ajustes),
    ("celular-aula", "#/estudar/matematica/derivadas", topico("derivada-como-inclinacao", 0.3)),
    ("celular-exercicio", "#/exercicios/matematica/financeira", None),
]


def abrir_na_metade(pagina, endereco):
    pagina.goto(endereco, wait_until="commit")
    linha = pagina.locator("#abertura .linha")
    while int(linha.get_attribute("aria-valuenow") or 0) < 60:
        pagina.wait_for_timeout(20)


def fotografar(pagina, endereco, telas):
    for nome, caminho, preparar in telas:
        pagina.goto("about:blank")
        pagina.goto(endereco + caminho)
        pagina.wait_for_selector("#abertura", state="detached")
        pagina.wait_for_timeout(1500)
        if preparar:
            preparar(pagina)
        pagina.screenshot(path=DESTINO / f"{nome}.png")
        print(nome)


def main():
    pedidas = set(sys.argv[1:])
    pedida = lambda nome: not pedidas or nome in pedidas
    DESTINO.mkdir(parents=True, exist_ok=True)
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=str(RAIZ / "ui")))
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    endereco = f"http://127.0.0.1:{servidor.server_port}/"
    with sync_playwright() as p:
        navegador = p.chromium.launch(args=ARGUMENTOS, executable_path=os.environ.get("NAVEGADOR") or None, chromium_sandbox=False)
        pagina = navegador.new_page(viewport={"width": 1440, "height": 810})
        pagina.add_init_script(PALETA)
        if pedida("abertura"):
            abrir_na_metade(pagina, endereco)
            pagina.screenshot(path=DESTINO / "abertura.png")
        fotografar(pagina, endereco, [tela for tela in TELAS if pedida(tela[0])])
        celular = navegador.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        celular.add_init_script(PALETA)
        fotografar(celular.new_page(), endereco, [tela for tela in CELULAR if pedida(tela[0])])
        navegador.close()
    servidor.shutdown()


if __name__ == "__main__":
    main()
