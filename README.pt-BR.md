<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gabrielSantosLima/harness/main/web/assets/logo-dark.svg">
  <img src="https://raw.githubusercontent.com/gabrielSantosLima/harness/main/web/assets/logo.svg" alt="harness" width="112" />
</picture>

# harness

Um harness universal e agnóstico de stack para configurar projetos, com uma biblioteca reutilizável de skills.

[![CI](https://github.com/gabrielSantosLima/harness/actions/workflows/ci.yml/badge.svg)](https://github.com/gabrielSantosLima/harness/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://gabrielSantosLima.github.io/harness/)
[![Release](https://img.shields.io/github/v/release/gabrielSantosLima/harness?label=release)](https://github.com/gabrielSantosLima/harness/releases)
[![Licença: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.md) | [Português (Brasil)](README.pt-BR.md) | [Español](README.es.md)

</div>

Ele configura qualquer repositório com a mesma base:

- um único `AGENTS.md` com os comandos do projeto, regras de idioma, política de
  commits, política de releases, contrato de CI/build, acesso às skills e regras
  de segurança;
- Conventional Commits e uma política segura de staging;
- Semantic Versioning, uma GitHub Action `Release` manual e release notes
  geradas;
- workflows de CI, build e deploy escolhidos por projeto;
- `.agents/`, a biblioteca de skills como submodule fixado ou cópia;
- `.harness.json`, o estado de setup versionado usado para atualizações e
  auditoria de drift.

Ele deliberadamente não cobre stacks, frameworks, dependências ou arquitetura.
Isso pertence aos projetos ou a skills opcionais futuras.

## Usar em um projeto

No repositório de destino, cole isto no agente:

```text
Use o harness em https://github.com/gabrielSantosLima/harness para configurar
este repositório. Leia setup/PROMPT.md nesse repositório e siga as instruções
exatamente.
```

O agente baixa o harness público em um diretório temporário, conduz a entrevista,
renderiza os arquivos, verifica o resultado e remove o clone. Nada é commitado,
enviado ou tagueado.

Se preferir trabalhar com um clone local:

```bash
git clone https://github.com/gabrielSantosLima/harness.git
cd harness
node scripts/render.mjs \
  --answers <answers.json> \
  --target <caminho-do-projeto> \
  --merge \
  --skills-mode submodule \
  --submodule https://github.com/gabrielSantosLima/harness.git \
  --commit "$(git rev-parse HEAD)"
node scripts/verify-setup.mjs <caminho-do-projeto>
```

Use `--skills-mode copy` em vez de `--submodule` quando o destino não puder usar
submodule. A entrevista pergunta qual modo usar.

Veja [`setup/PROMPT.md`](setup/PROMPT.md) para o bootstrap remoto e
[`setup/SETUP.md`](setup/SETUP.md) para o fluxo completo.

## Executar uma skill isolada

Para usar uma skill sem configurar o repositório, leia
[`skills/PROMPT.md`](skills/PROMPT.md) e cole o prompt com o ID da skill. O
agente baixa o harness em um diretório temporário, executa a skill e remove o
clone. Nada fica instalado permanentemente.

## Estrutura do repositório

```text
setup/
  PROMPT.md              Prompt de bootstrap remoto
  SETUP.md               O fluxo interativo
  decisions.md           Decisões travadas e regras da casa
  questions.md           Banco de perguntas
  verify.md              Definição de pronto
  harness.schema.json    Formato do .harness.json
  answers.example.json   Exemplo completo de respostas
guidelines/              Seções componíveis do AGENTS.md
templates/               Arquivos determinísticos copiados para os projetos
  AGENTS.md
  docs/RELEASE_TEMPLATE.*.md
  scripts/               release-notes, next-version, bump-version
  .github/               CI, build, release, deploy, template de PR
skills/                  Biblioteca universal de skills, agnóstica de agente
  project-setup/         Somente no harness
  commit-and-push/
  release-summary/
  release-cut/
  add-skill/
scripts/
  render.mjs             Renderiza os templates em um destino
  verify-setup.mjs       Verifica um repositório gerado
tests/
  run.mjs                Testes end-to-end
  pilot.mjs              Pilotos de criação, adoção e atualização
  fixtures/              Respostas para os cinco tipos de projeto
```

## Tipos de projeto

| Tipo | Artefato de build | Pergunta de deploy |
| --- | --- | --- |
| `web` | bundle estático | sim |
| `mobile` | pacote da plataforma | não |
| `desktop` | instalador ou arquivo | não |
| `library` | pacote ou arquivo | não |
| `data` | nenhum | sim |

O tipo apenas seleciona quais perguntas são feitas e quais jobs genéricos são
gerados. Nenhuma stack é inferida.

## Instruções para agentes e skills

O `AGENTS.md` é o único arquivo de instruções. Ele é lido nativamente por Codex,
Cline, OpenCode, Cursor e GitHub Copilot. O renderizador também cria duas pontes
finas para ferramentas com nome de arquivo próprio:

- `CLAUDE.md` importa o `AGENTS.md` e é o arquivo lido pelo Claude Code;
- `GEMINI.md` importa o `AGENTS.md` e é o arquivo lido pelo Gemini CLI por padrão.

As skills ficam em `.agents/skills/<id>/SKILL.md`, o caminho interoperável do
padrão Agent Skills. Codex, Cline, Gemini CLI, OpenCode, Cursor e Copilot o
descobrem nativamente. O Claude Code não varre esse caminho, então o `AGENTS.md`
continua instruindo o agente a ler o `SKILL.md` correspondente sob demanda; isso
funciona para qualquer agente que consiga ler arquivos.

Os projetos gerados referenciam a biblioteca pelo submodule `.agents/` com sparse
checkout limitado a `skills/`, ou recebem uma cópia quando o submodule não é
desejado. Nos dois modos o renderizador cria ou mescla `.opencode/opencode.json`
com a raiz ativa das skills, para o OpenCode carregar a biblioteca sem depender
apenas da descoberta por compatibilidade. Neste repositório, use o OpenCode com o
`.opencode/opencode.json` incluído, ou leia os arquivos de skill diretamente.
Adicione uma skill com [`skills/add-skill/SKILL.md`](skills/add-skill/SKILL.md).

## Requisitos

- Node.js 20 ou mais recente (renderizador, verificador e scripts de release).
- Git e o GitHub CLI (`gh`) para releases.
- Suporte a submodules no repositório de destino ao usar o modo submodule.

## Desenvolvimento

```bash
node tests/run.mjs        # executa a suíte end-to-end
node tests/pilot.mjs      # executa os pilotos de criação, adoção e atualização
node web/build.mjs --check # gera a documentação e verifica os links
```

Toda mudança em `templates/`, `guidelines/` ou `scripts/` deve manter a suíte
verde para os cinco tipos de projeto.

A documentação é publicada em <https://gabrielSantosLima.github.io/harness/>.
Veja [`docs/pilots.md`](docs/pilots.md) para os pilotos registrados, incluindo a
adoção de um repositório público real.

## Lançar o harness

O harness segue o próprio contrato:

```bash
gh workflow run release.yml -f bump=minor -f summary="..."
```

O workflow executa os testes, resolve a próxima versão a partir da última tag
`vX.Y.Z`, gera as notas a partir dos Conventional Commits e cria a release no
GitHub. A primeira release é `v0.1.0`.

## Licença

MIT. Veja [LICENSE](LICENSE).
