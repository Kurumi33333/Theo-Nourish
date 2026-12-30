"""Deny commonly misplaced private files or credentials among git-publishable files."""
import re
import subprocess
from pathlib import Path

names = subprocess.check_output(["git","ls-files","-co","--exclude-standard","-z"]).split(b"\0")
for encoded in names:
    if not encoded:
        continue
    p = Path(encoded.decode())
    if not p.exists():
        continue
    if (p.name.startswith(".env") and p.name != ".env.example") or p.suffix in {".p12",".mobileprovision",".key",".zip",".pem"}:
        raise SystemExit(f"Forbidden public path: {p}")
    b = p.read_bytes()
    if re.search(rb"(?:ghp_|github_pat_)[a-zA-Z0-9_]{20,}|-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----", b):
        raise SystemExit(f"Credential signature: {p}")
