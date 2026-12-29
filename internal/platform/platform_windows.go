package platform

import (
	"errors"
	"os"
	"path/filepath"
	"unsafe"

	"golang.org/x/sys/windows"
)

const (
	boxInformation = 0x40
	showRestore    = 9
	mutexName      = `Local\EixoInstanciaUnica`
)

var (
	user32                  = windows.NewLazySystemDLL("user32.dll")
	procFindWindow          = user32.NewProc("FindWindowW")
	procShowWindow          = user32.NewProc("ShowWindow")
	procSetForegroundWindow = user32.NewProc("SetForegroundWindow")
	procIsIconic            = user32.NewProc("IsIconic")
)

func DataDir() (string, error) {
	base, err := windows.KnownFolderPath(windows.FOLDERID_LocalAppData, 0)
	if err != nil {
		return "", err
	}
	dir := filepath.Join(base, "Eixo")
	return dir, os.MkdirAll(dir, 0o700)
}

func Inform(title, text string) {
	_, _ = windows.MessageBox(0, windows.StringToUTF16Ptr(text), windows.StringToUTF16Ptr(title), boxInformation)
}

func AcquireInstance() (release func(), first bool) {
	handle, err := windows.CreateMutex(nil, false, windows.StringToUTF16Ptr(mutexName))
	if errors.Is(err, windows.ERROR_ALREADY_EXISTS) {
		_ = windows.CloseHandle(handle)
		return nil, false
	}
	return func() { _ = windows.CloseHandle(handle) }, true
}

func FocusWindow(class string) {
	name := windows.StringToUTF16Ptr(class)
	window, _, _ := procFindWindow.Call(uintptr(unsafe.Pointer(name)), 0)
	if window == 0 {
		return
	}
	if iconic, _, _ := procIsIconic.Call(window); iconic != 0 {
		_, _, _ = procShowWindow.Call(window, showRestore)
	}
	_, _, _ = procSetForegroundWindow.Call(window)
}
