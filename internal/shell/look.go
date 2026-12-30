package shell

import (
	"fmt"
	"regexp"
	"strconv"
)

type Look struct {
	Dark             bool
	Red, Green, Blue uint8
}

var (
	DefaultLook = Look{Red: 0xF1, Green: 0xEB, Blue: 0xE1}
	lookPattern = regexp.MustCompile(`^aparencia (claro|escuro) #([0-9a-f]{6})$`)
)

func ParseLook(text string) (Look, bool) {
	found := lookPattern.FindStringSubmatch(text)
	if found == nil {
		return DefaultLook, false
	}
	color, err := strconv.ParseUint(found[2], 16, 24)
	if err != nil {
		return DefaultLook, false
	}
	return Look{Dark: found[1] == "escuro", Red: uint8(color >> 16), Green: uint8(color >> 8), Blue: uint8(color)}, true
}

func (l Look) String() string {
	theme := "claro"
	if l.Dark {
		theme = "escuro"
	}
	return fmt.Sprintf("aparencia %s #%02x%02x%02x", theme, l.Red, l.Green, l.Blue)
}

func (l Look) colorRef() uint32 {
	return uint32(l.Blue)<<16 | uint32(l.Green)<<8 | uint32(l.Red)
}
