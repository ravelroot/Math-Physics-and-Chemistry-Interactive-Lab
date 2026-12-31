package main

import (
	"errors"
	"log/slog"
	"os"
	"path/filepath"

	"eixo/internal/platform"
	"eixo/internal/shell"
)

var version = "1.2.0"

const maxLogBytes = 1 << 20

func main() {
	release, first := platform.AcquireInstance()
	if !first {
		platform.FocusWindow(shell.ClassName)
		return
	}
	defer release()
	dir, file, err := prepare()
	if err != nil {
		platform.Inform("Eixo", "O Eixo não conseguiu criar a pasta de dados.\n\n"+err.Error())
		return
	}
	defer file.Close()
	if err := run(dir); err != nil {
		slog.Error("o Eixo não abriu", "erro", err)
		text := "O Eixo não conseguiu abrir.\n\n" + err.Error()
		if errors.Is(err, shell.ErrRuntimeMissing) {
			text = "O Eixo precisa do WebView2, um componente gratuito da Microsoft que já vem no Windows 11 e na maioria dos Windows 10.\n\nBaixe o \"Evergreen Bootstrapper\" em developer.microsoft.com/microsoft-edge/webview2, instale e abra o Eixo de novo."
		}
		platform.Inform("Eixo", text)
	}
}

func prepare() (string, *os.File, error) {
	dir, err := platform.DataDir()
	if err != nil {
		return "", nil, err
	}
	path := filepath.Join(dir, "eixo.log")
	if info, err := os.Stat(path); err == nil && info.Size() > maxLogBytes {
		_ = os.Rename(path, path+".anterior")
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o600)
	if err != nil {
		return "", nil, err
	}
	slog.SetDefault(slog.New(slog.NewTextHandler(file, nil)))
	return dir, file, nil
}

func run(dir string) error {
	slog.Info("iniciando", "versão", version)
	lookFile := filepath.Join(dir, "aparencia.txt")
	saved, _ := os.ReadFile(lookFile)
	look, _ := shell.ParseLook(string(saved))
	window, err := shell.New(shell.Options{
		DataDir: filepath.Join(dir, "webview"),
		Look:    look,
		OnLook: func(look shell.Look) {
			if err := os.WriteFile(lookFile, []byte(look.String()), 0o600); err != nil {
				slog.Warn("a aparência não foi guardada", "erro", err)
			}
		},
		OnFailure: func(err error) {
			slog.Error("WebView2", "erro", err)
			platform.Inform("Eixo", "A janela do Eixo parou de responder. Abra o programa de novo.\n\n"+err.Error())
		},
	})
	if err != nil {
		return err
	}
	window.Run()
	return nil
}
