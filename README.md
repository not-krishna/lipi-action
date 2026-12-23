# Lipi Action: India Readiness Check

GitHub Action that checks Indic localisation in CI. Missing keys, placeholder mismatch, English leftovers, India readiness score per language.

```yaml
- uses: not-krishna/lipi-action@v1
  with:
    locales-dir: locales
    languages: hi,ml,ta,te,kn,bn,mr
    strict: false
```

Part of Lipi by Pixel Culture. Skill: lipi-skill. Plugin for designers: lipi-figma, separate product.

MIT.
