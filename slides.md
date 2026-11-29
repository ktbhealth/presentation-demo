---
theme: '@ktbhealth/slidev-theme-ktb'
colorSchema: light
title: 'KTB Health no HackBrasil'
info: 'HackBrasil. Prontuário escrito durante a consulta, não depois.'
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 3min
timer: countdown
---

<div class="ktb-eyebrow">HackBrasil · 2026</div>

<KtbLogo size="lg" class="mt-8" />

<div class="pt-8 text-xl text-muted-foreground">
Quanto tempo o médico olhou para você,<br />
e quanto tempo olhou para a tela?
</div>

<div class="mt-8 flex items-end justify-center gap-1.5">
<div
v-for="h in [14, 26, 40, 22, 52, 34, 62, 30, 48, 20, 56, 32, 44, 18, 50, 28, 38, 16]"
:key="h"
:style="{ height: h + 'px' }"
class="w-1.5 rounded-full"
:class="h > 40 ? 'bg-primary/50' : 'bg-primary/30'"
></div>
</div>

<div class="pt-8 text-5xl font-semibold leading-tight">
O médico decide.
</div>
<div class="text-5xl font-semibold leading-tight text-primary">
A KTB Health registra.
</div>

<div class="pt-6 text-lg text-muted-foreground">
Documento clínico pronto para revisão.
</div>

<div class="absolute bottom-12 left-14 right-14 flex justify-center">
<Badge variant="secondary" class="text-xs">Trilha: Saúde &amp; bem-estar</Badge>
</div>

<div class="absolute bottom-4 left-14 right-14 text-center text-xs text-muted-foreground/70">
Emanuel Corrêa Carneiro · Luis Emidio · Vinicius Emidio Bosi
</div>

<!--
Tempo ~20s

FALA:
Na sua última consulta, quanto tempo o médico olhou para você, e quanto tempo olhou para a tela? Somos o Emanuel, o Luis e o Vinicius, da KTB Health, e a gente construiu algo para devolver esse tempo. O médico decide. A KTB Health registra.
-->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

<div class="mt-6 flex items-end justify-center gap-24">
<div class="text-center">
<div class="text-8xl font-bold leading-none text-muted-foreground/40">27%</div>
<div class="mt-4 text-xl text-muted-foreground">com o paciente</div>
</div>
<div class="text-center">
<div class="text-8xl font-bold leading-none text-primary">49%</div>
<div class="mt-4 text-xl">prontuário e burocracia</div>
</div>
</div>

<div class="mx-auto mt-10 h-16 w-full max-w-4xl overflow-hidden rounded-md bg-muted flex">
<div class="h-16 bg-primary/35" style="width: 27%"></div>
<div class="h-16 bg-primary" style="width: 49%"></div>
</div>
<div class="mx-auto mt-2 flex w-full max-w-4xl justify-between text-xs text-muted-foreground">
<span>dia de trabalho medido</span>
<span>estudo com 57 médicos</span>
</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Para cada hora com o paciente,</div>
<div class="text-2xl font-semibold leading-snug text-primary">quase o dobro de prontuário.</div>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
Fonte: Sinsky C. et al. Annals of Internal Medicine, 2016;165(11):753-760.
</div>

<!--
Tempo ~25s

FALA:
Isso não é impressão. Um estudo com 57 médicos, publicado na Annals of Internal Medicine: só 27% do dia vai para o paciente; quase metade, para prontuário e burocracia. Para cada hora de consulta, quase o dobro de papelada. O médico atende. Mas quem documenta?
-->

---

<div class="ktb-eyebrow">A solução</div>

# O que é a KTB Health

Escreve o rascunho do prontuário enquanto a consulta acontece.

<Badge variant="secondary" class="mt-4 text-xs">Já em produção</Badge>

<div class="mt-8 flex items-start justify-between">
<template v-for="(st, i) in [
{ t: 'Escuta', d: 'a consulta, com consentimento', p: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'] },
{ t: 'Transcreve', d: 'o áudio vira texto', p: ['M2 10v3', 'M6 6v11', 'M10 3v18', 'M14 8v7', 'M18 5v13', 'M22 10v3'] },
{ t: 'Estrutura', d: 'a anamnese, com evidências', p: ['M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M12 11h4', 'M12 16h4', 'M8 11h.01', 'M8 16h.01'] },
{ t: 'Médico revisa', d: 'edita e aprova', p: ['M13 21h8', 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5 .83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'] },
]" :key="st.t">
<div class="flex w-44 flex-col items-center text-center">
<div :class="['flex h-16 w-16 items-center justify-center rounded-full', i === 3 ? 'bg-primary text-white' : 'bg-primary/10 text-primary']">
<svg viewBox="0 0 24 24" class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path v-for="d in st.p" :key="d" :d="d" /></svg>
</div>
<div :class="['mt-3 text-base font-semibold', i === 3 ? 'text-primary' : '']">{{ st.t }}</div>
<div class="text-sm leading-snug text-muted-foreground">{{ st.d }}</div>
</div>
<svg v-if="i < 3" viewBox="0 0 24 24" class="mt-5 h-6 w-6 shrink-0 text-primary/50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
</template>
</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Presencial, teleconsulta ou telefone.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Sem mudar o fluxo do médico.</div>
</div>

<div class="mt-4 text-sm text-muted-foreground">
Exporta PDF, FHIR R4 e openEHR · Portais do paciente e da secretária
</div>

<!--
Tempo ~24s

FALA:
A KTB Health não é mockup, já está no ar. O que ela é: um rascunho de prontuário escrito enquanto a consulta acontece. O fluxo é simples: ela escuta, transcreve, estrutura a anamnese com evidências e entrega para o médico revisar, editar e aprovar. Funciona presencial, em teleconsulta ou no telefone, sem mudar o fluxo do médico. E exporta PDF, FHIR R4 e openEHR, com portais para o paciente e a secretária. Agora, os números.
-->

---

<div class="ktb-eyebrow">Prova</div>

# O que a gente já mede

<div class="grid grid-cols-2 gap-8 pt-4 text-center">

<div class="rounded-2xl border border-primary/20 bg-primary/5 p-6">
<div class="text-7xl font-bold leading-none text-primary">13<span class="text-3xl">s</span></div>
<div class="mt-3 text-base font-semibold">para transcrever uma consulta de 2min 40s</div>
<div class="mt-1 text-xs text-muted-foreground">Workers AI Whisper, em produção</div>
</div>

<div class="rounded-2xl border border-primary/20 bg-primary/5 p-6">
<div class="text-7xl font-bold leading-none text-primary">~10<span class="text-3xl">%</span></div>
<div class="mt-3 text-base font-semibold">de erro (WER) em pt-BR clínico</div>
<div class="mt-1 text-xs text-muted-foreground">eval suite: 24 consultas autorais, 8 especialidades</div>
</div>

</div>

<div class="mt-6 rounded-2xl border border-primary/20 bg-primary/5 px-6 py-4 text-center">
<div class="text-base font-semibold leading-snug">O médico não precisa confiar: cada uma das 8 seções da anamnese traz a fala original como evidência.</div>
<div class="mt-2 text-xs text-muted-foreground">queixa principal · HDA · antecedentes · alergias · medicamentos · exame físico · hipóteses · conduta</div>
</div>

<div class="mt-4 text-sm text-muted-foreground">
Sem digitar uma linha: o tempo volta para o paciente.
</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Medimos o que o médico sente:</div>
<div class="text-2xl font-semibold leading-snug text-primary">menos tela, mais paciente.</div>
<div class="mt-1 text-sm text-muted-foreground">e o prontuário sai pronto para interoperar: PDF, FHIR R4 e openEHR.</div>
</div>

<div class="mt-6 flex justify-center">
<Badge variant="secondary" class="text-sm">Demo ao vivo: no encerramento</Badge>
</div>

<!--
Tempo ~26s

FALA:
Medido em produção: observamos uma consulta de quase três minutos virar transcrição em 13 segundos. O erro, em torno de 10% em português clínico, vem de um eval local: um eval suite com 24 consultas autorais em 8 especialidades, com train e heldout, medindo WER, entidades e calibração por etapa. O médico não precisa confiar na IA: cada uma das 8 seções da anamnese vem com a fala original como evidência, e o prontuário sai em PDF, FHIR R4 e openEHR. Sem digitar uma linha: menos tela, mais paciente. Mas nada disso substitui a decisão do médico.
-->

---

<div class="ktb-eyebrow">Posicionamento</div>

# O que a KTB Health nunca faz

<div class="mt-8 text-4xl font-semibold leading-snug">
A IA rascunha.<br />
<span class="text-primary">O médico decide.</span>
</div>

<div class="mt-8 grid grid-cols-3 gap-4">
<div
v-for="n in [
{ t: 'Nunca emite diagnóstico', d: 'sem laudo, sem hipótese clínica' },
{ t: 'Nunca decide conduta ou tratamento', d: 'decisão é ato médico, sempre' },
{ t: 'Nunca sugere o que o médico deveria pensar', d: 'sem vieses, sem segunda opinião automática' }
]"
:key="n.t"
class="rounded-2xl border border-primary/20 bg-primary/5 p-5"
>
<div class="text-base font-semibold leading-snug">{{ n.t }}</div>
<div class="mt-2 text-sm leading-snug text-muted-foreground">{{ n.d }}</div>
</div>
</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico revisa, edita e aprova.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Nada entra no prontuário sem assinatura.</div>
</div>

<!--
Tempo ~24s

FALA:
O que diferencia a KTB Health não é o que ela faz, é o que ela nunca faz. A IA rascunha, o médico decide. Nunca emite diagnóstico, nunca decide conduta ou tratamento, nunca sugere o que o médico deveria pensar. Human-in-the-loop não é um recurso: é o produto inteiro. O médico revisa, edita e aprova. Nada entra no prontuário sem a assinatura do médico. E a privacidade e a interoperabilidade não entram como feature: entram na arquitetura.
-->

---

<div class="ktb-eyebrow">Técnica e privacidade</div>

# Feito para produção, não para demo

<div class="mt-8 text-center">
<div class="text-4xl font-semibold leading-tight">LGPD por arquitetura,</div>
<div class="text-4xl font-semibold leading-tight text-primary">não por disclaimer.</div>
</div>

<div class="mt-10 grid grid-cols-2 gap-10 text-left">

<div>
<div class="text-base font-semibold text-primary">Stack</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Cloudflare Workers + D1, filas, Whisper</div>
<div>Exportadores FHIR R4 e openEHR</div>
<div>RBAC, multi-tenant, auditoria</div>
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Privacidade</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Consentimento explícito, acesso revogável</div>
<div>Criptografia por tenant</div>
<div>Dados sintéticos, self-host mediante acordo</div>
</div>
</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Privacidade e interoperabilidade:</div>
<div class="text-2xl font-semibold leading-snug text-primary">restrições de arquitetura, não features.</div>
</div>

<!--
Tempo ~27s

FALA:
E foi feito para produção, não para demo. O resumo é um só: LGPD por arquitetura, não por disclaimer. Na stack: monorepo TypeScript na Cloudflare, Whisper na transcrição, exportadores FHIR R4 e openEHR, RBAC, multi-tenant e auditoria. Na privacidade: consentimento explícito e revogável, criptografia por tenant, dados sintéticos e self-host mediante acordo. E é exatamente isso que vocês vão ver agora, ao vivo.
-->

---

<div class="ktb-eyebrow">Obrigado · HackBrasil</div>

<KtbLogo size="lg" class="mt-8" />

<div class="mt-8 text-5xl font-semibold leading-tight">O médico olha para o paciente.</div>
<div class="text-5xl font-semibold leading-tight text-primary">A KTB Health registra.</div>

<div class="mt-8 text-lg text-muted-foreground">
Lembra da pergunta do começo? O tempo de volta é a resposta.
</div>

<div class="mt-6 text-base font-medium">
github.com/ktbhealth/product
<span class="font-normal text-muted-foreground">· código aberto, clone e rode local</span>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
<span class="font-semibold">KTB</span> vem da raiz semítica k-t-b, de "escrever": <em>katava</em> (<bdi dir="rtl">כתב</bdi>).
</div>

<!--
Tempo ~18s

FALA:
Lembra da pergunta do começo? Com a KTB Health, o médico olha para o paciente. O resto, a gente registra. Obrigado. E agora, ao vivo: uma consulta de verdade.
-->
