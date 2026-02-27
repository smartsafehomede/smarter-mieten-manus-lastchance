# Manus Workspace – Smarter Mieten

## Setup-Informationen

| Feld | Wert |
| :--- | :--- |
| **Datum / Uhrzeit** | 2026-02-27 / ~14:00 UTC+1 |
| **Branch-Name** | `manus/dev-2026-02-27` |
| **Einbindung** | Repository geklont via GitHub CLI (`gh repo clone smartsafehomede/smarter-mieten-manus-lastchance`) |
| **Authentifizierung** | GitHub CLI (`gh auth`) mit Account `smartsafehomede` via `GH_TOKEN` |

---

## Git-Workflow

### Wie Manus das Repo eingebunden hat

Das Repository wurde in einer früheren Session über den GitHub-Connector geklont und liegt lokal unter:

```
/home/ubuntu/smarter-mieten-manus-lastchance/
```

Der aktuelle Stand von `main` wurde via `git pull origin main` synchronisiert.

### Wie Änderungen zurück nach GitHub kommen

1. **Branch:** Alle Änderungen erfolgen auf `manus/dev-<datum>` – niemals direkt auf `main`.
2. **Commit:** Jede Änderung wird mit einer sprechenden Commit-Message committed.
3. **Push:** Der Branch wird via `git push origin manus/dev-<datum>` nach GitHub gepusht.
4. **Pull Request:** Ein PR von `manus/dev-<datum>` → `main` wird via `gh pr create` erstellt.
5. **Merge:** Erst nach expliziter Freigabe durch den Projektinhaber.

---

## Verbindliche Arbeitsregeln

- `main`-Branch wird **niemals** direkt geändert.
- Jede Änderung landet in einem Commit mit sprechender Message.
- GitHub bleibt **Single Source of Truth**.
- Keine strukturellen Änderungen ohne explizite Freigabe.
- Keine Datei-Löschungen.
