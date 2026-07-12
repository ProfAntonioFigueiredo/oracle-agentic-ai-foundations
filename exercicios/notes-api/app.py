"""
API mínima (só biblioteca padrão do Python, sem Flask/FastAPI) para o
webapp salvar e ler as anotações do aluno no Autonomous Database.

Reaproveita a conexão já usada pelo dashboard (exercicios/dashboard/db.py),
inclusive o mesmo .env — não duplica lógica de conexão.

Rotas:
  GET  /notes               -> lista todas as anotações (JSON)
  POST /notes                {modulo_id, item_id, item_titulo, note_text}
  DELETE /notes?modulo_id=X&item_id=Y

Roda só em 127.0.0.1 — o nginx expõe via /api/ no mesmo host/porta do
webapp (mesma origem, sem precisar de CORS).
"""
from __future__ import annotations

import json
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "dashboard"))
import db  # noqa: E402

HOST = "127.0.0.1"
PORT = 8600


class NotesHandler(BaseHTTPRequestHandler):
    def _send_json(self, status: int, payload):
        body = json.dumps(payload, default=str).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/notes":
            try:
                rows = db.fetch_notes()
                self._send_json(200, {"ok": True, "notes": rows})
            except Exception as e:
                self._send_json(500, {"ok": False, "error": str(e)})
        elif parsed.path == "/health":
            self._send_json(200, {"ok": True})
        else:
            self._send_json(404, {"ok": False, "error": "not found"})

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/notes":
            self._send_json(404, {"ok": False, "error": "not found"})
            return
        length = int(self.headers.get("Content-Length", 0))
        try:
            payload = json.loads(self.rfile.read(length) or b"{}")
            db.upsert_note(
                modulo_id=payload["modulo_id"],
                item_id=payload["item_id"],
                item_titulo=payload.get("item_titulo", ""),
                note_text=payload.get("note_text", ""),
            )
            self._send_json(200, {"ok": True})
        except KeyError as e:
            self._send_json(400, {"ok": False, "error": f"campo obrigatório faltando: {e}"})
        except Exception as e:
            self._send_json(500, {"ok": False, "error": str(e)})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path != "/notes":
            self._send_json(404, {"ok": False, "error": "not found"})
            return
        qs = parse_qs(parsed.query)
        try:
            modulo_id = qs["modulo_id"][0]
            item_id = qs["item_id"][0]
            db.delete_note(modulo_id, item_id)
            self._send_json(200, {"ok": True})
        except KeyError as e:
            self._send_json(400, {"ok": False, "error": f"parâmetro obrigatório faltando: {e}"})
        except Exception as e:
            self._send_json(500, {"ok": False, "error": str(e)})

    def log_message(self, format, *args):
        print(f"[notes-api] {self.address_string()} - {format % args}")


if __name__ == "__main__":
    db.ensure_notes_table()
    print(f"Tabela {db.NOTES_TABLE} confirmada.")
    server = ThreadingHTTPServer((HOST, PORT), NotesHandler)
    print(f"notes-api rodando em http://{HOST}:{PORT}")
    server.serve_forever()
