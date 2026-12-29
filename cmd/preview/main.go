package main

import (
	"flag"
	"fmt"
	"log"
	"net/http"
	"time"

	"eixo/ui"
)

func main() {
	port := flag.Int("porta", 8087, "porta local")
	flag.Parse()
	address := fmt.Sprintf("127.0.0.1:%d", *port)
	server := &http.Server{Addr: address, Handler: ui.Handler(), ReadHeaderTimeout: 5 * time.Second}
	fmt.Printf("Abra http://%s no navegador. Ctrl+C encerra.\n", address)
	log.Fatal(server.ListenAndServe())
}
