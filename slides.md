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

<div class="pt-8"><span class="ktb-chip">Trilha: Saúde &amp; bem-estar</span></div>

<div class="mt-14 flex items-start justify-center gap-10">

<div class="flex flex-col items-center">
<div class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-lg font-semibold text-primary">?</div>
<div class="mt-3 text-sm font-medium">Participante 1</div>
</div>

<div class="flex flex-col items-center">
<div class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-lg font-semibold text-primary">?</div>
<div class="mt-3 text-sm font-medium">Participante 2</div>
</div>

<div class="flex flex-col items-center">
<div class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-lg font-semibold text-primary">?</div>
<div class="mt-3 text-sm font-medium">Participante 3</div>
</div>

<div class="flex flex-col items-center">
<div class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-lg font-semibold text-primary">?</div>
<div class="mt-3 text-sm font-medium">Participante 4</div>
</div>

</div>

<!-- Abertura ~20s. Apresente o problema em uma frase. O chip mostra a trilha: Saúde & bem-estar. -->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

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

<!-- ~30s. Foco no custo: documentar compete com atender. Impacto é um dos 4 critérios com mesmo peso. -->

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

<!-- ~30s. Quatro verbos: escuta, transcreve, estrutura, entrega. Feche com o chip Human-in-the-loop. -->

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

<div class="pt-4 text-sm text-muted-foreground">
Alinhado à trilha Saúde &amp; bem-estar: nenhuma função de diagnóstico ou prescrição automática, em nenhuma camada do produto.
</div>

<!-- ~30s. ELEGIBILIDADE: a trilha de saúde exclui diagnóstico/prescrição automática. Este slide é a prova de conformidade. Fale devagar aqui. -->

---

<div class="ktb-eyebrow">Demo</div>

# Do áudio à anamnese

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div>

### O fluxo

1. Médico inicia a consulta
2. KTB escuta e transcreve em pt-BR
3. A anamnese se estrutura sozinha
4. Cada afirmação cita o trecho da consulta
5. Médico revisa, ajusta e aprova

</div>
<div>

<div class="ktb-card">

### O que o médico recebe

- Anamnese pronta por seções clínicas
- Citações que provam cada informação
- Confiança por campo, para revisão rápida
- PDF para o prontuário, com assinatura

</div>

<div class="ktb-muted-band mt-4 text-xs text-muted-foreground">
Auditável ponta a ponta. Sem caixa preta.
</div>

</div>

</div>

<!-- ~60s. O vídeo PRECISA mostrar o produto funcionando (regulamento 7.2). Mostre: consulta de exemplo, transcrição, anamnese com citações, médico aprovando. Dados sintéticos. -->

---

<div class="ktb-eyebrow">Privacidade</div>

# O dado clínico fica onde deveria

A arquitetura inteira foi desenhada para proteger o paciente.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div class="ktb-card">

### No dispositivo primeiro

- Áudio processado no navegador do médico
- Servidor só entra como fallback, por exceção
- Transcrição local antes de qualquer nuvem

</div>
<div class="ktb-card">

### Compliance por desenho

- Dados sintéticos na demo e nos testes
- Deploy on-premise possível (sem dado sair do hospital)
- LGPD por arquitetura, não por disclaimer

</div>

</div>

<!-- ~30s. Dados sintéticos (exigência da trilha), áudio no cliente primeiro, LGPD por desenho, on-premise. -->

---

<div class="ktb-eyebrow">Por que agora</div>

# O prontuário do futuro não é um formulário

- **Documentação ambiente** é a próxima fronteira da saúde digital
- O médico brasileiro carrega uma carga que a tecnologia já resolve
- Quem chegar primeiro com confiança e compliance define a categoria

<div class="pt-6 text-sm text-muted-foreground">
KTB Health é uma plataforma de documentação. O julgamento clínico continua 100% humano.
</div>

<!-- ~20s. Visão de mercado, sem jargão técnico. Feche a tese: ferramenta de documentação, nunca de decisão. -->

---

<div class="ktb-eyebrow">Roadmap</div>

# O que vem depois

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<div class="ktb-card">

### Próximas entregas

- **Canal próprio de consulta:** a KTB vira o ambiente, não só a captura
- **App desktop:** captura de qualquer chamada, em qualquer app
- **Histórico do paciente:** contexto entre consultas
- Domínio próprio do produto

</div>
<div class="ktb-card">

### O compromisso

- Documentação, nunca decisão clínica
- Cada feature passa pelo filtro do posicionamento
- O médico no comando, sempre

</div>
</div>

<!-- Opcional se o tempo apertar. ~15s. Mostra ambição sem prometer demais. -->

---

# Obrigado

<div class="ktb-cta mt-8">

KTB Health. Documentação de consulta com o médico no comando.

<div class="pt-6 text-lg font-medium">
github.com/ktbhealth
</div>

</div>

<!-- ~10s. Encerre com github.com/ktbhealth. O repo é público e criado durante o evento (regulamento 6.1). -->
