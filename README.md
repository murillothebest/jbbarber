# JB Barber

Trabalho da disciplina — site estático em HTML, CSS e JavaScript.

Site da barbearia **JB Barber** (Elevando Autoestima), com serviços, agendamento pelo EiBarber, WhatsApp e redes sociais.

## Arquivos do projeto

```
JB BARBER/
├── index.html          → site principal
├── mapa-do-site.html   → mapa do site (entregável)
├── css/styles.css      → estilos
├── js/main.js          → menu mobile e animações
├── images/             → logo e imagens
└── README.md
```

## Integrantes

| Nome | RA |
|------|-----|
| Ricardo Alves Pacheco | 3025100851 |
| Milena Lucas Capuchinho | 3025104672 |
| Guilherme Dias de França | 3025103579 |
| Lucas Dias Gonçalves Silvestre | 3025104506 |
| Murillo Tadeu Araujo Seara | 3025100986 |

## Como rodar localmente

Não precisa instalar nada. Só abrir o arquivo no navegador:

1. Entre na pasta do projeto
2. Dê duplo clique em **`index.html`**
3. O site abre no Chrome, Edge ou outro navegador

Se preferir usar o VS Code / Cursor com Live Server, abra a pasta e use a extensão **Live Server** no `index.html`.

Para ver o mapa do site, abra **`mapa-do-site.html`**.

## Como subir no GitHub

### 1. Criar o repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique em **New repository** (ou **+** → **New repository**)
3. Nome sugerido: `jb-barber` (ou o que o professor pedir)
4. Deixe **Public** ou **Private**, conforme a atividade
5. **Não** marque “Add a README” (já temos um aqui)
6. Clique em **Create repository**

### 2. Enviar os arquivos pelo terminal

Abra o PowerShell ou CMD **dentro da pasta do projeto** (`JB BARBER`) e rode na ordem:

```bash
git init
git add .
git commit -m "Site JB Barber - trabalho HTML"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/jb-barber.git
git push -u origin main
```

Troque `SEU-USUARIO/jb-barber` pela URL do repositório que você criou no GitHub.

Na primeira vez o GitHub pode pedir login (navegador ou token).

### 3. Conferir

Atualize a página do repositório no GitHub. Deve aparecer `index.html`, pasta `css`, `js`, `images`, etc.

## Como “exportar” / entregar o trabalho

Este site **não usa React nem npm** — não tem `npm run build`. Os arquivos HTML/CSS/JS **já são o site pronto**.

### Opção A — Entregar a pasta (zip)

1. Selecione a pasta **`JB BARBER`**
2. Botão direito → **Enviar para** → **Pasta compactada**
3. Envie o `.zip` no Classroom ou onde o professor pedir

### Opção B — Entregar link do GitHub

Depois do passo **Como subir no GitHub**, copie o link do repositório e cole na entrega.

Exemplo: `https://github.com/seu-usuario/jb-barber`

### Opção C — Publicar online (GitHub Pages) — opcional

Se quiser um link que abre o site na internet:

1. No repositório no GitHub: **Settings** → **Pages**
2. Em **Source**, escolha **Deploy from a branch**
3. Branch: **main**, pasta: **/ (root)**
4. Salve e aguarde alguns minutos
5. O link fica em: `https://SEU-USUARIO.github.io/jb-barber/`

Para o PowerPoint, tire print de:

- `index.html` (telas do site)
- `mapa-do-site.html` (mapa do site)
- Trechos do código HTML (como o professor pediu)

## Links usados no site

| Função | URL |
|--------|-----|
| Agendamento | https://eibarber.com.br/ |
| WhatsApp | https://wa.me/message/AIS3YHUNLGE2I1 |
| Instagram | https://www.instagram.com/jb.barber0/ |
| Linktree | https://linktr.ee/jb.barber |
| Telegram | https://t.me/JBbarbeiro |

## Serviços

| Serviço | Valor |
|---------|-------|
| Corte | R$ 45 (por agendamento) |
| Barba | R$ 20 |
| Sobrancelha | R$ 15 |
