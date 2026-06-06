# Como subir o Gota para o GitHub

O projeto já é um repositório Git com o **commit inicial** feito (branch
`main`). Falta só criar o repositório no GitHub e enviar (`push`). Escolha um
caminho.

---

## Caminho A — pelo site do GitHub (sem ferramentas extras)

1. Crie uma conta em [github.com](https://github.com) (se ainda não tiver).
2. Clique em **New repository** (Novo repositório):
   - **Repository name:** `gota`
   - Pode deixar **público** ou **privado**.
   - **NÃO** marque "Add a README" / .gitignore / license (o projeto já tem).
   - Clique em **Create repository**.
3. O GitHub vai mostrar uns comandos. No terminal, **dentro da pasta do
   projeto** (`projetos/gota`), rode (troque `SEU-USUARIO`):

   ```bash
   git remote add origin https://github.com/SEU-USUARIO/gota.git
   git push -u origin main
   ```

4. Pronto! O código estará no GitHub. Atualize a página para ver.

> Para enviar mudanças depois:
> ```bash
> git add -A
> git commit -m "descreva o que mudou"
> git push
> ```

---

## Caminho B — pelo GitHub CLI (`gh`), tudo de uma vez

Se tiver o [GitHub CLI](https://cli.github.com) instalado:

```bash
gh auth login          # só na primeira vez
gh repo create gota --source=. --public --push
```

Isso cria o repositório e já envia o código.

---

## Depois: publicar na Vercel a partir do GitHub

Com o código no GitHub, dá para conectar à Vercel e ela republica sozinha a cada
mudança — veja o `PUBLICAR.md` (Caminho B).

---

### Observação

A pasta `node_modules` e a `dist` **não** vão para o GitHub de propósito (estão
no `.gitignore`) — quem baixar o projeto roda `npm install` para recriá-las.
