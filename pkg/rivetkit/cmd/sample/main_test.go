package main

import (
	"bytes"
	"errors"
	"io"
	"os"
	"strings"
	"testing"
)

type errWriter struct {
	err error
}

func (e errWriter) Write(_ []byte) (int, error) {
	return 0, e.err
}

func TestBuildSampleHTML(t *testing.T) {
	html := buildSampleHTML()
	if !strings.Contains(html, "Parity Check") {
		t.Fatalf("expected button label in HTML, got: %s", html)
	}
	if !strings.Contains(html, "hf-btn") || !strings.Contains(html, "rk-btn") {
		t.Fatalf("expected dual BEM button classes in HTML, got: %s", html)
	}
	if !strings.Contains(html, "<svg") {
		t.Fatalf("expected icon SVG in HTML, got: %s", html)
	}
}

func TestRun(t *testing.T) {
	var buf bytes.Buffer
	if err := run(&buf); err != nil {
		t.Fatalf("run returned unexpected error: %v", err)
	}
	if got, want := buf.String(), buildSampleHTML(); got != want {
		t.Fatalf("run output mismatch:\ngot:  %s\nwant: %s", got, want)
	}

	writeErr := errors.New("write failed")
	if err := run(errWriter{err: writeErr}); !errors.Is(err, writeErr) {
		t.Fatalf("expected error %v, got %v", writeErr, err)
	}
}

func TestMainWritesToStdout(t *testing.T) {
	origStdout := os.Stdout
	r, w, err := os.Pipe()
	if err != nil {
		t.Fatalf("failed to create pipe: %v", err)
	}
	os.Stdout = w
	defer func() {
		os.Stdout = origStdout
	}()

	main()

	if err := w.Close(); err != nil {
		t.Fatalf("failed to close write pipe: %v", err)
	}
	out, err := io.ReadAll(r)
	if err != nil {
		t.Fatalf("failed to read stdout pipe: %v", err)
	}
	if err := r.Close(); err != nil {
		t.Fatalf("failed to close read pipe: %v", err)
	}

	if got, want := string(out), buildSampleHTML(); got != want {
		t.Fatalf("main stdout mismatch:\ngot:  %s\nwant: %s", got, want)
	}
}
