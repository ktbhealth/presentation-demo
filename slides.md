---
theme: '@ktbhealth/slidev-theme-ktb'
colorSchema: light
title: 'KTB Health no HackBrasil'
info: 'HackBrasil. Documentação de consultas sem tirar o médico do atendimento.'
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 3min
timer: countdown
---

<div class="ktb-eyebrow">HackBrasil · 2026</div>

<KtbLogo size="lg" class="mt-4" />

<div class="pt-4 text-xl text-muted-foreground">
Documento clínico pronto para revisão.
</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico decide.</div>
<div class="text-2xl font-semibold leading-snug text-primary">A KTB Health registra.</div>
</div>

<div class="pt-6 flex items-center gap-3">
<Badge variant="secondary">Trilha: Saúde &amp; bem-estar</Badge>
</div>

<div class="mt-10 flex items-start justify-center gap-6">

<div
v-for="p in [
{ name: 'Emanuel Corrêa Carneiro', initials: 'EC', photo: '/team/emanuel-correa-carneiro.jpg' },
{ name: 'Luis Emidio', initials: 'LE', photo: '/team/luis-emidio.jpg' },
{ name: 'Vinicius Emidio Bosi', initials: 'VB', photo: '/team/vinicius-emidio-bosi.jpg' },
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

<!--
Tempo ~15s

FALA:
Na sua última consulta, quanto tempo o médico olhou para você, e quanto tempo olhou para a tela? Somos o Emanuel, o Luis e o Vinicius, da KTB Health, e a gente quer devolver esse tempo. O médico decide. A KTB Health registra.
-->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

<div class="mt-8 max-w-3xl space-y-5 text-left">
<div class="flex items-center gap-4">
<div class="w-56 shrink-0 text-base">Com o paciente</div>
<div class="h-9 flex-1 rounded-md bg-muted"><div class="h-9 rounded-md bg-primary/35" style="width: 27%"></div></div>
<div class="w-14 text-right text-2xl font-bold">27%</div>
</div>
<div class="flex items-center gap-4">
<div class="w-56 shrink-0 text-base font-semibold">Prontuário e burocracia</div>
<div class="h-9 flex-1 rounded-md bg-muted"><div class="h-9 rounded-md bg-primary" style="width: 49%"></div></div>
<div class="w-14 text-right text-2xl font-bold text-primary">49%</div>
</div>
<div class="mt-2 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Para cada hora com o paciente,</div>
<div class="text-2xl font-semibold leading-snug text-primary">quase 2 horas de prontuário.</div>
</div>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
Fonte: Sinsky C. et al. Annals of Internal Medicine, 2016;165(11):753-760.
</div>

<!--
Tempo ~20s

FALA:
Um estudo com 57 médicos: só 27% do dia vai para o paciente, quase metade para prontuário. Para cada hora de consulta, quase duas de papelada. O médico atende. Mas quem documenta?
-->

---

<div class="ktb-eyebrow">O produto</div>

# O que é a KTB Health

Uma plataforma de documentação clínica. Em produção, no ar.

<div class="mt-8 flex items-start justify-between">
<template v-for="(st, i) in [
{ t: 'Escuta', d: 'a consulta, com consentimento', p: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'] },
{ t: 'Transcreve', d: 'o áudio vira texto', p: ['M2 10v3', 'M6 6v11', 'M10 3v18', 'M14 8v7', 'M18 5v13', 'M22 10v3'] },
{ t: 'Estrutura', d: 'a anamnese, com evidências', p: ['M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M12 11h4', 'M12 16h4', 'M8 11h.01', 'M8 16h.01'] },
{ t: 'Médico revisa', d: 'edita e aprova', p: ['M13 21h8', 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5 83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'] },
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

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Presencial, teleconsulta ou telefone.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Sem mudar o fluxo do médico.</div>
</div>

<!--
Tempo ~15s

FALA:
A KTB Health documenta: escuta a consulta, transcreve, estrutura a anamnese com evidências e entrega o rascunho para o médico revisar. E não é mockup: está no ar, e a gente mostra ao vivo.
-->

---

<div class="ktb-eyebrow">A demo</div>

# O que vocês vão ver ao vivo

<div class="mt-6 grid grid-cols-2 gap-x-10 gap-y-3 text-left">
<div v-for="(item, i) in [
'Consentimento explícito antes de gravar',
'Consulta gravada ou áudio enviado',
'Transcrição com Whisper',
'Anamnese estruturada com evidências',
'Médico edita e aprova a nota',
'Exporta PDF, FHIR R4 e OpenEHR',
'Paciente e secretária no mesmo fluxo',
]" :key="item" class="flex items-start gap-3">
<div class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{{ i + 1 }}</div>
<div class="text-base leading-snug">{{ item }}</div>
</div>
</div>

<!--
Tempo ~15s

FALA:
Consentimento, gravação, transcrição, anamnese com evidência, revisão do médico, exportação e os portais do paciente e da secretária. Tudo isso, ao vivo.
-->

---

<div class="ktb-eyebrow">Posicionamento</div>

# O que a KTB Health nunca faz

Human-in-the-loop não é um recurso. É o produto inteiro.

- Nunca emite diagnóstico
- Nunca decide conduta ou tratamento
- Nunca sugere o que o médico deveria pensar

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico revisa, edita e aprova.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Nada entra no prontuário sem assinatura.</div>
</div>

<!--
Tempo ~15s

FALA:
A KTB Health nunca diagnostica, nunca decide conduta, nunca diz ao médico o que pensar. Nada entra no prontuário sem a assinatura do médico.
-->

---

<div class="ktb-eyebrow">Técnica e privacidade</div>

# Feito para produção, não para demo

<div class="grid grid-cols-2 gap-10 pt-5 text-left">

<div>
<div class="text-base font-semibold text-primary">Técnica</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Cloudflare Workers + D1, filas, Whisper</div>
<div>Exportadores FHIR R4 e OpenEHR</div>
<div>RBAC, multi-tenant, auditoria, ZK por tenant</div>
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Privacidade</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Consentimento explícito, acesso revogável</div>
<div>Dados sintéticos, self-host mediante acordo</div>
<div>LGPD por arquitetura, não por disclaimer</div>
</div>
</div>

</div>

<!--
Tempo ~20s

FALA:
Tecnicamente: monorepo TypeScript na Cloudflare, Whisper na transcrição, FHIR e OpenEHR prontos, RBAC e criptografia por tenant. E LGPD por arquitetura: consentimento explícito, dados sintéticos, self-host mediante acordo.
-->

---

<div class="ktb-eyebrow">Métricas</div>

# O que a gente já mede

<div class="grid grid-cols-2 gap-10 pt-5 text-left">

<div>
<div class="text-base font-semibold text-primary">Tempo até a nota</div>
<div class="mt-2 text-sm leading-snug text-muted-foreground">Consulta de 2min40s → transcrição em <b>13s</b> (Workers AI Whisper, produção)</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Qualidade da transcrição</div>
<div class="mt-2 text-sm leading-snug text-muted-foreground">WER <b>~10%</b> em pt-BR clínico (24 consultas autorais no eval suite)</div>
</div>

</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Medimos o que o médico sente:</div>
<div class="text-2xl font-semibold leading-snug text-primary">menos tela, mais paciente.</div>
</div>

<!--
Tempo ~15s

FALA:
Medido em produção: uma consulta de quase três minutos vira transcrição em 13 segundos, com WER em torno de 10% em português clínico, avaliado num cohort de 24 consultas autorais. O resto da nota é revisão do médico.
-->

---

# Obrigado

<div class="mt-10 border-l-4 border-primary pl-6">
<div class="text-4xl font-semibold leading-snug">O médico olha para o paciente.</div>
<div class="text-4xl font-semibold leading-snug text-primary">A KTB Health registra.</div>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
<span class="font-semibold">KTB</span> vem da raiz semítica k-t-b, de "escrever": <em>katava</em> (<bdi dir="rtl">כתב</bdi>).
</div>

<!--
Tempo ~10s

FALA:
Lembra da pergunta do começo? Com a KTB Health, o médico olha para o paciente. O resto, a gente registra. Obrigado!
-->
