#!/usr/bin/env python3
"""Проверка data/portfolio.json перед публикацией: поля, файлы, размеры, отсутствие секретов.
Запуск из папки сайта: python3 tools/check_portfolio.py"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REQ = ["id", "title", "category", "type", "description", "duration", "format", "aspect", "cover"]
err = []
data = json.load(open(os.path.join(ROOT, "data/portfolio.json"), encoding="utf-8"))
cats = data.get("categories", {}); ids = set()
for i, it in enumerate(data.get("items", [])):
    n = it.get("id", f"#{i}")
    for k in REQ:
        if not it.get(k): err.append(f"{n}: нет поля {k}")
    if n in ids: err.append(f"{n}: повтор id")
    ids.add(n)
    if it.get("category") not in cats: err.append(f"{n}: неизвестная категория {it.get('category')}")
    if it.get("type") not in ("demo", "own", "client", "test"): err.append(f"{n}: type должен быть demo/own/client/test")
    if it.get("aspect") not in ("9:16", "16:9"): err.append(f"{n}: aspect должен быть 9:16 или 16:9")
    for k in ("cover", "video", "video_hd"):
        p = it.get(k)
        if p and not p.startswith("https://"):
            f = os.path.join(ROOT, p)
            if not os.path.isfile(f): err.append(f"{n}: файл не найден {p}")
            elif os.path.getsize(f) > 30 * 2**20: err.append(f"{n}: {p} больше 30 МБ — сожмите")
    if not it.get("video") and not it.get("external_url"): err.append(f"{n}: нет ни video, ни external_url")
    if it.get("external_url") and not it["external_url"].startswith("https://"): err.append(f"{n}: external_url должен начинаться с https://")
# секреты и локальные пути во всех текстовых файлах
pat = re.compile(r"(gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|api[_-]?key\s*[:=]|password\s*[:=]|/home/[a-z]|C:\\\\Users)", re.I)
for d, _, fs in os.walk(ROOT):
    if "/.git" in d: continue
    for f in fs:
        if f.endswith((".html", ".css", ".js", ".json", ".md", ".svg", ".txt", ".py")) and f != "check_portfolio.py":
            t = open(os.path.join(d, f), encoding="utf-8", errors="ignore").read()
            for m in pat.finditer(t): err.append(f"{os.path.relpath(os.path.join(d, f), ROOT)}: подозрительно «{m.group(0)[:20]}»")
print("\n".join(err) if err else f"OK: {len(ids)} работ, ошибок нет")
sys.exit(1 if err else 0)
