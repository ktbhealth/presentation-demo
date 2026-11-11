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

<div class="ktb-eyebrow">HackBrasil · 2026</div>

# KTB Health

<div class="pt-6 text-xl text-muted-foreground">
Documento clínico pronto para revisão. O médico decide. A KTB Health registra.
</div>

<div class="pt-8 flex items-center gap-3">
<Badge variant="secondary">Trilha: Saúde &amp; bem-estar</Badge>
<Badge variant="outline">Pitch de 3 minutos</Badge>
</div>

<div class="mt-16 flex items-start justify-center gap-6">

<div
v-for="p in [
{ name: 'Emanuel Corrêa Carneiro', initials: 'EC', photo: '/team/emanuel-correa-carneiro.jpg' },
{ name: 'Luis Emidio', initials: 'LE', photo: '/team/luis-emidio.jpg' },
{ name: 'Vinicius Emidio Bosi', initials: 'VB', photo: '/team/vinicius-emidio-bosi.jpg' },
{ name: 'Mickeias Charles', initials: 'MC', photo: '/team/mickeias-charles.jpg' },
]"
:key="p.name"
class="flex w-48 flex-col items-center"
>
<Avatar class="h-20 w-20 ring-2 ring-primary/20 ring-offset-4 ring-offset-background">
<AvatarImage :src="p.photo" :alt="p.name" />
<AvatarFallback class="bg-primary/10 text-xl font-semibold text-primary">{{ p.initials }}</AvatarFallback>
</Avatar>
<div class="mt-4 text-center text-sm font-medium leading-tight">{{ p.name }}</div>
<div class="text-xs text-muted-foreground">KTB Health</div>
</div>

</div>

<div class="absolute bottom-16 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
github.com/ktbhealth
</div>

<!-- Abertura ~20s. Apresente o problema em uma frase. O chip mostra a trilha: Saúde & bem-estar. -->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

A consulta é onde a medicina acontece. O prontuário deveria acompanhar, não competir.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<Card>
<CardHeader><CardTitle>O custo invisível</CardTitle></CardHeader>
<CardContent>

- Consulta dura 15 a 30 minutos
- Anamnese estruturada leva mais 20
- Noite de papéis, abas e memória
- Adesão cai: voltar ao papel é mais rápido

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>O que se perde</CardTitle></CardHeader>
<CardContent>

- Detalhe que some da memória
- Contexto entre consultas
- Tempo de atenção do paciente
- Consistência do registro

</CardContent>
</Card>

</div>

<!-- ~30s. Foco no custo: documentar compete com atender. Impacto é um dos 4 critérios com mesmo peso. -->

---

<div class="ktb-eyebrow">O produto</div>

# O que é o KTB Health

Uma plataforma de documentação clínica para médicos.

- **Scribe ambiente**: capta, armazena, transcreve e processa o áudio da consulta
- **Estrutura a anamnese** com citações de evidência
- **Entrega o rascunho** para o médico revisar
- **Independente de canal**: presencial, teleconsulta em qualquer app ou telefone. Sem lock-in, sem mudar o fluxo do médico.

<div class="pt-6 flex items-center gap-3">
<Badge variant="secondary">Human-in-the-loop</Badge>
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

<Card class="mt-6 ring-primary/40 bg-primary/5">
<CardContent class="pt-6 text-lg">

> O médico revisa, edita e aprova. Nada entra no prontuário sem assinatura.

</CardContent>
</Card>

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
<div class="flex flex-col gap-4">

<Card>
<CardHeader><CardTitle>O que o médico recebe</CardTitle></CardHeader>
<CardContent>

- Anamnese pronta por seções clínicas
- Citações que provam cada informação
- Confiança por campo, para revisão rápida
- PDF para o prontuário, com assinatura

</CardContent>
</Card>

<div class="ktb-muted-band text-xs text-muted-foreground">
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

<Card>
<CardHeader><CardTitle>Consentimento e controle</CardTitle></CardHeader>
<CardContent>

- Captura só após consentimento explícito do paciente
- Áudio armazenado e processado sob controle do médico
- Opção de rodar 100% no próprio ambiente (on-premise, sem dado sair do hospital)

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>Compliance por desenho</CardTitle></CardHeader>
<CardContent>

- Dados sintéticos na demo e nos testes
- Deploy on-premise possível (sem dado sair do hospital)
- LGPD por arquitetura, não por disclaimer

</CardContent>
</Card>

</div>

<!-- ~30s. Dados sintéticos (exigência da trilha), consentimento explícito, LGPD por desenho, on-premise. -->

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

<Card>
<CardHeader><CardTitle>Próximas entregas</CardTitle></CardHeader>
<CardContent>

- **Canal próprio de consulta:** a KTB vira o ambiente, não só a captura
- **App desktop:** captura de qualquer chamada, em qualquer app
- **Histórico do paciente:** contexto entre consultas
- Domínio próprio do produto

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>O compromisso</CardTitle></CardHeader>
<CardContent>

- Documentação, nunca decisão clínica
- Cada feature passa pelo filtro do posicionamento
- O médico no comando, sempre

</CardContent>
</Card>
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
