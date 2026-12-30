import functools
import html
import http.server
import json
import os
import re
import sqlite3
import subprocess
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

RAIZ = Path(__file__).resolve().parent.parent
FONTE = RAIZ / "docs" / "fonte"
VERSAO = (RAIZ / "VERSION").read_text(encoding="utf-8").strip()
MES = "Dezembro de 2026"
DOCUMENTOS = [
    ("manual.html", "Manual-Eixo.pdf", "Manual técnico", "Instalação, cada tela, a lista completa de módulos e tópicos, as simulações, como escrever uma aula, arquitetura, segurança, publicação no GitHub Pages e solução de problemas."),
    ("banco.html", "Banco-de-Dados-Eixo.pdf", "Arquitetura do banco de dados", "O que o Eixo guarda hoje e a arquitetura sugerida para perfis, histórico de tentativas e turmas: diagrama, todas as tabelas com campos, tipos e chaves, consultas, migração e o caminho para um servidor."),
]
DIAGRAMAS = {
    "diagrama_conteudo": ([["areas", "scenes"], ["modules", "exercises"], ["topics", "exercise_steps"], ["formulas", "figures", "calculators"]], [("areas", "modules"), ("modules", "topics"), ("topics", "formulas"), ("topics", "figures"), ("topics", "calculators"), ("modules", "scenes"), ("topics", "exercises"), ("exercises", "exercise_steps")]),
    "diagrama_pessoas": ([["profiles", "settings"], ["topic_progress", "bookmarks", "attempts"], ["topics", "exercises"]], [("profiles", "topic_progress"), ("profiles", "bookmarks"), ("profiles", "attempts"), ("profiles", "settings"), ("topics", "topic_progress"), ("topics", "bookmarks"), ("exercises", "attempts"), ("topics", "exercises")]),
}
NIVEIS = {"basico": "Básico", "intermediario": "Intermediário", "avancado": "Avançado"}
FORMULAS = "for (const alvo of document.querySelectorAll('[data-tex]')) katex.render(alvo.dataset.tex, alvo, { displayMode: alvo.classList.contains('formula'), throwOnError: true, output: 'html' });"


class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def dividir(corpo):
    partes, nivel, atual = [], 0, ""
    for letra in corpo:
        nivel += (letra == "(") - (letra == ")")
        if letra == "," and not nivel:
            partes.append(atual)
            atual = ""
        else:
            atual += letra
    return [" ".join(parte.split()) for parte in [*partes, atual]]


def tabelas():
    sql = (RAIZ / "docs/banco/esquema.sql").read_text(encoding="utf-8")
    resultado = {}
    for nome, corpo in re.findall(r"CREATE TABLE (\w+) \((.*?)\n\)", sql, re.S):
        campos, chaves = [], set()
        for linha in dividir(corpo):
            if linha.startswith("PRIMARY KEY"):
                chaves = {c.strip() for c in linha[linha.index("(") + 1 : linha.index(")")].split(",")}
            elif not linha.startswith(("CHECK", "FOREIGN KEY", "UNIQUE")):
                campo, tipo, resto = (linha.split(" ", 2) + [""])[:3]
                campos.append((campo, tipo, resto))
        resultado[nome] = [(campo, tipo, resto, campo in chaves or "PRIMARY KEY" in resto) for campo, tipo, resto in campos]
    return resultado


def tabela_html(nome, descricoes, estrutura):
    linhas = []
    for campo, tipo, resto, principal in estrutura[nome]:
        if campo not in descricoes:
            sys.exit(f"campo sem descrição: {nome}.{campo}")
        referencia = re.search(r"REFERENCES (\w+)", resto)
        chave = ["PK"] * principal + ([f"FK {referencia[1]}"] if referencia else []) + ["única"] * ("UNIQUE" in resto)
        obrigatorio = "sim" if principal or "NOT NULL" in resto else "não"
        linhas.append(f"<tr><td><code>{campo}</code></td><td><code>{tipo}</code></td><td>{', '.join(chave)}</td><td>{obrigatorio}</td><td>{descricoes[campo]}</td></tr>")
    return '<table class="campos"><thead><tr><th>Campo</th><th>Tipo</th><th>Chave</th><th>Obrigatório</th><th>O que guarda</th></tr></thead><tbody>' + "".join(linhas) + "</tbody></table>"


def diagrama(estrutura, colunas, ligacoes):
    largura, linha, topo, passo = 196, 13, 25, 250
    posicao, caixas, fim = {}, [], 0
    for coluna, nomes in enumerate(colunas):
        y = 0
        for nome in nomes:
            altura = topo + linha * len(estrutura[nome]) + 6
            posicao[nome] = (coluna * passo, y, altura)
            y += altura + 34
        fim = max(fim, y - 34)
    fios, chegada, saida, margem = [], {}, {}, 8
    for origem, destino in ligacoes:
        (xa, ya, ha), (xb, yb, _) = posicao[origem], posicao[destino]
        if xa == xb:
            meio = xa + largura / 2
            fios.append(f"M{meio} {ya + ha}V{yb}")
            continue
        chegada[destino] = chegada.get(destino, 0) + 1
        saida[origem] = saida.get(origem, 0) + 1
        yi, yo = yb + 12 + 14 * (chegada[destino] - 1), ya + 12 + 12 * (saida[origem] - 1)
        if xb < xa:
            fios.append(f"M{xa} {yo}H{xa - 20}V{yi}H{xb + largura}")
        elif xb - xa == passo:
            fios.append(f"M{xa + largura} {yo}H{xa + largura + 14}V{yi}H{xb}")
        else:
            volta = fim + 16 + 9 * saida[origem]
            margem = max(margem, volta - fim + 10)
            fios.append(f"M{xa + largura} {yo}H{xa + largura + 14 + 7 * saida[origem]}V{volta}H{xb - 12}V{yi}H{xb}")
    for nome, (x, y, altura) in posicao.items():
        caixas.append(f'<rect x="{x}" y="{y}" width="{largura}" height="{altura}" fill="#FAF6EF" stroke="#CDBFAA"/><rect x="{x}" y="{y}" width="{largura}" height="{topo - 5}" fill="#5D1C16"/><text x="{x + 8}" y="{y + 14}" font-size="10.5" font-weight="600" fill="#fff">{nome}</text>')
        for i, (campo, tipo, resto, principal) in enumerate(estrutura[nome]):
            base = y + topo + 7 + i * linha
            selo = " ".join(["PK"] * principal + ["FK"] * ("REFERENCES" in resto))
            caixas.append(f'<text x="{x + 8}" y="{base}" font-size="9.6">{campo}</text><text x="{x + 112}" y="{base}" font-size="8.4" fill="#5C4034">{tipo}</text><text x="{x + largura - 7}" y="{base}" font-size="8.4" text-anchor="end" fill="#5C4034">{selo}</text>')
    tracos = "".join(f'<path d="{fio}" fill="none" stroke="#7A6E46" stroke-width="1.3"/>' for fio in fios)
    return f'<svg viewBox="-4 -4 {passo * (len(colunas) - 1) + largura + 8} {fim + margem}" xmlns="http://www.w3.org/2000/svg">{tracos}{"".join(caixas)}</svg>'


def tabela(titulos, linhas, classe=""):
    cabeca = "".join(f"<th>{titulo}</th>" for titulo in titulos)
    corpo = "".join("<tr>" + "".join(f"<td>{valor}</td>" for valor in linha) + "</tr>" for linha in linhas)
    return f'<table class="{classe}"><thead><tr>{cabeca}</tr></thead><tbody>{corpo}</tbody></table>'


def ler_conteudo():
    comando = ["node", str(RAIZ / "scripts" / "exportar-conteudo.mjs")]
    return json.loads(subprocess.run(comando, check=True, capture_output=True).stdout)


def contar(conteudo, area=None):
    aulas = [aula for aula in conteudo["lessons"] if area in (None, aula["area"])]
    topicos = [topico for aula in aulas for topico in aula["topics"]]
    return {
        "modulos": len(aulas), "topicos": len(topicos),
        "exercicios": sum(len(topico["exercises"]) for topico in topicos),
        "calculadoras": sum(len(topico["calculators"]) for topico in topicos),
        "simulacoes": sum(area in (None, cena["area"]) for cena in conteudo["scenes"]),
    }


def escrito(texto):
    seguro = html.escape(texto)
    seguro = re.sub(r"\$([^$]+)\$", lambda m: f'<span data-tex="{m[1]}"></span>', seguro)
    return re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", seguro)


def resumo(conteudo):
    linhas = [[area["name"], *contar(conteudo, area["id"]).values()] for area in conteudo["areas"]]
    return tabela(["Matéria", "Módulos", "Tópicos", "Exercícios", "Calculadoras", "Simulações"], [*linhas, ["Total", *contar(conteudo).values()]])


def modulos(conteudo):
    blocos = []
    for area in conteudo["areas"]:
        blocos.append(f"<h2>{html.escape(area['name'])}</h2><p>{html.escape(area['lead'])}</p>")
        for nivel, nome in NIVEIS.items():
            aulas = [aula for aula in conteudo["lessons"] if (aula["area"], aula["level"]) == (area["id"], nivel)]
            if aulas:
                linhas = [[html.escape(aula["title"]), "; ".join(html.escape(topico["title"]) for topico in aula["topics"])] for aula in aulas]
                blocos.append(f"<h3>{nome}</h3>" + tabela(["Módulo", "Tópicos"], linhas, "cenarios"))
    return "".join(blocos)


def simulacoes(conteudo):
    blocos = []
    for area in conteudo["areas"]:
        linhas = [[html.escape(cena["name"]) + (" (tempo real)" if cena.get("sim") else ""), escrito(cena["note"])] for cena in conteudo["scenes"] if cena["area"] == area["id"]]
        blocos.append(f"<h2>{html.escape(area['name'])}</h2>" + tabela(["Simulação", "O que mostra"], linhas, "cenarios"))
    return "".join(blocos)


def megabytes(caminho):
    return f"{caminho.stat().st_size / 1e6:.0f}"


def tamanho_do_banco(conteudo):
    sys.path.insert(0, str(RAIZ / "tests"))
    from banco_test import ESQUEMA, carregar

    banco = sqlite3.connect(":memory:")
    banco.executescript(ESQUEMA)
    with banco:
        carregar(banco, conteudo)
    paginas, tamanho = (banco.execute(f"PRAGMA {nome}").fetchone()[0] for nome in ("page_count", "page_size"))
    return f"{paginas * tamanho / 1e6:.1f}".replace(".", ",")


def preencher(arquivo, corpo, conteudo):
    trocas = {f"total_{nome}": f"{valor:,}".replace(",", ".") for nome, valor in contar(conteudo).items()} | {"versao": VERSAO}
    if arquivo == "manual.html":
        trocas |= {"resumo": resumo(conteudo), "modulos": modulos(conteudo), "simulacoes": simulacoes(conteudo), "tamanho": megabytes(RAIZ / f"Eixo-{VERSAO}.exe")}
    else:
        trocas |= {"tamanho_banco": tamanho_do_banco(conteudo)}
    for nome, valor in trocas.items():
        corpo = corpo.replace(f"{{{{{nome}}}}}", valor)
    if arquivo == "manual.html":
        return corpo
    estrutura = tabelas()
    blocos = re.findall(r"<dl data-tabela=\"(\w+)\">(.*?)</dl>", corpo, re.S)
    if faltam := set(estrutura) - {nome for nome, _ in blocos}:
        sys.exit(f"tabelas sem descrição: {faltam}")
    for nome, lista in blocos:
        descricoes = dict(re.findall(r"<dt>(\w+)</dt><dd>(.*?)</dd>", lista, re.S))
        corpo = re.sub(rf"<dl data-tabela=\"{nome}\">.*?</dl>", lambda _: tabela_html(nome, descricoes, estrutura), corpo, flags=re.S)
    for nome, (colunas, ligacoes) in DIAGRAMAS.items():
        corpo = corpo.replace(f"{{{{{nome}}}}}", diagrama(estrutura, colunas, ligacoes))
    return corpo


def montar(arquivo, titulo, resumo, conteudo, paginas):
    itens, capitulo, secao = [], 0, 0

    def numerar(m):
        nonlocal capitulo, secao
        marca, texto = m[1], m[2]
        if marca == "h1":
            capitulo, secao = capitulo + 1, 0
            ancora = f"c{capitulo}"
            itens.append((ancora, f"{capitulo:02d}", texto, "capitulo"))
            return f'<div class="capitulo-inicio" id="{ancora}"><div class="numero">{capitulo:02d}</div><h1>{texto}</h1></div>'
        secao += 1
        ancora = f"c{capitulo}s{secao}"
        itens.append((ancora, f"{capitulo}.{secao}", texto, "secao"))
        return f'<h2 id="{ancora}"><span>{capitulo}.{secao}</span>{texto}</h2>'

    corpo = preencher(arquivo, (FONTE / arquivo).read_text(encoding="utf-8"), conteudo)
    corpo = re.sub(r"<(h1|h2)>(.*?)</\1>", numerar, corpo, flags=re.S)
    sumario = "".join(f'<a class="{tipo}" href="#{a}"><span>{n}</span><span>{t}</span><span>{paginas.get(a, "")}</span></a>' for a, n, t, tipo in itens)
    logo = (RAIZ / "ui/img/logo.svg").read_text(encoding="utf-8")
    return f"""<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Eixo, {html.escape(titulo.lower())}</title><link rel="stylesheet" href="/ui/vendor/katex/katex.min.css"><link rel="stylesheet" href="estilo.css">
<style>:root{{--documento:"{titulo}";--versao:"{VERSAO}"}}</style><script src="/ui/vendor/katex/katex.min.js"></script></head><body>
<section class="capa">{logo}<div class="titulo">Eixo</div><h2>{titulo}</h2><p>{resumo}</p><div class="rodape"><span>Versão {VERSAO}<br>{MES}</span><span>Copyright (©) 2026 Erik Pimenta</span></div></section>
<nav class="sumario"><h1>Sumário</h1>{sumario}</nav>{corpo}</body></html>"""


def imprimir(pagina, endereco, conteudo, destino):
    temporario = FONTE / ".previa.html"
    temporario.write_text(conteudo, encoding="utf-8")
    try:
        pagina.goto(f"{endereco}/docs/fonte/.previa.html", wait_until="networkidle")
        pagina.evaluate(FORMULAS)
        pagina.evaluate("document.fonts.ready")
        quebradas = pagina.evaluate("[...document.images].filter((i) => !i.naturalWidth).map((i) => i.src)")
        if quebradas:
            sys.exit(f"imagens que não abriram: {quebradas}")
        pagina.pdf(path=str(destino), prefer_css_page_size=True, print_background=True, outline=True, tagged=True)
    finally:
        temporario.unlink()


def main():
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silencioso, directory=str(RAIZ)))
    threading.Thread(target=servidor.serve_forever, daemon=True).start()
    endereco = f"http://127.0.0.1:{servidor.server_port}"
    with sync_playwright() as p:
        navegador = p.chromium.launch(executable_path=os.environ.get("NAVEGADOR") or None, chromium_sandbox=False)
        pagina = navegador.new_page()
        conteudo = ler_conteudo()
        for arquivo, saida, titulo, resumo in DOCUMENTOS:
            destino = RAIZ / saida
            imprimir(pagina, endereco, montar(arquivo, titulo, resumo, conteudo, {}), destino)
            leitor = PdfReader(destino)
            paginas = {nome.lstrip("/"): leitor.get_destination_page_number(d) + 1 for nome, d in leitor.named_destinations.items()}
            imprimir(pagina, endereco, montar(arquivo, titulo, resumo, conteudo, paginas), destino)
            (RAIZ / "docs" / saida).write_bytes(destino.read_bytes())
            print(saida, len(PdfReader(destino).pages), "páginas")
        navegador.close()
    servidor.shutdown()


if __name__ == "__main__":
    main()
