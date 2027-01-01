# scrutia.com.br

Site do Scrutia: a página do produto (com o download do programa para computador) e a política de privacidade, em português, inglês e espanhol. HTML estático, gerado com React e commitado; nenhum JavaScript no navegador e nenhum recurso externo.

## Desenvolvimento

Edite `src/` e `fonte/`, nunca os `index.html` gerados.

```bash
npm ci
npm run build       # gera o HTML
python3 check.py    # teste, também no pre-push (git config core.hooksPath .githooks)
```

Publicação: GitHub Pages, branch `main`. Detalhes em [docs/arquitetura/site.md](docs/arquitetura/site.md).
