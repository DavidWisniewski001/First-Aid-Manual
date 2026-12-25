"""Compare each translation with the English: same lines, same numbers, same {variables}.
Run from source/:  python3 tr/check.py es pt ru ja ko hi ar
A flagged number is not always wrong: some languages write "two hours" as a word."""
import json, re, sys
from collections import Counter
digits = lambda s: Counter(re.findall(r"\d+", s))
names = lambda s: sorted(re.findall(r"\{\w\}", s))
en = json.load(open("tr/en.json"))
for lang in sys.argv[1:]:
    tr = json.load(open(f"tr/{lang}.json"))
    print(lang, len(tr), "of", len(en), "lines")
    for i, (a, b) in enumerate(zip(en, tr), 1):
        if a.count("|") != b.count("|") or names(a) != names(b): print(lang, i, "STRUCTURE", a, "=>", b)
        if digits(a) - digits(b) or any(int(k) > 12 for k in digits(b) - digits(a)): print(lang, i, "NUMBER", a, "=>", b)
