---
title: Harness
description: A universal, stack-agnostic project setup harness and reusable skill library.
---

<section class="hero">
  <div class="hero-main">
    <div class="hero-badge"><span class="dot"></span> Setup manual / 01</div>
    <h1>A foundation for every <span class="grad">repository.</span></h1>
    <p class="lede">Harness gives any project the same strong starting point: agent guidelines, commit policy, releases, CI and a shared skill library. No stack assumed.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="start/getting-started.html">Get started <svg class="icon"><use href="#i-arrow"/></svg></a>
      <a class="btn btn-ghost" href="skills/skills.html">Explore skills</a>
    </div>
    <div class="hero-meta">
      <span><svg class="icon"><use href="#i-check"/></svg> MIT licensed</span>
      <span><svg class="icon"><use href="#i-terminal"/></svg> Node 20+</span>
      <span><svg class="icon"><use href="#i-spark"/></svg> Deterministic output</span>
    </div>
  </div>
  <div class="hero-visual">
    <div class="schematic">
      <div class="schematic-head"><span>Fig. 00</span><span>System overview</span></div>
      <svg class="schematic-canvas" viewBox="0 0 520 330" role="img" aria-label="Answers feed the renderer, which writes project files and the skills library.">
        <defs>
          <pattern id="schgrid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" class="sch-grid" fill="none"/></pattern>
          <marker id="arrowBlue" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="sch-arrow" d="M0 0l8 4-8 4z"/></marker>
          <marker id="arrowAmber" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="sch-arrow amber" d="M0 0l8 4-8 4z"/></marker>
        </defs>
        <rect width="520" height="330" fill="url(#schgrid)"/>
        <path class="sch-tick" d="M0 24h10M0 48h5M0 72h10M0 96h5M0 120h10M0 144h5M0 168h10M0 192h5M0 216h10M0 240h5M0 264h10M0 288h5M0 312h10"/>
        <path class="sch-tick" d="M520 24h-10M520 48h-5M520 72h-10M520 96h-5M520 120h-10M520 144h-5M520 168h-10M520 192h-5M520 216h-10M520 240h-5M520 264h-10M520 288h-5M520 312h-10"/>
        <path class="sch-wire" d="M180 70H188V166H195" marker-end="url(#arrowBlue)"/>
        <path class="sch-wire" d="M345 166H352V70H360" marker-end="url(#arrowBlue)"/>
        <path class="sch-wire signal" d="M270 206V214H435V220" marker-end="url(#arrowAmber)"/>
        <circle class="sch-dot" cx="180" cy="70" r="2.6"/>
        <circle class="sch-dot" cx="345" cy="166" r="2.6"/>
        <g><rect class="sch-box" x="10" y="30" width="170" height="80" rx="2"/><text class="sch-label" x="20" y="47">Input / 01</text><text class="sch-title" x="20" y="67">answers.json</text><text class="sch-sub" x="20" y="82">type · CI · release</text><text class="sch-sub" x="20" y="94">deploy · skills</text></g>
        <g><rect class="sch-box blue" x="195" y="126" width="150" height="80" rx="2"/><text class="sch-label" x="205" y="143">Core / 02</text><text class="sch-title" x="205" y="163">render.mjs</text><text class="sch-sub" x="205" y="178">deterministic</text><text class="sch-sub" x="205" y="190">templates</text></g>
        <g><rect class="sch-box" x="360" y="30" width="150" height="80" rx="2"/><text class="sch-label" x="370" y="47">Output / 03</text><text class="sch-title" x="370" y="67">project files</text><text class="sch-sub" x="370" y="82">AGENTS.md · CI</text><text class="sch-sub" x="370" y="94">workflows · config</text></g>
        <g><rect class="sch-box" x="360" y="220" width="150" height="70" rx="2"/><text class="sch-accent" x="370" y="237">Library / branch</text><text class="sch-title" x="370" y="257">skills</text><text class="sch-sub" x="370" y="272">.agents / submodule</text></g>
      </svg>
      <div class="schematic-foot"><span>answers → renderer → files</span><span class="ok">● 15/15 checks</span></div>
    </div>
  </div>
</section>
<div class="quick-strip"><span>Quick start</span><code>node scripts/render.mjs --answers answers.json --target ../my-project</code><a href="start/getting-started.html">Open guide →</a></div>

<section class="section">
  <div class="section-head">
    <span class="eyebrow"><svg class="icon"><use href="#i-layers"/></svg> Fig. 01 / Explore</span>
    <h2>Everything in one place</h2>
    <p>Short paths to the parts you need, from the first setup to day-two operations.</p>
  </div>
  <div class="cards-3">
    <a class="card" href="start/getting-started.html"><span class="card-icon"><svg class="icon"><use href="#i-rocket"/></svg></span><h3>Getting started</h3><p>Requirements, quick starts and your first fully configured repository.</p><span class="card-link">Start here <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="start/how-it-works.html"><span class="card-icon"><svg class="icon"><use href="#i-layers"/></svg></span><h3>How it works</h3><p>The interview, renderer and verifier model behind every setup.</p><span class="card-link">Understand the model <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="configure/configuration.html"><span class="card-icon"><svg class="icon"><use href="#i-sliders"/></svg></span><h3>Configuration</h3><p>Choose CI depth, versioning, deploy, hygiene files and delivery mode.</p><span class="card-link">See options <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="configure/ci-build-deploy.html"><span class="card-icon"><svg class="icon"><use href="#i-terminal"/></svg></span><h3>CI, build and deploy</h3><p>Generated workflows that match the depth and target you declared.</p><span class="card-link">Inspect workflows <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="skills/skills.html"><span class="card-icon"><svg class="icon"><use href="#i-spark"/></svg></span><h3>Skills</h3><p>Twelve reusable workflows for commits, releases, updates, design and more.</p><span class="card-link">Browse catalog <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="reference/reference.html"><span class="card-icon"><svg class="icon"><use href="#i-book"/></svg></span><h3>Reference</h3><p>Flags, state fields, workflow inputs and release template placeholders.</p><span class="card-link">Look it up <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="maintain/operations.html"><span class="card-icon"><svg class="icon"><use href="#i-wrench"/></svg></span><h3>Operations</h3><p>Update delivery, audit drift, recover releases and publish docs.</p><span class="card-link">Operate <svg class="icon"><use href="#i-arrow"/></svg></span></a>
    <a class="card" href="maintain/contributing.html"><span class="card-icon"><svg class="icon"><use href="#i-users"/></svg></span><h3>Contributing</h3><p>Keep the harness deterministic, tested and documented.</p><span class="card-link">Contribute <svg class="icon"><use href="#i-arrow"/></svg></span></a>
  </div>
</section>

## Configure a project

Paste this into the agent running in the target repository:

```text
Use the harness at https://github.com/gabrielSantosLima/harness to configure this
repository. Read setup/PROMPT.md from that repository and follow it exactly.
```

The agent fetches the public harness into a temporary directory, runs the
interview, renders the files, verifies the result and removes the clone. Nothing
is committed, pushed or tagged.

To run a single skill without configuring the repository, use the
[remote skill runner](skills/skills.md#run-a-skill-remotely).

## What it produces

- a single `AGENTS.md` with commands, language rules, commit policy, release
  policy, CI/build contract, skill access and safety rules;
- Conventional Commits and a safe staging policy;
- Semantic Versioning, a manual `Release` workflow and generated release notes;
- CI, build and deploy workflows chosen per project;
- `.agents/`, the skill library as a pinned submodule or a copy;
- `.harness.json`, the committed setup state used for updates and audits.

## Principles

- **Universal**: the same rules for every project, independent of tooling.
- **Deterministic**: templates and a renderer, not free-form generation.
- **Agent-agnostic**: `AGENTS.md`, `CLAUDE.md` and `GEMINI.md` bridges, plus files under `.agents/skills`.
- **Safe**: never commits, pushes, tags or overwrites user content on its own.

## Languages

The documentation is English only. The READMEs are also published in
[Portuguese](https://github.com/gabrielSantosLima/harness/blob/main/README.pt-BR.md)
and [Spanish](https://github.com/gabrielSantosLima/harness/blob/main/README.es.md).
