---
theme: '@ktbhealth/slidev-theme-ktb'
colorSchema: light
title: 'KTB Health no HackBrasil'
info: 'HackBrasil. Documentação de consultas sem tirar o médico do atendimento.'
drawings:
  persist: false
transition: slide-left
mdc: true
---

# KTB Health

Documentação de consulta que acontece junto com o atendimento.

**HackBrasil. 2026.**

<div class="pt-12 text-lg text-muted-foreground">
Documento clínico pronto para revisão. O médico decide. A KTB Health registra.
</div>

---

<div class="ktb-eyebrow">O problema</div>

# O problema

A consulta é onde a medicina acontece. O prontuário deveria acompanhar, não competir.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div class="ktb-card">

### O custo invisível

- Consulta dura 15 a 30 minutos
- Anamnese estruturada leva mais 20
- Noite de papéis, abas e memória
- Adesão cai: voltar ao papel é mais rápido

</div>
<div class="ktb-card">

### O que se perde

- Detalhe que some da memória
- Contexto entre consultas
- Tempo de atenção do paciente
- Consistência do registro

</div>

</div>

---

<div class="ktb-eyebrow">O produto</div>

# O que é o KTB Health

Uma plataforma de documentação clínica para médicos.

- **Escuta o atendimento** em tempo real
- **Transcreve** áudio de consulta em pt-BR
- **Estrutura a anamnese** com citações de evidência
- **Entrega o rascunho** para o médico revisar

<div class="pt-6 flex items-center gap-3">
<span class="ktb-chip">Human-in-the-loop</span>
<span class="text-sm text-muted-foreground">Não diagnostica. Não decide. Não sugere conduta.</span>
</div>

---

<div class="ktb-eyebrow">Posicionamento</div>

# O que a KTB Health nunca faz

Human-in-the-loop não é um recurso. É o produto inteiro.

- Nunca emite diagnóstico
- Nunca decide conduta ou tratamento
- Nunca sugere o que o médico deveria pensar
- Nunca substitui julgamento clínico

<div class="ktb-card mt-6 text-left">

> O médico revisa, edita e aprova. Nada entra no prontuário sem assinatura.

</div>

---

<div class="ktb-eyebrow">Demo</div>

# Demo: do áudio à anamnese

Fluxo completo dentro de uma consulta de exemplo.

<div class="grid grid-cols-2 gap-6 pt-6 text-left text-sm">

<div>

1. Médico inicia consulta (visita, teleconsulta ou sala)
2. KTB captura áudio do ambiente ou do microfone
3. Transcrição em pt-BR com timestamps
4. LLM estrutura a anamnese por seções
5. Cada afirmação traz a citação do trecho
6. Médico revisa, ajusta e aprova

</div>
<div>

```txt
consulta.m4a        -> áudio bruto
transcricao.json    -> texto + timestamps
extracao.json       -> anamnese estruturada
citacoes.json       -> trecho -> afirmação
aprovacao.json      -> quem assinou, quando
```

<div class="ktb-muted-band mt-4 text-xs text-muted-foreground">
Auditável ponta a ponta. Sem caixa preta.
</div>

</div>

</div>

---

<div class="ktb-eyebrow">Arquitetura</div>

# Como funciona: arquitetura

Clean architecture com ports e adapters, em Effect TS.

```ts
// port: TranscriptionSource
// adapter: BrowserWhisper | ServerFallback | Future sources

interface AnamnesisPort {
  document(consultation: Consultation): Effect.Effect<Anamnesis>
}

// Cloudflare Workers + D1
// - auth e consultas (domínio)
// - extração e transcrição sob demanda
// - assets do frontend (TanStack Start + React)
```

<div class="pt-4 text-sm text-muted-foreground">
Effect para erros tipados, telemetria e execução resiliente.
</div>

---

<div class="ktb-eyebrow">Transcrição</div>

# Transcrição em camadas

Privacy first: computa no cliente antes de tocar o servidor.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div class="ktb-card">

### Tier 1: Whisper no browser

- Áudio nunca sai do dispositivo
- Transcrição instantânea no navegador
- pt-BR com vocabulário clínico

</div>
<div class="ktb-card">

### Tier 2: fallback no servidor

- Dispara só com baixa confiança
- Workers AI Whisper reprocessa o trecho
- Resultado substitui a transcrição local

</div>

</div>

<div class="ktb-muted-band mt-6 text-center text-sm">
Servidor como exceção, nunca como padrão. Áudio é dado sensível.
</div>

---

<div class="ktb-eyebrow">LLM</div>

# Providers de LLM

Trocar de modelo não deve exigir reescrever o domínio.

```ts
// port: LlmProvider
// adapters: Workers AI | Anthropic | OpenAI | Ollama

export const extractAnamnesis = (
  provider: LlmProvider,
  transcript: Transcript,
): Effect.Effect<StructuredAnamnesis, LlmError>
```

<div class="pt-4 text-sm text-muted-foreground">
Providers locais (Ollama) permitem deploy 100% on-premise. Compliance sem trade-off.
</div>

---

<div class="ktb-eyebrow">Privacidade</div>

# Privacidade e compliance

A arquitetura inteira foi desenhada para o dado clínico ficar onde deveria.

- **Áudio processado client-side primeiro** (ADR-0002)
- Fallback de servidor apenas sob demanda e por trecho
- Citações de evidência: toda afirmação rastreável ao áudio
- Deploy on-premise via Ollama: zero dado sai do hospital
- LGPD por desenho, não por disclaimer

<div class="pt-6 text-sm text-muted-foreground">
Documentar não pode significar expor o paciente.
</div>

---

<div class="ktb-eyebrow">Status</div>

# Estado do projeto

Monorepo ativo com domínio, infra e frontend.

- **Core:** domain model da consulta e anamnese (Effect)
- **Infra:** Cloudflare Workers, D1, ports/adapters
- **Web:** TanStack Start + React, UI kit shadcn/Base UI
- **Transcrição:** Whisper no browser + fallback servidor
- **Tema de slides:** `@ktbhealth/slidev-theme-ktb` (este deck)

---

<div class="ktb-eyebrow">Roadmap</div>

# Roadmap

O que vem depois do MVP.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div class="ktb-card">

### Próximas entregas

- **Call platform própria:** virar o canal, não só capturar
- **Desktop app (Tauri):** captura de qualquer app de chamada
- **Histórico do paciente:** contexto entre consultas
- Domínio próprio (`ktb.health`)

</div>
<div class="ktb-card">

### Posicionamento

- Documentação, nunca decisão clínica
- Auditoria e remoção de features adjacentes a decisão
- Conteúdo do landing e da home alinhados a essa tese
- Vídeo de 3 min do HackBrasil

</div>
</div>

---

# Obrigado

<div class="ktb-cta mt-8">

KTB Health. Documentação de consulta com o médico no comando.

<div class="pt-6 text-lg font-medium">
Perguntas? github.com/ktbhealth
</div>

</div>
