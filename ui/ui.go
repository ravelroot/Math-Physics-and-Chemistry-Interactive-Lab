package ui

import (
	"embed"
	"net/http"
	"path"
	"strings"
)

//go:embed index.html css js fonts/*.woff2 img/*.svg vendor/katex/*.js vendor/katex/*.css vendor/katex/fonts
var files embed.FS

const Policy = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"

var types = map[string]string{
	".html":  "text/html; charset=utf-8",
	".css":   "text/css; charset=utf-8",
	".js":    "text/javascript; charset=utf-8",
	".svg":   "image/svg+xml",
	".woff2": "font/woff2",
}

func Load(address string) (content []byte, contentType string, found bool) {
	name := strings.TrimPrefix(path.Clean("/"+address), "/")
	if name == "" {
		name = "index.html"
	}
	contentType, known := types[path.Ext(name)]
	if !known {
		return nil, "", false
	}
	content, err := files.ReadFile(name)
	return content, contentType, err == nil
}

func Handler() http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			http.Error(w, "método não aceito", http.StatusMethodNotAllowed)
			return
		}
		content, contentType, found := Load(r.URL.Path)
		if !found {
			http.NotFound(w, r)
			return
		}
		header := w.Header()
		header.Set("Content-Type", contentType)
		header.Set("Content-Security-Policy", Policy)
		header.Set("X-Content-Type-Options", "nosniff")
		header.Set("Referrer-Policy", "no-referrer")
		header.Set("Cache-Control", "no-store")
		_, _ = w.Write(content)
	})
}
