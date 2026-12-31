package ui

import (
	"io/fs"
	"net/http"
	"net/http/httptest"
	"path"
	"regexp"
	"slices"
	"strings"
	"testing"
)

var namespaces = []string{"http://www.w3.org/2000/svg", "http://www.w3.org/1998/Math/MathML", "http://c2pa.org/manifest"}

func TestLoad(t *testing.T) {
	for address, want := range map[string]string{
		"/":                          "text/html; charset=utf-8",
		"/js/main.js":                "text/javascript; charset=utf-8",
		"/js/vigia.js":               "text/javascript; charset=utf-8",
		"/css/estilo.css":            "text/css; charset=utf-8",
		"/img/logo.svg":              "image/svg+xml",
		"/img/icone.svg":             "image/svg+xml",
		"/js/content/lab.js":         "text/javascript; charset=utf-8",
		"/vendor/katex/katex.min.js": "text/javascript; charset=utf-8",
		"/fonts/inter.woff2":         "font/woff2",
		"/vendor/katex/../katex/../../js/main.js": "text/javascript; charset=utf-8",
	} {
		if content, kind, ok := Load(address); !ok || kind != want || len(content) == 0 {
			t.Errorf("%s: %s %v", address, kind, ok)
		}
	}
	for _, address := range []string{"/../go.mod", "/ui.go", "/js", "/nada.js", "/fonts/OFL-Inter.txt", "/vendor/katex/LICENSE"} {
		if _, _, ok := Load(address); ok {
			t.Errorf("%s não deveria ser servido", address)
		}
	}
}

func TestHandler(t *testing.T) {
	server := httptest.NewServer(Handler())
	defer server.Close()
	response, err := http.Get(server.URL + "/")
	if err != nil {
		t.Fatal(err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK || response.Header.Get("Content-Security-Policy") != Policy {
		t.Errorf("resposta sem a política esperada: %d", response.StatusCode)
	}
	sent, err := http.Post(server.URL+"/", "text/plain", strings.NewReader("x"))
	if err != nil {
		t.Fatal(err)
	}
	defer sent.Body.Close()
	if sent.StatusCode != http.StatusMethodNotAllowed {
		t.Errorf("POST aceito: %d", sent.StatusCode)
	}
}

func TestInterfaceStaysLocalAndSafe(t *testing.T) {
	unsafe := regexp.MustCompile(`innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function|XMLHttpRequest|\bfetch\(|WebSocket|sendBeacon`)
	remote := regexp.MustCompile(`https?://[^\s"'` + "`" + `)]+`)
	walk(t, func(name string, raw []byte) {
		if strings.HasPrefix(name, "vendor/") {
			return
		}
		if found := unsafe.Find(raw); found != nil {
			t.Errorf("%s usa %s", name, found)
		}
		for _, link := range remote.FindAllString(string(raw), -1) {
			if !slices.Contains(namespaces, link) {
				t.Errorf("%s aponta para %s", name, link)
			}
		}
	})
}

func TestImportsExist(t *testing.T) {
	imports := regexp.MustCompile(`(?:from|import)\s*\(?"(\.[^"]+)"`)
	walk(t, func(name string, raw []byte) {
		if path.Ext(name) != ".js" || strings.HasPrefix(name, "vendor/") {
			return
		}
		for _, found := range imports.FindAllStringSubmatch(string(raw), -1) {
			target := path.Join(path.Dir(name), found[1])
			if _, err := files.ReadFile(target); err != nil {
				t.Errorf("%s importa %s, que não existe", name, target)
			}
		}
	})
}

func walk(t *testing.T, visit func(name string, raw []byte)) {
	t.Helper()
	err := fs.WalkDir(files, ".", func(name string, entry fs.DirEntry, err error) error {
		if err != nil || entry.IsDir() || path.Ext(name) == ".woff2" {
			return err
		}
		raw, err := files.ReadFile(name)
		if err == nil {
			visit(name, raw)
		}
		return err
	})
	if err != nil {
		t.Fatal(err)
	}
}
