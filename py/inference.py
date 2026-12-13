"""Pra-pemrosesan notebook + perhitungan TF-IDF dan SVM linear, dijalankan di browser."""
import json
import math
import re
from collections import Counter

from indoNLP.preprocessing import replace_slang
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory

CONTRACTIONS = {"cannot": "can not", "gimme": "gim me", "gonna": "gon na",
                "gotta": "got ta", "lemme": "lem me", "wanna": "wan na"}
stemmer = StemmerFactory().create_stemmer()
model = None


def load(model_text):
    global model
    model = json.loads(model_text)
    model["stop_words"] = set(model["stop_words"])


def clean(text):
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+", " ", text)
    text = re.sub(r"\S+@\S+", " ", text)
    text = re.sub(r"[^a-zA-Z\s]", " ", text)
    text = re.sub(r"(.)\1{2,}", r"\1\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    text = replace_slang(text)
    tokens = " ".join(CONTRACTIONS.get(w, w) for w in text.split()).split()
    return " ".join(stemmer.stem(w) for w in tokens if w not in model["stop_words"])


def classify(cleaned):
    words = re.findall(r"(?u)\b\w\w+\b", cleaned.lower())
    counts = Counter(words + [f"{a} {b}" for a, b in zip(words, words[1:])])
    vocabulary = model["vocabulary"]
    x = {vocabulary[t]: n * model["idf"][vocabulary[t]] for t, n in counts.items() if t in vocabulary}
    if not x:
        return None
    norm = math.sqrt(sum(v * v for v in x.values()))
    classes, votes, k = model["classes"], [0] * len(model["classes"]), 0
    for i in range(len(classes)):
        for j in range(i + 1, len(classes)):
            weights = model["coef"][k]
            score = model["intercept"][k] + sum(weights.get(str(f), 0.0) * v / norm for f, v in x.items())
            votes[i if score > 0 else j] += 1
            k += 1
    return classes[votes.index(max(votes))]


def predict(text):
    cleaned = clean(text)
    return json.dumps({"label": classify(cleaned), "cleaned": cleaned})
