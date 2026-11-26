---
theme: '@ktbhealth/slidev-theme-ktb'
colorSchema: light
title: 'KTB Health no HackBrasil'
info: 'HackBrasil. Documentação de consultas sem tirar o médico do atendimento.'
drawings:
  persist: false
transition: slide-left
mdc: true
duration: 5min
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
Tempo ~20s

FALA:
Na sua última consulta, quanto tempo o médico olhou para você, e quanto tempo olhou para a tela? Somos o Emanuel, o Luis e o Vinicius, da KTB Health, e a gente quer devolver esse tempo. O médico decide. A KTB Health registra.
-->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

A consulta é onde a medicina acontece. O prontuário deveria acompanhar, não competir.

<div class="mt-8 max-w-3xl space-y-5 text-left">
<div class="text-sm font-medium text-muted-foreground">Como o médico divide o dia no consultório</div>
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
<div class="text-2xl font-semibold leading-snug text-primary">quase 2 horas de prontuário. E mais 1 a 2 por noite.</div>
</div>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
Fonte: Sinsky C. et al. Allocation of Physician Time in Ambulatory Practice. <em>Annals of Internal Medicine</em>, 2016;165(11):753-760. Observação direta de 57 médicos de 4 especialidades, EUA; horas noturnas por diário de 21 deles.
</div>

<!--
Tempo ~25s

FALA:
A resposta incomoda. Um estudo com 57 médicos mostrou que só 27% do dia vai para o paciente. Quase metade, 49%, vai para prontuário e burocracia. Para cada hora de consulta, quase duas de papelada, e ainda uma ou duas horas por noite. O médico atende. Mas quem documenta?
-->

---

<div class="ktb-eyebrow">O produto</div>

# O que é a KTB Health

Uma plataforma de documentação clínica para médicos. Em produção, no ar.

<div class="mt-8 flex items-start justify-between">
<template v-for="(st, i) in [
{ t: 'Escuta', d: 'a consulta, com consentimento', p: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'] },
{ t: 'Transcreve', d: 'o áudio vira texto', p: ['M2 10v3', 'M6 6v11', 'M10 3v18', 'M14 8v7', 'M18 5v13', 'M22 10v3'] },
{ t: 'Estrutura', d: 'a anamnese, com citações de evidência', p: ['M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M12 11h4', 'M12 16h4', 'M8 11h.01', 'M8 16h.01'] },
{ t: 'Médico revisa', d: 'edita e aprova o rascunho', p: ['M13 21h8', 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5 83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'] },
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
Tempo ~25s

FALA:
A KTB Health documenta. Ela escuta a consulta, transcreve, estrutura a anamnese com citações de evidência e entrega um rascunho para o médico revisar. Presencial, teleconsulta ou telefone, sem mudar o fluxo do médico. E não é mockup: está no ar, e a gente vai mostrar ao vivo.
-->

---

<div class="ktb-eyebrow">A demo</div>

# O que vocês vão ver ao vivo

<div class="mt-8 grid grid-cols-2 gap-x-10 gap-y-4 text-left">
<div v-for="(item, i) in [
'Consentimento explícito antes de gravar',
'Consulta gravada ou áudio enviado',
'Transcrição com Whisper',
'Anamnese estruturada com evidências',
'Médico edita e aprova a nota',
'Exporta PDF, FHIR R4 e OpenEHR',
'Paciente vê o resumo no portal',
'Secretária atende em nome do médico',
]" :key="item" class="flex items-start gap-3">
<div class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{{ i + 1 }}</div>
<div class="text-base leading-snug">{{ item }}</div>
</div>
</div>

<!--
Tempo ~20s

FALA:
Essa é a demo que a gente gravou e que está no ar agora. Consentimento, gravação, transcrição, anamnese com evidência, revisão do médico, exportação e o portal do paciente. Tudo isso, ao vivo.
-->

---

<div class="ktb-eyebrow">Posicionamento</div>

# O que a KTB Health nunca faz

Human-in-the-loop não é um recurso. É o produto inteiro.

- Nunca emite diagnóstico
- Nunca decide conduta ou tratamento
- Nunca sugere o que o médico deveria pensar
- Nunca substitui julgamento clínico

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico revisa, edita e aprova.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Nada entra no prontuário sem assinatura.</div>
</div>

<div class="pt-8 text-sm text-muted-foreground">
Alinhado à trilha Saúde &amp; bem-estar: sem diagnóstico nem prescrição automática, em nenhuma camada.
</div>

<!--
Tempo ~20s

FALA:
A KTB Health nunca diagnostica, nunca decide conduta, nunca diz ao médico o que pensar. Human-in-the-loop não é um recurso: é o produto inteiro. Nada entra no prontuário sem a assinatura do médico. E a mesma confiança vale para o paciente.
-->

---

<div class="ktb-eyebrow">Quem usa</div>

# Três pessoas, um mesmo prontuário

<div class="grid grid-cols-3 gap-8 pt-6 text-left">

<div>
<div class="text-base font-semibold text-primary">Médico</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Atende e grava com consentimento</div>
<div>Revisa a anamnese e assina</div>
<div>Exporta PDF, FHIR R4, OpenEHR</div>
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Secretária</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Convite e delegação do médico</div>
<div>Atende o consultório em nome dele</div>
<div>Mesmo portal clínico, mesma trilha de auditoria</div>
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Paciente</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Portal próprio, somente leitura</div>
<div>Vê as consultas registradas</div>
<div>Consentimento e acesso revogáveis</div>
</div>
</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O consultório inteiro no mesmo fluxo,</div>
<div class="text-2xl font-semibold leading-snug text-primary">sem planilha nem recado de WhatsApp.</div>
</div>

<!--
Tempo ~25s

FALA:
Não é só o médico. A secretária é convidada pelo médico e atende o consultório em nome dele, com o mesmo portal e a mesma auditoria. E o paciente tem um portal próprio, somente leitura, para ver as consultas registradas. Consentimento e acesso são revogáveis. O consultório inteiro num fluxo só.
-->

---

<div class="ktb-eyebrow">Técnica</div>

# Como isso roda de verdade

<div class="mt-6 grid grid-cols-2 gap-10 text-left">

<div>
<div class="text-base font-semibold text-primary">Borda e dados</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Cloudflare Workers + D1 (SQLite na borda)</div>
<div>Filas para transcrição e assets</div>
<div>Whisper para áudio, LLM ou regras para a anamnese</div>
<div>Exportadores FHIR R4 e OpenEHR prontos</div>
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Confiança no código</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Monorepo TypeScript: portas e adaptadores</div>
<div>RBAC, multi-tenant e auditoria de leitura sensível</div>
<div>Envelopes criptografados por tenant (zero knowledge)</div>
<div>Pipeline de avaliação com gate no CI</div>
</div>
</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico decide.</div>
<div class="text-2xl font-semibold leading-snug text-primary">A KTB Health registra. E prova.</div>
</div>

<!--
Tempo ~25s

FALA:
Tecnicamente: um monorepo TypeScript na Cloudflare, com Workers e D1 na borda, filas para o trabalho pesado, Whisper na transcrição e exportadores FHIR R4 e OpenEHR já implementados. Em volta, RBAC, multi-tenant, auditoria de cada leitura sensível e envelopes criptografados por tenant. E um pipeline de avaliação no CI que mede a qualidade da documentação.
-->

---

<div class="ktb-eyebrow">Privacidade</div>

# O dado clínico fica onde deveria

A arquitetura inteira foi desenhada para proteger o paciente.

<div class="grid grid-cols-2 gap-10 pt-6 text-left">

<div>
<div class="text-base font-semibold text-primary">Consentimento e controle</div>

- Captura só após consentimento explícito
- Áudio sob controle do médico
- Acesso do paciente revogável

</div>

<div>
<div class="text-base font-semibold text-primary">Compliance por desenho</div>

- Self-hosting no próprio ambiente, mediante acordo
- Dados sintéticos na demo e nos testes
- trilha de auditoria em cada leitura sensível

</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">LGPD por arquitetura,</div>
<div class="text-2xl font-semibold leading-snug text-primary">não por disclaimer.</div>
</div>

<!--
Tempo ~20s

FALA:
A captura só começa com o consentimento explícito do paciente. O áudio fica sob controle do médico, e o acesso do paciente é revogável. Tudo pode rodar dentro do próprio hospital mediante acordo. Na demo, só dados sintéticos. LGPD por arquitetura, não por disclaimer.
-->

---

<div class="ktb-eyebrow">Métricas</div>

# O que a gente já mede

<div class="grid grid-cols-2 gap-10 pt-6 text-left">

<div>
<div class="text-base font-semibold text-primary">Tempo até a nota</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>Do fim da consulta ao rascunho revisável</div>
<div>Meta: minutos, não o fim do expediente</div>
<!-- TODO(T-198): inserir número medido -->
</div>
</div>

<div>
<div class="text-base font-semibold text-primary">Qualidade da transcrição</div>
<div class="mt-2 space-y-2 text-sm leading-snug text-muted-foreground">
<div>WER do Whisper em pt-BR clínico</div>
<div>Avaliação contínua no pipeline de CI</div>
<!-- TODO(T-198): inserir WER medido -->
</div>
</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Medimos o que o médico sente:</div>
<div class="text-2xl font-semibold leading-snug text-primary">menos tela, mais paciente.</div>
</div>

<!--
Tempo ~20s

FALA:
A gente mede duas coisas que o médico sente: o tempo entre o fim da consulta e o rascunho pronto para revisar, e a qualidade da transcrição em português clínico, com avaliação contínua no CI. Os números entram aqui quando o T-198 fechar.
-->

---

<div class="ktb-eyebrow">Visão</div>

# Por que agora, e o que vem depois

<div class="pt-2 text-lg text-muted-foreground">
O prontuário do futuro não é um formulário.
</div>

<div class="grid grid-cols-2 gap-10 pt-5 text-left">

<div>
<div class="text-base font-semibold text-primary">Por que agora</div>

- **A fronteira:** documentação ambiente
- **A dor:** a tela já toma mais tempo que o paciente
- **A corrida:** confiança define a categoria

</div>

<div>
<div class="text-base font-semibold text-primary">O que vem depois</div>

- **Histórico:** contexto entre consultas
- **Teleconsulta:** o bot já entra na trilha
- **Filtro:** toda feature passa pelo posicionamento

</div>

</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Sempre documentação.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Nunca decisão.</div>
</div>

<!--
Tempo ~20s

FALA:
Porque o prontuário do futuro não é um formulário. A fronteira é a documentação ambiente, a dor é real e a corrida começou: confiança define a categoria. Depois: histórico entre consultas, teleconsulta com bot e um filtro para toda feature. Sempre documentação, nunca decisão.
-->

---

# Obrigado

<div class="mt-10 border-l-4 border-primary pl-6">
<div class="text-4xl font-semibold leading-snug">O médico olha para o paciente.</div>
<div class="text-4xl font-semibold leading-snug text-primary">A KTB Health registra.</div>
</div>

<div class="absolute bottom-10 left-14 right-14 text-xs text-muted-foreground">
<span class="font-semibold">KTB</span> vem da raiz consonantal semítica k-t-b, de “escrever”: <em>kataba</em> (<bdi dir="rtl">كتب</bdi>) no árabe, <em>katav</em> (<bdi dir="rtl">כתב</bdi>) no hebraico.
</div>

<!--
Tempo ~10s

FALA:
Lembra da pergunta do começo? Com a KTB Health, o médico olha para o paciente. O resto, a gente registra. Obrigado!
-->
