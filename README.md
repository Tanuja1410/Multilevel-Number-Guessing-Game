# Multilevel Guessing Game

Run locally:

- Open `index.html` in your browser.
- Or serve the folder and open `http://localhost:8000`:

```powershell
cd "d:\LLC\multilevel guessing game"
python -m http.server 8000
```

Features:
- Guess a secret number with higher/lower hints
- Difficulty levels (Easy/Medium/Hard) with different ranges and attempts
- Limited attempts per round
- Score system and persistent high score (localStorage)
- Replay option
