package shell

import (
	"errors"
	"fmt"
	"net/url"
	"os"
	"runtime"
	"unsafe"

	"github.com/wailsapp/go-webview2/pkg/edge"
	"github.com/wailsapp/go-webview2/webviewloader"
	"golang.org/x/sys/windows"

	"eixo/ui"
)

const (
	ClassName = "EixoJanela"
	origin    = "https://eixo.localhost"

	fullscreenToggle = "tela-cheia"
	fullscreenLeave  = "tela-cheia-sair"
	windowFill       = "janela-cheia"

	messageDestroy     = 0x0002
	messageSize        = 0x0005
	messageMove        = 0x0003
	messageClose       = 0x0010
	messageEndSession  = 0x0016
	messageMinMax      = 0x0024
	messageDPIChanged  = 0x02E0
	messageSetFocus    = 0x0007
	styleOverlapped    = 0x00CF0000
	styleClipChildren  = 0x02000000
	useDefault         = 0x80000000
	showDefault        = 1
	showMaximized      = 3
	iconResource       = 1
	imageIcon          = 1
	metricIcon         = 11
	metricSmallIcon    = 49
	metricScreenWidth  = 0
	metricScreenHeight = 1
	cursorArrow        = 32512
	styleIndex         = -16
	monitorNearest     = 2
	swpNoSize          = 0x0001
	swpNoMove          = 0x0002
	swpNoZOrder        = 0x0004
	swpNoActivate      = 0x0010
	swpFrameChanged    = 0x0020
	attributeDark      = 20
	attributeCaption   = 35
	standardDPI        = 96
	width, height      = 1360, 840
	minWidth           = 900
	minHeight          = 600
)

var ErrRuntimeMissing = errors.New("o componente WebView2 da Microsoft não está instalado")

var (
	user32               = windows.NewLazySystemDLL("user32.dll")
	dwmapi               = windows.NewLazySystemDLL("dwmapi.dll")
	gdi32                = windows.NewLazySystemDLL("gdi32.dll")
	procRegisterClass    = user32.NewProc("RegisterClassExW")
	procCreateWindow     = user32.NewProc("CreateWindowExW")
	procDefWindowProc    = user32.NewProc("DefWindowProcW")
	procDestroyWindow    = user32.NewProc("DestroyWindow")
	procShowWindow       = user32.NewProc("ShowWindow")
	procUpdateWindow     = user32.NewProc("UpdateWindow")
	procGetMessage       = user32.NewProc("GetMessageW")
	procTranslateMessage = user32.NewProc("TranslateMessage")
	procDispatchMessage  = user32.NewProc("DispatchMessageW")
	procPostQuitMessage  = user32.NewProc("PostQuitMessage")
	procLoadImage        = user32.NewProc("LoadImageW")
	procLoadCursor       = user32.NewProc("LoadCursorW")
	procGetSystemMetrics = user32.NewProc("GetSystemMetrics")
	procSetWindowPos     = user32.NewProc("SetWindowPos")
	procGetDpiForWindow  = user32.NewProc("GetDpiForWindow")
	procGetWindowLong    = user32.NewProc("GetWindowLongPtrW")
	procSetWindowLong    = user32.NewProc("SetWindowLongPtrW")
	procGetPlacement     = user32.NewProc("GetWindowPlacement")
	procSetPlacement     = user32.NewProc("SetWindowPlacement")
	procMonitorFrom      = user32.NewProc("MonitorFromWindow")
	procGetMonitorInfo   = user32.NewProc("GetMonitorInfoW")
	procSetWindowAttr    = dwmapi.NewProc("DwmSetWindowAttribute")
	procCreateSolidBrush = gdi32.NewProc("CreateSolidBrush")
	currentWindow        *Window
)

type windowClass struct {
	Size       uint32
	Style      uint32
	Procedure  uintptr
	ClassExtra int32
	WndExtra   int32
	Instance   windows.Handle
	Icon       uintptr
	Cursor     uintptr
	Background uintptr
	MenuName   *uint16
	ClassName  *uint16
	SmallIcon  uintptr
}

type position struct{ X, Y int32 }

type windowMessage struct {
	Window  windows.HWND
	Message uint32
	WParam  uintptr
	LParam  uintptr
	Time    uint32
	Point   position
	Private uint32
}

type sizeLimits struct{ Reserved, MaxSize, MaxPosition, MinTrack, MaxTrack position }

type placement struct {
	Length, Flags, Show  uint32
	Minimized, Maximized position
	Normal               windows.Rect
}

type monitorInfo struct {
	Size    uint32
	Monitor windows.Rect
	Work    windows.Rect
	Flags   uint32
}

type Options struct {
	DataDir   string
	Look      Look
	OnLook    func(Look)
	OnFailure func(error)
}

type Window struct {
	options  Options
	handle   uintptr
	browser  *edge.Chromium
	ready    bool
	closing  bool
	full     bool
	previous placement
	style    uintptr
}

func init() { runtime.LockOSThread() }

func New(o Options) (*Window, error) {
	if version, err := webviewloader.GetAvailableCoreWebView2BrowserVersionString(""); err != nil || version == "" {
		return nil, errors.Join(ErrRuntimeMissing, err)
	}
	w := &Window{options: o}
	currentWindow = w
	if err := w.create(); err != nil {
		return nil, err
	}
	w.dress()
	w.show()
	w.embed()
	w.ready = true
	return w, nil
}

func metric(index uintptr) int32 {
	v, _, _ := procGetSystemMetrics.Call(index)
	return int32(v)
}

func (w *Window) create() error {
	var instance windows.Handle
	if err := windows.GetModuleHandleEx(0, nil, &instance); err != nil {
		return err
	}
	name := windows.StringToUTF16Ptr(ClassName)
	title := windows.StringToUTF16Ptr("Eixo")
	icon := func(index uintptr) uintptr {
		size := uintptr(metric(index))
		handle, _, _ := procLoadImage.Call(uintptr(instance), iconResource, imageIcon, size, size, 0)
		return handle
	}
	cursor, _, _ := procLoadCursor.Call(0, cursorArrow)
	brush, _, _ := procCreateSolidBrush.Call(uintptr(w.options.Look.colorRef()))
	class := windowClass{Procedure: windows.NewCallback(windowProcedure), Instance: instance, Icon: icon(metricIcon), SmallIcon: icon(metricSmallIcon), Cursor: cursor, Background: brush, ClassName: name}
	class.Size = uint32(unsafe.Sizeof(class))
	if atom, _, err := procRegisterClass.Call(uintptr(unsafe.Pointer(&class))); atom == 0 {
		return fmt.Errorf("registrar janela: %w", err)
	}
	handle, _, err := procCreateWindow.Call(0, uintptr(unsafe.Pointer(name)), uintptr(unsafe.Pointer(title)), styleOverlapped|styleClipChildren,
		useDefault, useDefault, width, height, 0, 0, uintptr(instance), 0)
	if handle == 0 {
		return fmt.Errorf("criar janela: %w", err)
	}
	w.handle = handle
	w.center()
	return nil
}

func (w *Window) scale() float64 {
	dpi, _, _ := procGetDpiForWindow.Call(w.handle)
	if dpi == 0 {
		return 1
	}
	return float64(dpi) / standardDPI
}

func (w *Window) center() {
	screenWidth, screenHeight := metric(metricScreenWidth), metric(metricScreenHeight)
	scale := w.scale()
	wide, tall := min(int32(width*scale), screenWidth), min(int32(height*scale), screenHeight)
	_, _, _ = procSetWindowPos.Call(w.handle, 0, uintptr((screenWidth-wide)/2), uintptr(max(0, (screenHeight-tall)/2)), uintptr(wide), uintptr(tall), swpNoZOrder|swpNoActivate)
}

func (w *Window) show() {
	mode := uintptr(showDefault)
	if metric(metricScreenWidth) <= int32(width*w.scale()) {
		mode = showMaximized
	}
	_, _, _ = procShowWindow.Call(w.handle, mode)
	_, _, _ = procUpdateWindow.Call(w.handle)
}

func (w *Window) embed() {
	b := edge.NewChromium()
	b.DataPath = w.options.DataDir
	b.SetErrorCallback(func(err error) {
		w.options.OnFailure(err)
		if !w.ready {
			os.Exit(1)
		}
	})
	b.NavigationCompletedCallback = func(*edge.ICoreWebView2, *edge.ICoreWebView2NavigationCompletedEventArgs) { w.reveal() }
	b.SetGlobalPermission(edge.CoreWebView2PermissionStateDeny)
	b.MessageCallback = func(message string, _ *edge.ICoreWebView2, args *edge.ICoreWebView2WebMessageReceivedEventArgs) {
		if source, err := args.GetSource(); err == nil && sameOrigin(source) {
			w.receive(message)
		}
	}
	b.WebResourceRequestedCallback = w.serve
	w.browser = b
	b.Embed(w.handle)
	b.AddWebResourceRequestedFilter("*", edge.COREWEBVIEW2_WEB_RESOURCE_CONTEXT_ALL)
	if settings, err := b.GetSettings(); err == nil {
		_ = settings.PutAreDevToolsEnabled(false)
		_ = settings.PutAreDefaultContextMenusEnabled(false)
		_ = settings.PutIsStatusBarEnabled(false)
		_ = settings.PutAreHostObjectsAllowed(false)
		_ = settings.PutAreDefaultScriptDialogsEnabled(false)
		_ = settings.PutIsBuiltInErrorPageEnabled(false)
		_ = settings.PutAreBrowserAcceleratorKeysEnabled(false)
	}
	_ = b.PutIsGeneralAutofillEnabled(false)
	_ = b.PutIsPasswordAutosaveEnabled(false)
	b.SetBackgroundColour(w.options.Look.Red, w.options.Look.Green, w.options.Look.Blue, 255)
	b.Resize()
	b.Navigate(origin + "/")
}

func (w *Window) reveal() {
	if err := errors.Join(w.browser.Hide(), w.browser.Show()); err != nil {
		w.options.OnFailure(err)
	}
	w.focus()
}

func (w *Window) focus() {
	if w.browser == nil || w.browser.GetController() == nil {
		return
	}
	_ = w.browser.GetController().MoveFocus(edge.COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC)
}

func sameOrigin(address string) bool {
	u, err := url.Parse(address)
	return err == nil && u.Scheme+"://"+u.Host == origin
}

func (w *Window) serve(request *edge.ICoreWebView2WebResourceRequest, args *edge.ICoreWebView2WebResourceRequestedEventArgs) {
	status, reason, contentType := 404, "Not Found", "text/plain"
	var content []byte
	if address, err := request.GetUri(); err == nil && sameOrigin(address) {
		if u, err := url.Parse(address); err == nil {
			if body, kind, found := ui.Load(u.Path); found {
				status, reason, content, contentType = 200, "OK", body, kind
			}
		}
	}
	headers := "Content-Type: " + contentType + "\r\nX-Content-Type-Options: nosniff\r\nReferrer-Policy: no-referrer\r\nCache-Control: no-store\r\nContent-Security-Policy: " + ui.Policy
	response, err := w.browser.Environment().CreateWebResourceResponse(nil, status, reason, headers)
	if err != nil {
		return
	}
	defer response.Release()
	if err := response.PutByteContent(content); err != nil {
		return
	}
	_ = args.PutResponse(response)
}

func (w *Window) receive(message string) {
	switch message {
	case fullscreenToggle:
		w.setFullscreen(!w.full)
	case fullscreenLeave:
		w.setFullscreen(false)
	case windowFill:
		w.maximize()
	default:
		w.change(message)
	}
}

func (w *Window) change(message string) {
	look, ok := ParseLook(message)
	if !ok || look == w.options.Look {
		return
	}
	w.options.Look = look
	w.dress()
	w.browser.SetBackgroundColour(look.Red, look.Green, look.Blue, 255)
	w.options.OnLook(look)
}

func (w *Window) maximize() {
	if !w.full {
		_, _, _ = procShowWindow.Call(w.handle, showMaximized)
	}
}

func (w *Window) setFullscreen(on bool) {
	if on == w.full {
		return
	}
	if !on {
		_, _, _ = procSetWindowLong.Call(w.handle, styleOffset(), w.style)
		_, _, _ = procSetPlacement.Call(w.handle, uintptr(unsafe.Pointer(&w.previous)))
		_, _, _ = procSetWindowPos.Call(w.handle, 0, 0, 0, 0, 0, swpNoMove|swpNoSize|swpNoZOrder|swpFrameChanged)
		w.full = false
		return
	}
	w.previous.Length = uint32(unsafe.Sizeof(w.previous))
	if ok, _, _ := procGetPlacement.Call(w.handle, uintptr(unsafe.Pointer(&w.previous))); ok == 0 {
		return
	}
	monitor, _, _ := procMonitorFrom.Call(w.handle, monitorNearest)
	info := monitorInfo{Size: uint32(unsafe.Sizeof(monitorInfo{}))}
	if ok, _, _ := procGetMonitorInfo.Call(monitor, uintptr(unsafe.Pointer(&info))); ok == 0 {
		return
	}
	w.style, _, _ = procGetWindowLong.Call(w.handle, styleOffset())
	_, _, _ = procSetWindowLong.Call(w.handle, styleOffset(), w.style&^uintptr(styleOverlapped))
	area := info.Monitor
	_, _, _ = procSetWindowPos.Call(w.handle, 0, uintptr(area.Left), uintptr(area.Top), uintptr(area.Right-area.Left), uintptr(area.Bottom-area.Top), swpNoZOrder|swpFrameChanged)
	w.full = true
}

func styleOffset() uintptr {
	index := int32(styleIndex)
	return uintptr(index)
}

func (w *Window) dress() {
	enabled, caption := uint32(0), w.options.Look.colorRef()
	if w.options.Look.Dark {
		enabled = 1
	}
	_, _, _ = procSetWindowAttr.Call(w.handle, attributeDark, uintptr(unsafe.Pointer(&enabled)), unsafe.Sizeof(enabled))
	_, _, _ = procSetWindowAttr.Call(w.handle, attributeCaption, uintptr(unsafe.Pointer(&caption)), unsafe.Sizeof(caption))
}

func (w *Window) destroy() {
	if !w.ready {
		w.closing = true
		return
	}
	_, _, _ = procDestroyWindow.Call(w.handle)
}

func (w *Window) Run() {
	if w.closing {
		w.destroy()
	}
	var m windowMessage
	for {
		result, _, _ := procGetMessage.Call(uintptr(unsafe.Pointer(&m)), 0, 0, 0)
		if int32(result) <= 0 {
			return
		}
		_, _, _ = procTranslateMessage.Call(uintptr(unsafe.Pointer(&m)))
		_, _, _ = procDispatchMessage.Call(uintptr(unsafe.Pointer(&m)))
	}
}

func windowProcedure(handle windows.HWND, message uint32, wParam, lParam uintptr) uintptr {
	w := currentWindow
	if w != nil && w.handle == uintptr(handle) {
		if result, handled := w.handleMessage(message, wParam, lParam); handled {
			return result
		}
	}
	result, _, _ := procDefWindowProc.Call(uintptr(handle), uintptr(message), wParam, lParam)
	return result
}

func (w *Window) handleMessage(message uint32, wParam, lParam uintptr) (uintptr, bool) {
	switch message {
	case messageSize:
		if w.browser != nil {
			w.browser.Resize()
		}
	case messageMove:
		if w.browser != nil {
			_ = w.browser.NotifyParentWindowPositionChanged()
		}
		return 0, false
	case messageSetFocus:
		w.focus()
	case messageMinMax:
		limits := *(**sizeLimits)(unsafe.Pointer(&lParam))
		scale := w.scale()
		limits.MinTrack = position{int32(minWidth * scale), int32(minHeight * scale)}
	case messageDPIChanged:
		area := *(**windows.Rect)(unsafe.Pointer(&lParam))
		_, _, _ = procSetWindowPos.Call(w.handle, 0, uintptr(area.Left), uintptr(area.Top), uintptr(area.Right-area.Left), uintptr(area.Bottom-area.Top), swpNoZOrder|swpNoActivate)
		if w.browser != nil && w.browser.GetController() != nil {
			if c := w.browser.GetController().GetICoreWebView2Controller3(); c != nil {
				_ = c.PutRasterizationScale(float64(wParam&0xFFFF) / standardDPI)
			}
		}
	case messageClose:
		w.destroy()
	case messageEndSession:
		if wParam != 0 {
			w.destroy()
		}
	case messageDestroy:
		if w.browser != nil {
			w.browser.ShuttingDown()
		}
		_, _, _ = procPostQuitMessage.Call(0)
	default:
		return 0, false
	}
	return 0, true
}
