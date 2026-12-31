import functools
import http.server
import json
import os
import re
import shutil
import subprocess
import tempfile
import threading
import unittest
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
INTERFACE = RAIZ / "ui"
ARGUMENTOS = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
RUIDO = "GPU stall due to ReadPixels"
QUEBRADO = re.compile(r"NaN|undefined|Infinity|\[object")
TELA_DE_CELULAR = """() => {
  const visiveis = (seletor) => [...document.querySelectorAll(seletor)].map((no) => [no, no.getBoundingClientRect()]).filter(([no, { width }]) => width && no.checkVisibility({ visibilityProperty: true }));
  const nome = (no, caixa) => `${no.tagName}.${no.getAttribute("class") ?? ""} ${Math.round(caixa.width)}x${Math.round(caixa.height)}`;
  const rolagem = document.querySelector(".article");
  return {
    sobra: Math.max(document.documentElement.scrollWidth - innerWidth, rolagem ? rolagem.scrollWidth - rolagem.clientWidth : 0),
    fora: visiveis(".view *").filter(([no, { left, right }]) => (right > innerWidth + 1 || left < -1) && !no.closest(".tex-block, .kit-scroll, .tags, .katex")).map(([no, caixa]) => nome(no, caixa)),
    pequenos: visiveis(".view :is(button, select, summary, input, textarea)").filter(([, { width, height }]) => width < 40 || height < 40).map(([no, caixa]) => nome(no, caixa)),
  };
}"""


class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class Interface(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=str(INTERFACE)))
        threading.Thread(target=cls.servidor.serve_forever, daemon=True).start()
        cls.endereco = f"http://127.0.0.1:{cls.servidor.server_port}/"
        cls.playwright = sync_playwright().start()
        cls.navegador = cls.playwright.chromium.launch(args=ARGUMENTOS, executable_path=os.environ.get("NAVEGADOR") or None, chromium_sandbox=False)

    @classmethod
    def tearDownClass(cls):
        cls.navegador.close()
        cls.playwright.stop()
        cls.servidor.shutdown()
        cls.servidor.server_close()

    def setUp(self):
        self.problemas = []
        self.pedidos = []
        self.pagina = self.vigiar(self.navegador.new_page(viewport={"width": 1280, "height": 720}))

    def vigiar(self, pagina):
        pagina.on("pageerror", lambda erro: self.problemas.append(str(erro)))
        pagina.on("console", lambda m: self.problemas.append(m.text) if m.type in ("error", "warning") and RUIDO not in m.text else None)
        pagina.on("request", lambda pedido: self.pedidos.append(pedido.url))
        return pagina

    def celular(self, largura=390, altura=844):
        self.pagina.close()
        contexto = self.navegador.new_context(viewport={"width": largura, "height": altura}, device_scale_factor=2, is_mobile=True, has_touch=True)
        self.addCleanup(contexto.close)
        self.pagina = self.vigiar(contexto.new_page())

    def caixa(self, seletor):
        return self.pagina.locator(seletor).first.bounding_box()

    def aguardar(self, condicao):
        for _ in range(40):
            if condicao():
                return True
            self.pagina.wait_for_timeout(150)
        return False

    def conferir_celular(self):
        medidas = self.pagina.evaluate(TELA_DE_CELULAR)
        self.assertLessEqual(medidas["sobra"], 0)
        self.assertEqual((medidas["fora"], medidas["pequenos"]), ([], []))

    def tearDown(self):
        self.pagina.close()
        self.assertEqual(self.problemas, [])
        externos = [url for url in self.pedidos if not url.startswith((self.endereco, "data:"))]
        self.assertEqual(externos, [], "a interface não pode acessar a internet")

    def abrir(self, caminho="", espera=".view"):
        self.pagina.goto("about:blank")
        self.pagina.goto(self.endereco + caminho)
        self.pagina.wait_for_selector("#abertura", state="detached")
        self.pagina.wait_for_selector(espera)

    def ir(self, caminho):
        self.pagina.evaluate("(h) => { location.hash = h }", caminho)

    def texto_inteiro(self, seletor):
        texto = self.pagina.locator(seletor).inner_text()
        self.assertNotRegex(texto, QUEBRADO)
        return texto

    def test_abertura_com_logo_e_linha(self):
        self.pagina.set_viewport_size({"width": 1000, "height": 600})
        self.pagina.add_init_script("""
          window.passos = [];
          new MutationObserver((mudancas) => window.passos.push(...mudancas.map(({ target }) => target.getAttribute("aria-valuenow"))))
            .observe(document, { subtree: true, attributes: true, attributeFilter: ["aria-valuenow"] });
        """)
        for caminho in ("", "#/estudar/matematica/numeros"):
            self.pagina.goto("about:blank")
            self.pagina.goto(self.endereco + caminho, wait_until="commit")
            self.pagina.wait_for_selector("#abertura img")
            medidas = self.pagina.evaluate("""() => {
              const [logo, linha] = ["#abertura img", "#abertura .linha"].map((s) => document.querySelector(s).getBoundingClientRect());
              return { largura: logo.width, x: logo.x + logo.width / 2, y: logo.y + logo.height / 2, abaixo: linha.y - logo.bottom, altura: linha.height, meio: linha.x + linha.width / 2, fundo: getComputedStyle(document.querySelector("#abertura")).backgroundColor };
            }""")
            self.assertEqual((medidas["x"], medidas["y"], medidas["meio"]), (500, 300, 500))
            self.assertLessEqual(medidas["largura"], 64)
            self.assertGreater(medidas["abaixo"], 0)
            self.assertLessEqual(medidas["altura"], 2)
            self.assertEqual(medidas["fundo"], "rgb(241, 235, 225)")
            self.pagina.wait_for_selector("#abertura", state="detached")
            passos = [int(passo) for passo in self.pagina.evaluate("window.passos")]
            self.assertEqual(passos, sorted(passos))
            self.assertEqual((passos[0], passos[-1]), (10, 100))
            self.assertTrue(self.pagina.locator(".view").is_visible())

    def test_logo_continua_no_centro_se_a_janela_mudar(self):
        self.pagina.goto(self.endereco, wait_until="commit")
        self.pagina.wait_for_selector("#abertura img")
        for largura, altura in ((1300, 760), (900, 640)):
            self.pagina.set_viewport_size({"width": largura, "height": altura})
            self.pagina.wait_for_timeout(100)
            centro = self.pagina.evaluate("() => { const r = document.querySelector('#abertura img').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }")
            self.assertEqual(centro, [largura / 2, altura / 2])

    def test_janela_maximizada_e_tela_cheia_no_aplicativo(self):
        self.pagina.add_init_script("""
          window.pedidos = [];
          Object.defineProperty(window, "screen", { value: { width: 1400, height: 900, availWidth: 1400, availHeight: 860 } });
          window.chrome = { webview: { postMessage: (pedido) => {
            window.pedidos.push([pedido, Boolean(document.querySelector("#abertura"))]);
            window.dispatchEvent(new Event("resize"));
          } } };
        """)
        self.pagina.goto(self.endereco, wait_until="commit")
        self.pagina.wait_for_selector("#abertura img")
        self.pagina.wait_for_selector("#abertura", state="detached")
        self.pagina.keyboard.press("F11")
        self.pagina.keyboard.press("Escape")
        self.pagina.get_by_role("button", name="Trocar entre tema claro e escuro").click()
        self.assertEqual(self.pagina.evaluate("window.pedidos"), [["aparencia claro #f1ebe1", True], ["janela-cheia", True], ["tela-cheia", False], ["tela-cheia-sair", False], ["aparencia escuro #271e1a", False]])

    def test_abre_no_laboratorio(self):
        self.abrir()
        self.assertEqual(self.pagina.locator(".tabs button").all_inner_texts(), ["Laboratório", "Estudar", "Exercícios"])
        self.assertTrue(self.pagina.locator(".side-right h1").inner_text())
        self.assertIn("Pausar", self.pagina.locator(".play").inner_text())
        self.assertGreater(len(self.pagina.locator("#palco").screenshot()), 20000)

    def test_todas_as_cenas_abrem_e_se_movem(self):
        self.abrir("#/laboratorio", ".lab")
        cenas = self.pagina.locator(".side-left button")
        self.assertGreaterEqual(cenas.count(), 45)
        for i in range(cenas.count()):
            nome = cenas.nth(i).inner_text()
            cenas.nth(i).click()
            expect(self.pagina.locator(".side-right h1")).to_have_text(nome)
            self.pagina.wait_for_timeout(120)
            self.texto_inteiro(".lab")

    def test_play_pausa_e_ajustes_do_laboratorio(self):
        self.abrir("#/laboratorio/toro", ".lab")
        tocar = self.pagina.locator(".play")
        self.pagina.keyboard.press("Space")
        expect(tocar).to_have_text("Reproduzir")
        tocar.click()
        expect(tocar).to_have_text("Pausar")
        campo = self.pagina.get_by_role("slider", name="Raio do tubo")
        antes = self.pagina.locator(".scene-words").inner_text()
        campo.fill("1.5")
        expect(tocar).to_have_text("Reproduzir")
        self.assertNotEqual(self.pagina.locator(".scene-words").inner_text(), antes)
        self.pagina.keyboard.press("h")
        self.assertTrue(self.pagina.locator(".lab.clean").count())
        self.pagina.keyboard.press("Escape")
        self.assertFalse(self.pagina.locator(".lab.clean").count())
        self.pagina.get_by_role("button", name="Estudar este assunto").click()
        self.pagina.wait_for_selector(".chapter")

    def test_escolha_da_materia(self):
        self.abrir("#/estudar", ".chooser")
        materias = self.pagina.locator(".subject")
        self.assertEqual(materias.count(), 5)
        for i in range(5):
            materias.nth(i).click()
            expect(materias.nth(i)).to_have_attribute("aria-pressed", "true")
            niveis = self.pagina.locator(".levels button")
            self.assertEqual(niveis.all_inner_texts(), ["Básico", "Intermediário", "Avançado"])
            total = 0
            for j in range(3):
                niveis.nth(j).click()
                total += self.pagina.locator(".module").count()
            self.assertEqual(f"{total} módulos", self.pagina.locator(".subject-count").nth(i).inner_text())
        nome = self.pagina.locator(".module strong").first.inner_text()
        self.pagina.locator(".module").first.click()
        expect(self.pagina.locator(".chapter-title")).to_have_text(nome)
        self.pagina.keyboard.press("Escape")
        self.pagina.wait_for_selector(".chooser")
        self.assertIn(nome, self.pagina.locator(".progress-card").inner_text())

    def test_topico_com_figura_animada(self):
        self.abrir("#/estudar/matematica/afim-quadratica", ".part .figure")
        figura = self.pagina.locator(".part").nth(1).locator(".figure")
        figura.scroll_into_view_if_needed()
        play = figura.locator(".player-toggle")
        if "Pausar" in play.inner_text():
            play.click()
        foto = lambda: figura.locator("canvas").screenshot()
        parado = foto()
        self.pagina.wait_for_timeout(300)
        self.assertEqual(parado, foto())
        play.click()
        self.pagina.wait_for_timeout(900)
        self.assertNotEqual(parado, foto())
        play.click()
        figura.locator(".player input[type=range]").fill("500")
        self.assertTrue(figura.locator(".figure-words").inner_text())

    @unittest.skipUnless(shutil.which("node"), "precisa do Node.js para ler o catálogo")
    def test_todos_os_modulos_abrem(self):
        lido = subprocess.run(["node", "--input-type=module", "-e", f"import {{ areas }} from {json.dumps((INTERFACE / 'js/content/index.js').as_uri())}; console.log(JSON.stringify(areas.flatMap((a) => a.modules.map((m) => [a.id, m.id, m.title, m.topics.length]))))"], check=True, capture_output=True, text=True)
        self.abrir("#/estudar", ".chooser")
        for area, modulo, titulo, topicos in json.loads(lido.stdout):
            with self.subTest(f"{area}/{modulo}"):
                self.ir(f"#/estudar/{area}/{modulo}")
                expect(self.pagina.locator(".chapter-title")).to_have_text(titulo)
                expect(self.pagina.locator(".part")).to_have_count(topicos)
                self.assertEqual(self.pagina.locator(".figure-error, .katex-error").count(), 0)
                self.texto_inteiro(".parts")
                sobra = self.pagina.evaluate("(() => { const a = document.querySelector('.article'); return a.scrollWidth - a.clientWidth })()")
                self.assertLessEqual(sobra, 0)

    def topo(self, topico):
        return self.pagina.evaluate("(id) => Math.round(document.getElementById(`parte-${id}`).getBoundingClientRect().top - document.querySelector('.article').getBoundingClientRect().top)", topico)

    def test_topico_escolhido_fica_no_topo_e_no_endereco(self):
        for largura in (1366, 900, 390):
            with self.subTest(largura):
                self.pagina.set_viewport_size({"width": largura, "height": 780})
                self.abrir("#/estudar/matematica/derivadas", ".part")
                if largura <= 1080:
                    self.pagina.locator(".index .here summary").click()
                atalho = self.pagina.locator(".index .here button").nth(2)
                atalho.click()
                expect(atalho).to_have_attribute("aria-current", "true")
                self.pagina.wait_for_timeout(1500)
                self.assertAlmostEqual(self.topo("regras-de-derivacao"), 28, delta=2)
                self.assertTrue(self.pagina.url.endswith("#/estudar/matematica/derivadas/regras-de-derivacao"))
                self.pagina.locator(".neighbors .next").click()
                expect(self.pagina.locator(".chapter-title")).to_have_text("Aplicações das derivadas")
                self.assertEqual(self.pagina.locator(".article").evaluate("(a) => a.scrollTop"), 0)
                self.pagina.go_back()
                expect(self.pagina.locator(".chapter-title")).to_have_text("Limites e derivadas")
                self.assertAlmostEqual(self.topo("regras-de-derivacao"), 28, delta=2)

    def test_aula_que_nao_carrega_mostra_saida(self):
        self.pagina.route("**/content/quimica/ph.js", lambda rota: rota.abort())
        self.abrir("#/estudar/quimica/ph", ".chooser")
        self.assertIn("Esta aula não abriu", self.pagina.locator(".article").inner_text())
        self.pagina.unroute("**/content/quimica/ph.js")
        self.pagina.get_by_role("button", name="Escolher outra aula").click()
        self.pagina.wait_for_selector(".modules .module")
        self.problemas = [erro for erro in self.problemas if "ERR_FAILED" not in erro]

    def test_arquivo_que_falta_mostra_saida_em_vez_de_carregar_sem_fim(self):
        self.celular()
        casos = (
            ("**/js/engine/space.js", lambda rota: rota.abort(), "um arquivo do Eixo não chegou"),
            ("**/js/core/host.js", lambda rota: rota.fulfill(content_type="text/javascript", body="export const canPop = false;"), "host.js"),
            ("**/vendor/katex/katex.min.js", lambda rota: rota.abort(), "um arquivo do Eixo não chegou"),
            ("**/css/estilo.css", lambda rota: rota.fulfill(status=404, body="nada"), "um arquivo do Eixo não chegou"),
        )
        for endereco, resposta, detalhe in casos:
            with self.subTest(endereco):
                self.pagina.route(endereco, resposta)
                self.pagina.goto("about:blank")
                self.pagina.goto(self.endereco, wait_until="commit")
                expect(self.pagina.locator(".failure h1")).to_have_text("O Eixo não abriu")
                self.assertIn(detalhe, self.pagina.locator(".failure p").inner_text())
                expect(self.pagina.locator("#abertura")).to_be_hidden()
                self.pagina.wait_for_timeout(2500)
                self.assertEqual(self.pagina.locator("#tela > *").count(), 1, "a abertura para depois do aviso")
                self.pagina.unroute(endereco)
                self.pagina.get_by_role("button", name="Tentar de novo").tap()
                self.pagina.wait_for_selector("#abertura", state="detached")
                expect(self.pagina.locator(".lab")).to_be_visible()
        self.problemas = [erro for erro in self.problemas if not re.search("ERR_FAILED|404|does not provide an export", erro)]

    def test_abertura_demorada_oferece_tentar_de_novo(self):
        presos = []
        self.pagina.clock.install()
        self.pagina.route("**/js/engine/space.js", lambda rota: presos.append(rota))
        self.pagina.goto(self.endereco, wait_until="commit")
        self.pagina.wait_for_selector("#abertura img")
        self.assertEqual(self.pagina.locator(".demora").count(), 0)
        self.pagina.clock.fast_forward(13000)
        expect(self.pagina.locator(".demora")).to_contain_text("demorando para abrir")
        expect(self.pagina.locator(".demora").get_by_role("button", name="Tentar de novo")).to_be_visible()
        presos[0].continue_()
        self.pagina.wait_for_selector("#abertura", state="detached")
        expect(self.pagina.locator(".lab")).to_be_visible()

    def test_abre_mesmo_com_a_pagina_em_segundo_plano_ou_sem_resposta_das_fontes(self):
        for preparo in ("window.requestAnimationFrame = () => 0", "Object.defineProperty(document.fonts, 'ready', { get: () => new Promise(() => {}) })"):
            with self.subTest(preparo):
                contexto = self.navegador.new_context(viewport={"width": 1280, "height": 720})
                self.addCleanup(contexto.close)
                pagina = self.vigiar(contexto.new_page())
                pagina.add_init_script(preparo)
                pagina.goto(self.endereco, wait_until="commit")
                pagina.wait_for_selector("#abertura", state="detached", timeout=10000)
                expect(pagina.locator(".side-right h1")).to_have_text("Ondulação que se espalha")

    def test_navegador_antigo_recebe_o_aviso(self):
        self.pagina.add_init_script("delete HTMLScriptElement.prototype.noModule")
        self.pagina.goto(self.endereco, wait_until="commit")
        expect(self.pagina.locator(".failure p")).to_contain_text("não abre módulos")
        self.pagina.wait_for_timeout(2500)
        self.assertEqual(self.pagina.locator("#tela > *").count(), 1)

    def test_simulacao_que_nao_carrega_mostra_saida_e_o_voltar_recupera(self):
        self.pagina.route("**/js/sims/mechanics.js", lambda rota: rota.abort())
        self.abrir("#/laboratorio", ".lab")
        self.pagina.locator(".side-left").get_by_role("button", name="Pêndulo duplo").click()
        expect(self.pagina.locator(".failure h1")).to_have_text("Esta parte do Eixo não abriu")
        expect(self.pagina.get_by_role("button", name="Tentar de novo")).to_be_visible()
        self.pagina.go_back()
        expect(self.pagina.locator(".side-right h1")).to_have_text("Ondulação que se espalha")
        self.assertEqual(self.pagina.locator("#tela > *").count(), 1)
        self.assertTrue(self.aguardar(lambda: len(self.pagina.locator("#palco").screenshot()) > 20000), "a cena volta")
        self.problemas = [erro for erro in self.problemas if "ERR_FAILED" not in erro]

    def test_exercicios_que_nao_carregam_mostram_saida(self):
        self.pagina.route("**/content/quimica/ph.js", lambda rota: rota.abort())
        self.abrir("#/exercicios/quimica", ".practice-card")
        expect(self.pagina.locator(".practice-card")).to_contain_text("Os exercícios não abriram")
        self.assertIn("Nenhum exercício feito ainda", self.pagina.locator(".progress").inner_text())
        self.pagina.locator(".choices").first.get_by_role("button", name="Física").click()
        self.pagina.wait_for_selector(".exercise")
        self.problemas = [erro for erro in self.problemas if "ERR_FAILED" not in erro]

    def test_cena_volta_quando_o_navegador_devolve_a_placa_de_video(self):
        self.celular()
        self.abrir("#/laboratorio/toro", ".lab")
        foto = lambda: len(self.pagina.locator("#palco").screenshot())
        cheia = foto()
        self.assertGreater(cheia, 20000)
        self.pagina.evaluate("() => { window.perda = document.querySelector('#palco').getContext('webgl2').getExtension('WEBGL_lose_context'); window.perda.loseContext(); }")
        self.assertTrue(self.aguardar(lambda: foto() < cheia / 2), "a cena some junto com a placa de vídeo")
        self.pagina.evaluate("() => window.perda.restoreContext()")
        self.assertTrue(self.aguardar(lambda: foto() > cheia / 2), "a cena volta a ser desenhada")

    def test_exercicio_passo_a_passo(self):
        self.abrir("#/exercicios/fisica/newton", ".exercise")
        cartao = self.pagina.locator(".practice-card")
        for escondido in (".solution-answer", ".marks"):
            self.assertFalse(cartao.locator(escondido).is_visible(), escondido)
        while cartao.get_by_role("button", name=re.compile("passo")).count():
            cartao.get_by_role("button", name=re.compile("passo")).first.click()
        self.assertTrue(cartao.locator(".solution-answer").is_visible())
        cartao.get_by_role("button", name="Errei").click()
        self.assertIn("1 exercício feito, 0% de acerto", self.pagina.locator(".progress").inner_text())
        self.pagina.reload()
        self.pagina.wait_for_selector("#abertura", state="detached")
        self.pagina.get_by_role("button", name="Errei", exact=True).first.click()
        expect(self.pagina.locator(".practice-head span")).to_have_text("1 de 1")
        zerar = self.pagina.locator(".practice-foot button")
        zerar.click()
        zerar.click()
        expect(self.pagina.locator(".empty")).to_be_visible()

    def test_marcar_topico_estudado(self):
        self.abrir("#/estudar/quimica/materia", ".studied")
        self.pagina.locator(".studied").first.click()
        self.ir("#/estudar/quimica")
        expect(self.pagina.locator(".module").first).to_contain_text("1 de 4 tópicos estudados")

    def test_calculadora_recusa_valor_invalido(self):
        self.abrir("#/estudar/fisica/relatividade", ".calculator")
        conta = self.pagina.locator(".calculator").first
        campo = conta.locator("input").first
        antes = conta.locator(".results").inner_text()
        for valor in ("", "-1", "2", "1e400"):
            campo.fill(valor)
            self.assertEqual(campo.get_attribute("aria-invalid"), "true", valor)
            self.assertEqual(conta.locator(".results").inner_text(), antes)
        campo.fill("0.6")
        self.assertEqual(campo.get_attribute("aria-invalid"), "false")
        self.assertIn("1,25", conta.locator(".results").inner_text())

    def test_busca_por_teclado(self):
        self.abrir("#/estudar", ".chooser")
        self.pagina.keyboard.press("/")
        self.pagina.keyboard.type("pitagoras")
        expect(self.pagina.locator(".search-results li").first).to_contain_text("Pitágoras")
        self.pagina.keyboard.press("Enter")
        self.pagina.wait_for_selector("#parte-teorema-de-pitagoras")
        self.pagina.keyboard.press("Control+k")
        self.pagina.keyboard.type("<img src=x onerror=alert(1)>")
        expect(self.pagina.locator(".search-status")).to_contain_text("Nada com esse nome")

    def test_endereco_estranho_abre_o_laboratorio(self):
        for caminho in ("#/<img src=x onerror=alert(1)>", "#/constructor/x", "#/../../x", "#/laboratorio/__proto__"):
            self.abrir(caminho, ".lab")
            self.assertTrue(self.pagina.locator(".side-right h1").inner_text())
        self.abrir("#/estudar/matematica/nao-existe", ".chooser")

    def test_progresso_estragado_nao_impede_a_abertura(self):
        self.pagina.add_init_script("if (location.protocol === 'http:') for (const chave of ['eixo.estudados', 'eixo.respostas', 'eixo.lugar']) localStorage.setItem(chave, '{\"a\":')")
        self.abrir("#/estudar", ".chooser")
        self.assertEqual(self.pagina.locator(".subject").count(), 5)

    def test_sem_rolagem_lateral(self):
        for largura, altura in ((390, 780), (768, 900), (1366, 768), (1920, 1080)):
            self.pagina.set_viewport_size({"width": largura, "height": altura})
            for caminho in ("#/laboratorio", "#/estudar", "#/estudar/quimica/tabela", "#/exercicios"):
                self.abrir(caminho)
                self.pagina.wait_for_timeout(300)
                sobra = self.pagina.evaluate("Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('.article')].map((a) => a.scrollWidth - a.clientWidth))")
                self.assertLessEqual(sobra, 0, f"{caminho} em {largura}px")

    def test_troca_rapida_de_telas(self):
        self.abrir()
        rotas = ["#/estudar/fisica/ondas", "#/laboratorio/lorenz", "#/exercicios", "#/estudar"]
        for i in range(24):
            self.ir(rotas[i % len(rotas)])
            self.pagina.wait_for_timeout(40)
        self.pagina.wait_for_selector(".chooser")
        self.assertEqual(self.pagina.locator("#tela > .view").count(), 1)
        self.assertEqual(self.pagina.locator("canvas#palco").count(), 0)
        self.ir("#/laboratorio")
        self.pagina.wait_for_selector("canvas#palco")

    def cor(self, nome):
        return self.pagina.evaluate("(nome) => getComputedStyle(document.documentElement).getPropertyValue(nome).trim()", nome)

    def test_tema_e_paleta_mudam_as_figuras_e_ficam_guardados(self):
        self.abrir("#/estudar/matematica/afim-quadratica", ".part .figure")
        foto = lambda: self.pagina.locator(".part canvas").first.screenshot()
        claro = foto()
        self.pagina.get_by_role("button", name="Trocar entre tema claro e escuro").click()
        self.assertEqual(self.cor("--surface"), "#271e1a")
        self.pagina.wait_for_timeout(200)
        escuro = foto()
        self.assertNotEqual(claro, escuro)
        self.pagina.get_by_role("button", name="Paleta de cores").click()
        expect(self.pagina.locator(".menu")).to_have_text("Paleta de cores")
        self.pagina.get_by_role("button", name="Azul e magenta").click()
        self.pagina.keyboard.press("Escape")
        expect(self.pagina.locator(".menu")).to_be_hidden()
        self.assertTrue(self.pagina.url.endswith("afim-quadratica"), "Esc fecha só o menu")
        self.pagina.wait_for_timeout(200)
        self.assertNotEqual(escuro, foto())
        self.pagina.reload()
        self.pagina.wait_for_selector("#abertura", state="detached")
        self.assertEqual(self.pagina.evaluate("({ ...document.documentElement.dataset })"), {"theme": "dark", "palette": "sonda"})
        self.assertEqual(self.cor("--accent"), "#f0679a")

    def test_sem_escolha_segue_o_tema_do_sistema(self):
        self.pagina.emulate_media(color_scheme="dark")
        self.abrir("#/estudar", ".chooser")
        self.assertEqual(self.cor("--surface"), "#271e1a")
        self.pagina.emulate_media(color_scheme="light")
        self.pagina.wait_for_timeout(100)
        self.assertEqual(self.cor("--surface"), "#f1ebe1")

    def test_aparencia_estragada_volta_ao_padrao(self):
        self.pagina.add_init_script("if (location.protocol === 'http:') { localStorage.setItem('eixo.tema', '{'); localStorage.setItem('eixo.paleta', '\"<b>\"'); }")
        self.abrir("#/estudar", ".chooser")
        self.assertEqual(self.pagina.evaluate("({ ...document.documentElement.dataset })"), {"theme": "light"})
        self.pagina.add_init_script("if (location.protocol === 'http:') localStorage.setItem('eixo.paleta', '\"inexistente\"')")
        self.abrir("#/estudar", ".chooser")
        self.assertEqual(self.pagina.evaluate("({ ...document.documentElement.dataset })"), {"theme": "light"})

    def test_paineis_do_laboratorio_em_janela_pequena(self):
        self.pagina.set_viewport_size({"width": 900, "height": 640})
        self.abrir("#/laboratorio", ".lab")
        esquerda, direita = self.pagina.locator(".side-left"), self.pagina.locator(".side-right")
        expect(esquerda).to_be_hidden()
        self.pagina.get_by_role("button", name="Mostrar ou esconder as simulações").click()
        expect(esquerda).to_be_visible()
        esquerda.get_by_role("button", name="Toro").click()
        expect(esquerda).to_be_hidden()
        self.pagina.get_by_role("button", name="Mostrar ou esconder os ajustes").click()
        expect(direita.locator("h1")).to_have_text("Toro")
        self.pagina.keyboard.press("Escape")
        expect(direita).to_be_hidden()
        self.pagina.get_by_role("button", name="Mostrar ou esconder os ajustes").click()
        self.pagina.locator("#palco").click(position={"x": 60, "y": 60})
        expect(direita).to_be_hidden()

    def test_celular_tem_as_abas_embaixo_e_botoes_para_o_dedo(self):
        self.celular()
        self.abrir()
        abas = self.caixa(".tabs")
        self.assertEqual((abas["x"], abas["width"], abas["y"] + abas["height"]), (0, 390, 844))
        self.assertGreaterEqual(self.caixa(".tabs button")["height"], 48)
        self.assertLessEqual(self.caixa(".statusbar")["y"] + self.caixa(".statusbar")["height"], abas["y"])
        for aba, espera, caminhos in (("Estudar", ".chooser", ("", "/fisica/relatividade", "/quimica/tabela")), ("Exercícios", ".exercise", ("",)), ("Laboratório", ".lab", ("",))):
            self.pagina.locator(".tabs").get_by_role("button", name=aba).tap()
            self.pagina.wait_for_selector(espera)
            for caminho in caminhos:
                if caminho:
                    self.ir(self.pagina.evaluate("location.hash") + caminho)
                    self.pagina.wait_for_selector(".part")
                self.pagina.wait_for_timeout(300)
                with self.subTest(f"{aba}{caminho}"):
                    self.conferir_celular()

    def test_celular_abre_os_paineis_do_laboratorio_por_cima_da_cena(self):
        for largura, altura in ((390, 844), (360, 640), (320, 568)):
            with self.subTest(largura):
                self.celular(largura, altura)
                self.abrir("#/laboratorio/toro", ".lab")
                barra = self.caixa(".toolbar")
                self.assertGreaterEqual(barra["x"], 0)
                self.assertLessEqual(barra["x"] + barra["width"], largura)
                for botao, painel in (("Mostrar ou esconder as simulações", ".side-left"), ("Mostrar ou esconder os ajustes", ".side-right")):
                    self.pagina.get_by_role("button", name=botao).tap()
                    expect(self.pagina.locator(painel)).to_be_visible()
                    self.pagina.wait_for_timeout(300)
                    folha = self.caixa(painel)
                    self.assertGreaterEqual(folha["x"], 0)
                    self.assertLessEqual(folha["x"] + folha["width"], largura)
                    self.assertGreaterEqual(folha["y"], self.caixa(".topbar")["height"])
                    self.assertLessEqual(folha["y"] + folha["height"], barra["y"])
                expect(self.pagina.locator(".side-left")).to_be_hidden()
                self.assertLessEqual(self.caixa("#palco")["y"] + self.caixa("#palco")["height"], folha["y"], "a cena fica à vista")
                ajuste = self.pagina.get_by_role("slider", name="Raio do tubo").bounding_box()
                self.assertLessEqual(ajuste["y"], folha["y"] + folha["height"], "o ajuste aparece sem rolar")
                self.pagina.locator("#palco").tap(position={"x": 40, "y": 4})
                expect(self.pagina.locator(".side-right")).to_be_hidden()
                self.pagina.get_by_role("button", name="Mostrar ou esconder as simulações").tap()
                self.pagina.locator(".side-left").get_by_role("button", name="Atrator de Lorenz").tap()
                expect(self.pagina.locator(".statusbar strong")).to_have_text("Atrator de Lorenz")
                expect(self.pagina.locator(".side-left")).to_be_hidden()
                self.pagina.get_by_role("button", name="Esconder a interface (H)").tap()
                self.assertEqual(self.caixa("#palco")["height"], altura)
                self.pagina.get_by_role("button", name="Mostrar a interface").tap()
                expect(self.pagina.locator(".tabs")).to_be_visible()

    def test_celular_busca_em_tela_cheia_e_conta_sem_as_abas(self):
        self.celular(360, 640)
        self.abrir("#/estudar/fisica/relatividade", ".calculator")
        self.pagina.get_by_role("button", name="Buscar").tap()
        self.pagina.keyboard.type("deriv")
        expect(self.pagina.locator(".search-results li").first).to_contain_text("Derivadas")
        self.assertEqual(self.caixa(".search"), {"x": 0, "y": 0, "width": 360, "height": 640})
        resultado = self.caixa(".search-results button")
        self.assertLessEqual(resultado["x"] + resultado["width"], 360)
        self.pagina.get_by_role("button", name="Fechar a busca").tap()
        campo = self.pagina.locator(".calculator input").first
        campo.tap()
        expect(self.pagina.locator(".tabs")).to_be_hidden()
        self.assertGreaterEqual(float(campo.evaluate("(no) => getComputedStyle(no).fontSize.replace('px', '')")), 16)
        self.pagina.locator(".chapter-title").tap()
        expect(self.pagina.locator(".tabs")).to_be_visible()

    def test_celular_filtros_recolhidos_e_exercicio_na_primeira_tela(self):
        self.celular()
        self.abrir("#/exercicios", ".exercise")
        filtros, materias = self.pagina.locator(".filters summary"), self.pagina.locator(".choices").first
        expect(materias).to_be_hidden()
        cartao = self.caixa(".exercise")
        self.assertLessEqual(cartao["y"] + cartao["height"], self.caixa(".tabs")["y"])
        filtros.tap()
        materias.get_by_role("button", name="Física").tap()
        self.pagina.get_by_label("Nível").select_option("avancado")
        expect(filtros).to_have_text("FiltrosFísica, Avançado")
        self.conferir_celular()
        filtros.tap()
        self.pagina.get_by_role("button", name="Ver o primeiro passo").tap()
        self.pagina.locator(".article").evaluate("(a) => a.scrollTo(0, a.scrollHeight)")
        self.pagina.get_by_role("button", name="Próximo", exact=True).tap()
        expect(self.pagina.locator(".practice-head span")).to_contain_text("2 de")
        self.assertGreaterEqual(self.caixa(".practice-head")["y"], self.caixa(".article")["y"])
        self.pagina.set_viewport_size({"width": 1280, "height": 720})
        expect(filtros).to_be_hidden()
        expect(materias).to_be_visible()

    def test_celular_todos_os_modulos_cabem_na_tela(self):
        self.celular(360, 740)
        self.abrir("#/estudar", ".chooser")
        modulos = self.pagina.evaluate("import('./js/content/index.js').then(({ areas }) => areas.flatMap((a) => a.modules.map((m) => [`#/estudar/${a.id}/${m.id}`, m.title])))")
        self.assertTrue(modulos)
        for caminho, titulo in modulos:
            with self.subTest(caminho):
                self.ir(caminho)
                expect(self.pagina.locator(".chapter-title")).to_have_text(titulo)
                self.conferir_celular()

    def test_navegador_sem_popover_abre_sem_o_menu_de_paletas(self):
        self.celular()
        self.pagina.add_init_script("delete HTMLElement.prototype.popover")
        self.abrir()
        self.assertEqual(self.pagina.locator(".menu").count(), 0)
        self.assertEqual(self.pagina.get_by_role("button", name="Paleta de cores").count(), 0)
        self.pagina.keyboard.press("h")
        expect(self.pagina.locator(".lab.clean")).to_have_count(1)
        self.pagina.keyboard.press("Escape")
        expect(self.pagina.locator(".lab.clean")).to_have_count(0)

    def test_esconder_a_interface_com_os_paineis_fechados(self):
        self.abrir("#/laboratorio/toro", ".lab")
        for painel in ("Mostrar ou esconder as simulações", "Mostrar ou esconder os ajustes"):
            self.pagina.get_by_role("button", name=painel).click()
        self.pagina.keyboard.press("h")
        self.assertEqual(self.caixa("#palco"), {"x": 0, "y": 0, "width": 1280, "height": 720})
        self.pagina.get_by_role("button", name="Mostrar a interface").click()
        expect(self.pagina.locator(".toolbar")).to_be_visible()

    def test_celular_deitado_mantem_as_abas_no_alto(self):
        self.celular()
        self.abrir("#/laboratorio/revolucao", ".lab")
        self.assertLessEqual(self.caixa("#palco")["y"] + self.caixa("#palco")["height"], self.caixa(".toolbar")["y"])
        self.pagina.set_viewport_size({"width": 844, "height": 390})
        self.pagina.wait_for_timeout(300)
        self.conferir_celular()
        self.assertEqual(self.caixa(".tabs")["y"], 0)
        self.assertLessEqual(self.caixa(".topbar")["height"], 46)
        self.assertLessEqual(self.caixa("#palco")["y"] + self.caixa("#palco")["height"], self.caixa(".toolbar")["y"])
        self.pagina.get_by_role("button", name="Mostrar ou esconder os ajustes").tap()
        folha, barra = self.caixa(".side-right"), self.caixa(".toolbar")
        self.assertGreaterEqual(folha["height"], 200)
        self.assertLessEqual(folha["y"] + folha["height"], barra["y"])

    def test_celular_baixo_troca_de_cena_com_os_ajustes_abertos(self):
        self.celular(640, 360)
        self.abrir("#/laboratorio/platao", ".lab")
        ajustes = self.pagina.get_by_role("button", name="Mostrar ou esconder os ajustes")
        ajustes.tap()
        self.assertEqual(self.pagina.locator("#palco").evaluate("(cena) => cena.clientHeight"), 0)
        self.pagina.get_by_role("button", name="Próxima simulação (→)").tap()
        expect(self.pagina.locator(".statusbar strong")).to_have_text("Toro")
        ajustes.tap()
        self.assertTrue(self.aguardar(lambda: len(self.pagina.locator("#palco").screenshot()) > 20000), "a cena aparece")

    @unittest.skipUnless(shutil.which("node"), "precisa do Node.js para montar o site")
    def test_site_publicado_abre_com_os_arquivos_da_pasta_da_versao(self):
        pasta = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, pasta, True)
        subprocess.run(["node", str(RAIZ / "scripts/montar-site.mjs"), pasta], check=True, capture_output=True)
        versao = next(item.name for item in Path(pasta).iterdir() if item.is_dir())
        servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=pasta))
        threading.Thread(target=servidor.serve_forever, daemon=True).start()
        self.addCleanup(servidor.server_close)
        self.addCleanup(servidor.shutdown)
        site = f"http://127.0.0.1:{servidor.server_port}/"
        self.celular()
        self.pagina.goto(site + "#/estudar/fisica/ondas")
        self.pagina.wait_for_selector("#abertura", state="detached")
        self.pagina.wait_for_selector(".part .figure")
        self.pagina.locator(".tabs").get_by_role("button", name="Laboratório").tap()
        self.pagina.wait_for_selector(".lab")
        self.pagina.get_by_role("button", name="Mostrar ou esconder as simulações").tap()
        self.pagina.locator(".side-left").get_by_role("button", name="Pêndulo duplo").tap()
        expect(self.pagina.locator(".statusbar strong")).to_have_text("Pêndulo duplo")
        self.assertGreater(self.pagina.locator(".brand img").evaluate("(logo) => logo.naturalWidth"), 0)
        pedidos = [url[len(site):].split("#")[0] for url in self.pedidos if url.startswith(site)]
        self.assertGreater(len(pedidos), 50)
        self.assertEqual([pedido for pedido in pedidos if pedido not in ("", "js/vigia.js") and not pedido.startswith(versao + "/")], [])
        self.assertEqual([url for url in self.pedidos if not url.startswith((site, "data:"))], [])
        self.pedidos = []


if __name__ == "__main__":
    unittest.main()
