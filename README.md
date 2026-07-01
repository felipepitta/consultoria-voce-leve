# Consultoria Você Leve — Landing Page

LP estática (HTML/CSS/JS puro, sem build) para a Consultoria Você Leve, da nutricionista Gabriela Gavioli.

## Antes de publicar

Substituir os placeholders:

- `index.html`: `REPLACE_META_PIXEL_ID` (2 ocorrências) pelo ID do Meta Pixel.
- `assets/img/`: adicionar fotos reais (autora, hero) se desejar substituir os placeholders visuais atuais.

## Deploy no Render (gratuito, sem nome pessoal na URL)

1. Suba este repositório no GitHub.
2. Em [render.com](https://render.com), crie um "New Static Site" apontando para o repositório.
3. O `render.yaml` já define o nome do serviço como `consultoria-voce-leve` — a URL final fica `https://consultoria-voce-leve.onrender.com` (ou variação com sufixo, caso o nome já esteja em uso).
4. Publish directory: `.` (raiz) — já configurado no `render.yaml`.

## Rodar localmente

Qualquer servidor estático funciona, por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.
