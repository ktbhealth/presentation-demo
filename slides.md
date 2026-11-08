---
theme: '@ktbhealth/slidev-theme-ktb'
colorSchema: light
title: 'KTB Health no HackBrasil'
info: 'HackBrasil. Documentacao de consultas sem tirar o medico do atendimento.'
drawings:
  persist: false
transition: slide-left
mdc: true
---

# KTB Health

Documentacao de consulta que acontece junto com o atendimento.

**HackBrasil. 2026.**

<div class="pt-12 text-lg text-muted-foreground">
Documento clinico pronto para revisao. O medico decide. A KTB Health registra.
</div>

---

# O problema

A consulta e onde a medicina acontece. O prontuario deveria acompanhar, nao competir.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div>

### O custo invisivel

- Consulta dura 15 a 30 minutos
- Anamnese estruturada leva mais 20
- Noite de papeis, abas e memoria
- Adesao cai: voltar ao papel e mais rapido

</div>
<div>

### O que se perde

- Detalhe que some da memoria
- Contexto entre consultas
- Tempo de atencao do paciente
- Consistencia do registro

</div>

</div>

---

# O que e o KTB Health

Uma plataforma de documentacao clinica para medicos.

- **Escuta o atendimento** em tempo real
- **Transcreve** audio de consulta em pt-BR
- **Estrutura a anamnese** com citacoes de evidencia
- **Entrega o rascunho** para o medico revisar

<div class="pt-6 text-sm text-muted-foreground">
Nao diagnostica. Nao decide. Nao sugere conduta.
</div>

---

# O que a KTB Health nunca faz

Human-in-the-loop nao e um recurso. E o produto inteiro.

- Nunca emite diagnostico
- Nunca decide conduta ou tratamento
- Nunca sugere o que o medico deveria pensar
- Nunca substitui julgamento clinico

<div class="pt-6 rounded border border-border p-4 text-left">

> O medico revisa, edita e aprova. Nada entra no prontuario sem assinatura.

</div>

---

# Demo: do audio a anamnese

Fluxo completo dentro de uma consulta de exemplo.

<div class="grid grid-cols-2 gap-6 pt-6 text-left text-sm">

<div>

1. Medico inicia consulta (visit, teleconsulta ou sala)
2. KTB captura audio do ambiente ou do mic
3. Transcricao em pt-BR com timestamps
4. LLM estrutura a anamnese por secoes
5. Cada afirmacao traz a citacao do trecho
6. Medico revisa, ajusta e aprova

</div>
<div>

```txt
consulta.m4a        -> audio bruto
transcricao.json    -> texto + timestamps
extracao.json       -> anamnese estruturada
citacoes.json       -> trecho -> afirmacao
aprovacao.json      -> quem assinou, quando
```

<div class="mt-4 text-xs text-muted-foreground">
Auditavel ponta a ponta. Sem caixa preta.
</div>

</div>

</div>

---

# Como funciona: arquitetura

Clean architecture com ports e adapters, em Effect TS.

```ts
// port: TranscriptionSource
// adapter: BrowserWhisper | ServerFallback | Future sources

interface AnamnesisPort {
  document(consultation: Consultation): Effect.Effect<Anamnesis>
}

// Worker Cloudflare + D1
// - auth e consultas (dominio)
// - fila de transcricao e extracao
// - assets do frontend (Vite + Vue)
```

<div class="pt-4 text-sm text-muted-foreground">
Effect para erros tipados, telemetria e execucao resiliente.
</div>

---

# Transcricao em camadas

Privacy first: computa no cliente antes de tocar o servidor.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div>

### Tier 1: browser Whisper

- Audio nunca sai do dispositivo
- Transcricao instantanea no navegador
- pt-BR medical vocabulary ajustado

</div>
<div>

### Tier 2: fallback no servidor

- Dispara so com baixa confianca
- Worker: Whisper/Deepgram
- Reprocessa trecho problemático

</div>

</div>

<div class="pt-6 text-center text-sm">
Servidor como excecao, nunca como padrao. Audio e dado sensivel.
</div>

---

# Providers de LLM

Trocar de modelo nao deve exigir reescrever o dominio.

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

# Privacidade e compliance

A arquitetura inteira foi desenhada para o dado clinico ficar onde deveria.

- **Audio processado client-side primeiro** (ADR-0002)
- Fallback de servidor apenas sob demanda e por trecho
- Citacoes de evidencia: toda afirmacao rastreavel ao audio
- Deploy on-premise via Ollama: zero dado sai do hospital
- LGPD por desenho, nao por disclaimer

<div class="pt-6 text-sm text-muted-foreground">
Documentar nao pode significar expor o paciente.
</div>

---

# Estado do projeto

Monorepo ativo com dominio, infra e frontend.

- **Core:** domain model da consulta e anamnese (Effect)
- **Infra:** Cloudflare Workers, D1, filas, ports/adapters
- **Web:** Vue 3 + Vite, UI kit shadcn/Base UI
- **Transcricao:** Whisper no browser + fallback servidor
- **Tema de slides:** `@ktbhealth/slidev-theme-ktb` (este deck)

---

# Roadmap

O que vem depois do MVP.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div>

### Proximas entregas

- **Call platform propria:** virar o canal, nao so capturar
- **Desktop app (Tauri):** captura de qualquer app de chamada
- Fallback tier com re-transcricao de baixa confianca
- i18n completo do codigo (termos clinicos preservados)

</div>
<div>

### Posicionamento

- Documentacao, nunca decisao clinica
- Auditoria e remocao de features adjacentes a decisao
- Conteudo do landing e da home alinhados a essa tese
- Video de 3 min do HackBrasil

</div>
</div>

---

# Obrigado

KTB Health. Documentacao de consulta com o medico no comando.

<div class="pt-10 text-lg">
Perguntas? <span class="text-primary">Vamos conversar.</span>
</div>

<div class="pt-6 text-sm text-muted-foreground">
github.com/ktbhealth
</div>
