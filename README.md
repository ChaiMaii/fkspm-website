# fkspm-web

Neo-Brutalist Vue 3 + Vite web interface for the **FakeScript Package Index (`fkspm`)**, connected live to `https://chaimaii.github.io/fkspm-index/index.json`.

## Run Locally

```powershell
npm install
npm run dev
```

To point at a custom or local index JSON:

```powershell
$env:VITE_FKSPM_INDEX_URL = "https://chaimaii.github.io/fkspm-index/index.json"
npm run dev
```

## Build

```powershell
npm run build
npm run preview
```

## License

Licensed under the [WTFPL](./LICENSE).
