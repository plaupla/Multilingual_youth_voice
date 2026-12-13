"""Draft Indonesian and English versions of a local-language wikithon response.

Untested sketch. Works with any OpenAI-compatible chat endpoint, for example
Ollama, llama.cpp server or vLLM running SEA-LION or Sahabat-AI on the community's
own server, so young people's writing never leaves it.

Usage:
  python draft_translation.py entries.jsonl drafts.jsonl \
      --base-url http://localhost:11434/v1 --model <model-name>

Input: one JSON object per line: {"id", "lang", "variety", "title", "ask", "text"}.
Output: one JSON object per line: {"id", "id": {...}, "en": {...}, "flags": [...]}.
"""
import argparse
import json
import urllib.request

PROMPT = """Kamu membantu anak muda menerjemahkan tulisannya sendiri.
Tulisan berikut dalam {lang} ({variety}). Terjemahkan setia ke bahasa Indonesia sederhana,
lalu dari bahasa Indonesia itu ke bahasa Inggris. Jangan menambah, meringkas, atau menilai isinya.
Daftar kata yang kamu ragukan artinya (misalnya kosakata dialek) beserta alasannya.
Balas HANYA dengan JSON:
{{"id": {{"title": ..., "ask": ..., "text": ...}},
  "en": {{"title": ..., "ask": ..., "text": ...}},
  "flags": [{{"word": kata asli, "note": alasan ragu, "options": [arti 1, arti 2]}}]}}

Judul: {title}
Usulan utama: {ask}
Tanggapan: {text}"""

LANG_NAMES = {"jv": "bahasa Jawa", "ban": "bahasa Bali", "bug": "bahasa Bugis",
              "mak": "bahasa Makassar", "bjn": "bahasa Banjar", "sas": "bahasa Sasak"}


def chat(base_url, model, prompt, api_key=None):
    body = json.dumps({"model": model, "temperature": 0.1,
                       "messages": [{"role": "user", "content": prompt}]}).encode()
    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = "Bearer " + api_key
    req = urllib.request.Request(base_url.rstrip("/") + "/chat/completions", data=body, headers=headers)
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.load(r)["choices"][0]["message"]["content"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("infile")
    ap.add_argument("outfile")
    ap.add_argument("--base-url", default="http://localhost:11434/v1")
    ap.add_argument("--model", required=True)
    ap.add_argument("--api-key")
    a = ap.parse_args()
    with open(a.infile, encoding="utf-8") as f, open(a.outfile, "w", encoding="utf-8") as out:
        for line in f:
            e = json.loads(line)
            prompt = PROMPT.format(lang=LANG_NAMES.get(e["lang"], e["lang"]), variety=e.get("variety", ""),
                                   title=e["title"], ask=e.get("ask", ""), text=e["text"])
            raw = chat(a.base_url, a.model, prompt, a.api_key)
            try:
                d = json.loads(raw[raw.find("{"): raw.rfind("}") + 1])
            except ValueError:
                d = {"error": "unparseable", "raw": raw}
            d["entry"] = e["id"]
            out.write(json.dumps(d, ensure_ascii=False) + "\n")
            print(e["id"], "ok" if "error" not in d else "failed")


if __name__ == "__main__":
    main()
