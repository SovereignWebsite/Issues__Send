"""Run from the Send website root. Check all four inputs before writing."""
import json
from pathlib import Path

root = Path('website')
pages = root / 'pages/use-cases/brief-a-board/index.html'
game = root / 'assets/app/board/game.mjs'
translations = root / 'lang/pt'
changes = [
    (pages, 'use-board', 'Play it in five short levels.',
     'Start at any of the five levels. Changing language restarts the game.',
     'Joga em cinco níveis curtos.',
     'Podes começar em qualquer dos cinco níveis. Se mudares de língua, o jogo recomeça.'),
    (pages, 'use-board', 'when you press Start.',
     'when you first start the game or choose a level.',
     'quando carregas em Começar.',
     'quando começas a jogar, pelo botão inicial ou por um nível à tua escolha.'),
    (game, 'use-board-game', 'Press the people who have to know now.',
     'Press the people who have to know now. Press again to remove a choice.',
     'Carrega nas pessoas que têm de saber agora.',
     'Carrega nas pessoas que têm de saber agora. Para retirar uma escolha, carrega de novo.')
]


def replace(text, old, new):
    if text.count(old) != 1 or new in text:
        raise ValueError(f'Check the wording before editing: {old}')
    return text.replace(old, new)


def apply():
    texts, pairs = {}, {}
    for path, group, old, new, before, after in changes:
        file = translations / (group + '.json')
        if file not in pairs:
            pairs[file] = json.loads(file.read_text(encoding='utf-8'))
        words = pairs[file]
        key, = [k for k in words if old in k]
        updated = replace(key, old, new)
        if updated in words:
            raise ValueError('Translation already present')
        texts[path] = replace(texts.get(path, path.read_text(encoding='utf-8')), key, updated)
        words[updated] = replace(words.pop(key), before, after)
    for file, words in pairs.items():
        texts[file] = json.dumps(words, ensure_ascii=False, sort_keys=True, indent=1) + '\n'
    for path, text in texts.items():
        path.write_text(text, encoding='utf-8')


if __name__ == '__main__':
    apply()
