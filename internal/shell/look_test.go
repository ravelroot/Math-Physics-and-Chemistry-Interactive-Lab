package shell

import "testing"

func TestParseLook(t *testing.T) {
	look, ok := ParseLook("aparencia escuro #271e1a")
	if !ok || !look.Dark || look.colorRef() != 0x1A1E27 {
		t.Errorf("aparência lida errada: %+v %v", look, ok)
	}
	if again, ok := ParseLook(look.String()); !ok || again != look {
		t.Errorf("ida e volta mudou a aparência: %+v", again)
	}
	for _, text := range []string{"", "aparencia", "aparencia escuro", "aparencia azul #271e1a", "aparencia claro #271E1A", "aparencia claro #271e1", "aparencia claro #271e1a\n", " aparencia claro #271e1a", "aparencia claro #271e1a; tela-cheia"} {
		if look, ok := ParseLook(text); ok || look != DefaultLook {
			t.Errorf("%q não deveria ser aceito", text)
		}
	}
}
