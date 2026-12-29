import json
import shutil
import sqlite3
import subprocess
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ESQUEMA = (RAIZ / "docs" / "banco" / "esquema.sql").read_text(encoding="utf-8")


def codigo(n):
    return f"00000000-0000-7000-8000-{n:012d}"


def carregar(banco, conteudo):
    banco.executemany("INSERT INTO areas VALUES (?, ?, ?, ?, ?)", [(a["id"], i, a["name"], a["short"], a["lead"]) for i, a in enumerate(conteudo["areas"])])
    for i, aula in enumerate(conteudo["lessons"]):
        modulo = f"{aula['area']}/{aula['id']}"
        banco.execute("INSERT INTO modules VALUES (?, ?, ?, ?, ?, ?)", (modulo, aula["area"], i, aula["level"], aula["title"], aula["lead"]))
        for j, topico in enumerate(aula["topics"]):
            chave = f"{modulo}/{topico['id']}"
            banco.execute("INSERT INTO topics VALUES (?, ?, ?, ?, ?, ?)", (chave, modulo, j, topico["title"], "\n".join(topico["words"]), topico["everyday"] or None))
            banco.executemany("INSERT INTO formulas VALUES (?, ?, ?)", [(chave, k, tex) for k, tex in enumerate(topico["formulas"])])
            banco.executemany("INSERT INTO figures VALUES (?, ?, ?, ?)", [(chave, k, f["kind"], f.get("source") or json.dumps(f["args"], ensure_ascii=False)) for k, f in enumerate(topico["figures"])])
            banco.executemany("INSERT INTO calculators VALUES (?, ?, ?, ?)", [(chave, k, c["title"], json.dumps(c, ensure_ascii=False)) for k, c in enumerate(topico["calculators"])])
            for k, exercicio in enumerate(topico["exercises"]):
                banco.execute("INSERT INTO exercises VALUES (?, ?, ?, ?, ?)", (f"{chave}/{k}", chave, k, exercicio["question"], exercicio["answer"]))
                banco.executemany("INSERT INTO exercise_steps VALUES (?, ?, ?, ?)", [(f"{chave}/{k}", n, passo["text"], passo["formula"] or None) for n, passo in enumerate(exercicio["steps"])])
    banco.executemany("INSERT INTO scenes VALUES (?, ?, ?, ?, ?, ?, ?)", [(c["id"], c["lesson"], i, c["name"], c["note"], "simulacao" if c.get("sim") else "cena", c.get("sim") or c["source"]) for i, c in enumerate(conteudo["scenes"])])


@unittest.skipUnless(shutil.which("node"), "precisa do Node.js para ler o conteúdo")
class Banco(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.conteudo = json.loads(subprocess.run(["node", str(RAIZ / "scripts" / "exportar-conteudo.mjs")], check=True, capture_output=True).stdout)
        cls.modelo = sqlite3.connect(":memory:")
        cls.modelo.executescript(ESQUEMA)
        with cls.modelo:
            carregar(cls.modelo, cls.conteudo)

    @classmethod
    def tearDownClass(cls):
        cls.modelo.close()

    def setUp(self):
        self.banco = sqlite3.connect(":memory:")
        self.modelo.backup(self.banco)
        self.banco.execute("PRAGMA foreign_keys = ON")
        self.topico = "matematica/numeros/conjuntos-numericos"
        self.banco.execute("INSERT INTO profiles VALUES (?, 'Principal', 1, 1)", (codigo(1),))

    def tearDown(self):
        self.banco.close()

    def contar(self, tabela):
        return self.banco.execute(f"SELECT count(*) FROM {tabela}").fetchone()[0]

    def recusa(self, comando, valores=()):
        with self.assertRaises(sqlite3.IntegrityError, msg=f"{comando} {valores}"):
            self.banco.execute(comando, valores)

    def test_todo_o_conteudo_cabe_no_esquema(self):
        aulas = self.conteudo["lessons"]
        self.assertEqual(self.contar("modules"), len(aulas))
        self.assertEqual(self.contar("topics"), sum(len(a["topics"]) for a in aulas))
        self.assertEqual(self.contar("exercises"), sum(len(t["exercises"]) for a in aulas for t in a["topics"]))
        self.assertEqual(self.contar("scenes"), len(self.conteudo["scenes"]))
        self.assertEqual(self.banco.execute("PRAGMA foreign_key_check").fetchall(), [])

    def test_busca_ignora_acentos(self):
        achados = [linha[0] for linha in self.banco.execute("SELECT topic_id FROM topic_search WHERE topic_search MATCH ? ORDER BY rank LIMIT 5", ("pitagoras",))]
        self.assertIn("geometria/semelhanca/teorema-de-pitagoras", achados)

    def test_busca_acompanha_mudancas(self):
        self.banco.execute("UPDATE topics SET title = 'Palavraunica' WHERE id = ?", (self.topico,))
        self.assertEqual(self.banco.execute("SELECT topic_id FROM topic_search WHERE topic_search MATCH 'palavraunica'").fetchall(), [(self.topico,)])
        self.banco.execute("DELETE FROM topics WHERE id = ?", (self.topico,))
        self.assertEqual(self.banco.execute("SELECT topic_id FROM topic_search WHERE topic_search MATCH 'palavraunica'").fetchall(), [])

    def test_apagar_o_perfil_apaga_tudo_dele(self):
        self.banco.execute("INSERT INTO topic_progress VALUES (?, ?, 5)", (codigo(1), self.topico))
        self.banco.execute("INSERT INTO bookmarks VALUES (?, ?, 'rever', 5)", (codigo(1), self.topico))
        self.banco.execute("INSERT INTO attempts VALUES (?, ?, ?, 1, 5)", (codigo(2), codigo(1), f"{self.topico}/0"))
        self.banco.execute("INSERT INTO settings VALUES (?, 'velocidade', '1.5')", (codigo(1),))
        self.banco.execute("DELETE FROM profiles WHERE id = ?", (codigo(1),))
        for tabela in ("topic_progress", "bookmarks", "attempts", "settings"):
            self.assertEqual(self.contar(tabela), 0, tabela)
        self.assertGreater(self.contar("topics"), 0)

    def test_valores_errados_sao_recusados(self):
        self.recusa("INSERT INTO modules VALUES ('matematica/novo', 'matematica', 999, 'facil', 'Novo', 'Texto')")
        self.recusa("INSERT INTO modules VALUES ('Novo', 'matematica', 999, 'basico', 'Novo', 'Texto')")
        self.recusa("INSERT INTO modules VALUES ('musica/novo', 'musica', 999, 'basico', 'Novo', 'Texto')")
        self.recusa("INSERT INTO attempts VALUES (?, ?, ?, 2, 5)", (codigo(3), codigo(1), f"{self.topico}/0"))
        self.recusa("INSERT INTO attempts VALUES (?, ?, 'nada', 1, 5)", (codigo(3), codigo(1)))
        self.recusa("INSERT INTO settings VALUES (?, 'velocidade', 'sem aspas')", (codigo(1),))
        self.recusa("INSERT INTO profiles VALUES ('curto', 'Nome', 1, 1)")
        self.recusa("INSERT INTO content_releases VALUES ('1.0.0', 'abc', 1)")
        self.recusa("DELETE FROM modules WHERE id = 'fisica/caos'")

    def test_progresso_por_modulo(self):
        self.banco.execute("INSERT INTO topic_progress VALUES (?, ?, 5)", (codigo(1), self.topico))
        linha = self.banco.execute("""
            SELECT count(t.id), count(p.topic_id) FROM topics t
            LEFT JOIN topic_progress p ON p.topic_id = t.id AND p.profile_id = ?
            WHERE t.module_id = 'matematica/numeros'""", (codigo(1),)).fetchone()
        self.assertEqual(linha, (5, 1))

    def test_consultas_usam_os_indices(self):
        for consulta, indice in (
            ("SELECT id FROM modules WHERE area_id = 'fisica' AND level = 'basico' ORDER BY position", "modules_level"),
            ("SELECT id FROM attempts WHERE profile_id = 'x' ORDER BY answered_at DESC LIMIT 50", "attempts_recent"),
            ("SELECT correct FROM attempts WHERE exercise_id = 'x' AND profile_id = 'y' ORDER BY answered_at DESC LIMIT 1", "attempts_exercise"),
        ):
            plano = " ".join(linha[3] for linha in self.banco.execute(f"EXPLAIN QUERY PLAN {consulta}"))
            self.assertIn(indice, plano)
            self.assertNotIn("TEMP B-TREE", plano)


if __name__ == "__main__":
    unittest.main()
