"""Fuegt die 7 Farbgebungs-Fragen (Tab. 4) an den Anfang von kap22.js ein.

Bestehende Fragen 2.2-1..2.2-53 werden absteigend zu 2.2-8..2.2-60
verschoben (kollisionsfrei), danach die neuen Fragen 2.2-1..2.2-7
direkt nach "questions": [ eingefuegt.
"""

PATH = '/home/matthias/workspace/thw/page/kategorien/kap22.js'

NEW = '''    {
      "nr": "2.2-1",
      "sign": "farbe_rot",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Technisches Hilfswerk",
          "Polizeien / Zoll",
          "Feuerwehr",
          "Hilfsorganisationen"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Feuerwehr",
        "options": [
          "farbe_rot",
          "farbe_orange",
          "farbe_braun",
          "farbe_weiss"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-2",
      "sign": "farbe_blau",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Feuerwehr",
          "Technisches Hilfswerk",
          "Polizeien / Zoll",
          "Bundeswehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Technisches Hilfswerk",
        "options": [
          "farbe_gelb",
          "farbe_blau",
          "farbe_gruen",
          "farbe_braun"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-3",
      "sign": "farbe_gruen",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Bundeswehr",
          "Polizeien / Zoll",
          "Technisches Hilfswerk",
          "Feuerwehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Polizeien / Zoll",
        "options": [
          "farbe_braun",
          "farbe_blau",
          "farbe_rot",
          "farbe_gruen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-4",
      "sign": "farbe_braun",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Bundeswehr",
          "Polizeien / Zoll",
          "Technisches Hilfswerk",
          "Sonstige Einrichtungen der Gefahrenabwehr"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Bundeswehr",
        "options": [
          "farbe_gruen",
          "farbe_braun",
          "farbe_orange",
          "farbe_rot"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-5",
      "sign": "farbe_weiss",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Feuerwehr",
          "Hilfsorganisationen",
          "Technisches Hilfswerk",
          "Einrichtungen der Führung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Hilfsorganisationen",
        "options": [
          "farbe_weiss",
          "farbe_gelb",
          "farbe_orange",
          "farbe_braun"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-6",
      "sign": "farbe_gelb",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Hilfsorganisationen",
          "Sonstige Einrichtungen der Gefahrenabwehr",
          "Feuerwehr",
          "Einrichtungen der Führung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Einrichtungen der Führung",
        "options": [
          "farbe_orange",
          "farbe_weiss",
          "farbe_gelb",
          "farbe_braun"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-7",
      "sign": "farbe_orange",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Einrichtungen der Führung",
          "Sonstige Einrichtungen der Gefahrenabwehr",
          "Feuerwehr",
          "Bundeswehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Sonstige Einrichtungen der Gefahrenabwehr",
        "options": [
          "farbe_gelb",
          "farbe_orange",
          "farbe_rot",
          "farbe_weiss"
        ],
        "correctIndex": 1
      }
    },
'''

with open(PATH, encoding='utf-8') as f:
    content = f.read()

# 1. Bestehende Fragen absteigend umnummerieren
for i in range(53, 0, -1):
    old = f'"nr": "2.2-{i}"'
    new = f'"nr": "2.2-{i + 7}"'
    assert old in content, f'nicht gefunden: {old}'
    content = content.replace(old, new)

# 2. Neue Fragen nach "questions": [ einfuegen
marker = '  "questions": [\n'
assert content.count(marker) == 1
content = content.replace(marker, marker + NEW)

with open(PATH, 'w', encoding='utf-8') as f:
    f.write(content)
print('OK: 53 Fragen umnummeriert (2.2-8..2.2-60), 7 neue Fragen eingefuegt.')
