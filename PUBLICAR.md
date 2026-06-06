# Como publicar o Gota na Vercel

O projeto já está pronto para a Vercel (há um `vercel.json` que faz as telas
funcionarem direito quando alguém abre um link direto). Você tem **dois
caminhos** — escolha o que for mais confortável.

---

## Caminho A — pelo terminal (mais rápido, sem precisar de GitHub)

1. Abra o terminal **dentro da pasta do projeto** (`projetos/gota`).
2. Rode:

   ```bash
   npx vercel
   ```

3. Na primeira vez ele pede para **fazer login** (vai abrir o navegador — pode
   entrar com Google, GitHub ou e-mail). É gratuito.
4. Depois ele faz algumas perguntas. Pode aceitar tudo apertando **Enter**:
   - *Set up and deploy?* → **Y**
   - *Which scope?* → sua conta
   - *Link to existing project?* → **N**
   - *Project name?* → `gota` (ou Enter)
   - *In which directory is your code?* → **Enter** (já é a pasta atual)
   - Ele detecta sozinho que é **Vite** e configura o build.
5. Ao terminar, ele mostra um endereço de teste. Para gerar o link **público
   definitivo** (para mandar aos amigos), rode:

   ```bash
   npx vercel --prod
   ```

   O endereço final será algo como `https://gota.vercel.app`.

> Para publicar uma nova versão depois de mudar algo: rode `npx vercel --prod`
> de novo.

---

## Caminho B — pelo site, conectando ao GitHub (bom para atualizações)

1. Crie uma conta no [GitHub](https://github.com) (se ainda não tiver) e suba
   esta pasta para um repositório novo.
2. Entre em [vercel.com](https://vercel.com), clique em **Add New… → Project** e
   **importe** o repositório.
3. A Vercel reconhece o Vite automaticamente (build `npm run build`, saída
   `dist`). É só clicar em **Deploy**.
4. Pronto: a cada vez que você atualizar o código no GitHub, a Vercel
   republica sozinha.

---

## Coisas boas de saber

- **Funciona no celular** e dá para **instalar** ("adicionar à tela inicial"),
  com o ícone da gota — vira quase um app.
- Os dados ficam **no aparelho de cada pessoa** (no navegador). Cada amigo que
  abrir começa com o mesmo cenário de demonstração; o que ele testar fica só com
  ele. Nada é enviado para um servidor.
- Em apresentações, o botão **Resetar protótipo** (na tela *Perfil*) volta tudo
  ao estado inicial.
- É um **protótipo com dados simulados** — o aviso aparece nas telas para deixar
  isso claro a quem usar.
