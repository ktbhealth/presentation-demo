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

# KTB Health

<div class="pt-4 text-xl text-muted-foreground">
Documento clínico pronto para revisão.
</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">O médico decide.</div>
<div class="text-2xl font-semibold leading-snug text-primary">A KTB Health registra.</div>
</div>

<div class="pt-6 flex items-center gap-3">
<Badge variant="secondary">Trilha: Saúde &amp; bem-estar</Badge>
<Badge variant="outline">Pitch de 3 minutos</Badge>
</div>

<div class="mt-10 flex items-start justify-center gap-6">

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

<!--
Tempo ~20s

FALA:
Na sua última consulta, quanto tempo o médico olhou para você, e quanto tempo olhou para a tela? Somos o Emanuel, o Luis, o Vinicius e o Mickeias, da KTB Health, e a gente quer devolver esse tempo. O médico decide. A KTB Health registra.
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

Uma plataforma de documentação clínica para médicos.

- **Escuta e transcreve** a consulta (scribe ambiente)
- **Estrutura a anamnese** com citações de evidência
- **Entrega o rascunho** para o médico revisar

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Presencial, teleconsulta ou telefone.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Sem mudar o fluxo do médico.</div>
</div>

<!--
Tempo ~25s

FALA:
A KTB Health documenta. Ela escuta a consulta, transcreve, estrutura a anamnese com citações de evidência e entrega um rascunho para o médico revisar. Presencial, teleconsulta ou telefone, sem mudar o fluxo do médico. Mas existe uma linha que a gente nunca cruza.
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

<div class="ktb-eyebrow">Privacidade</div>

# O dado clínico fica onde deveria

A arquitetura inteira foi desenhada para proteger o paciente.

<div class="grid grid-cols-2 gap-10 pt-6 text-left">

<div>
<div class="text-base font-semibold text-primary">Consentimento e controle</div>

- Captura só após consentimento explícito
- Áudio sob controle do médico

</div>

<div>
<div class="text-base font-semibold text-primary">Compliance por desenho</div>

- Roda 100% no próprio ambiente (on-premise)
- Dados sintéticos na demo e nos testes

</div>

</div>

<div class="mt-8 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">LGPD por arquitetura,</div>
<div class="text-2xl font-semibold leading-snug text-primary">não por disclaimer.</div>
</div>

<!--
Tempo ~20s

FALA:
A captura só começa com o consentimento explícito do paciente. O áudio fica sob controle do médico, e tudo pode rodar dentro do próprio hospital. Na demo, só dados sintéticos. LGPD por arquitetura, não por disclaimer.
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

- **Canal próprio:** a KTB vira o ambiente
- **Histórico:** contexto entre consultas
- **Filtro:** toda feature passa pelo posicionamento

</div>

</div>

<div class="mt-6 border-l-4 border-primary pl-6">
<div class="text-2xl font-semibold leading-snug">Sempre documentação.</div>
<div class="text-2xl font-semibold leading-snug text-primary">Nunca decisão.</div>
</div>

<!--
Tempo ~25s

FALA:
Por que agora? Porque o tempo de tela já passou o tempo com o paciente, a documentação ambiente é a próxima fronteira da saúde digital, e quem chegar primeiro com confiança define a categoria. O que vem depois: o canal próprio de consulta e o histórico do paciente. Sempre documentação, nunca decisão.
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
