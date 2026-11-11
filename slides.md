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

<!--
Tempo ~15s

FALA:
Olá! Somos o Emanuel, o Luis, o Vinicius e o Mickeias, da KTB Health. Na trilha Saúde e bem-estar, trazemos uma ideia simples: documento clínico pronto para revisão. O médico decide. A KTB Health registra.
-->

---

<div class="ktb-eyebrow">O problema</div>

# O médico atende. Quem documenta?

A consulta é onde a medicina acontece. O prontuário deveria acompanhar, não competir.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<Card>
<CardHeader><CardTitle>O custo invisível</CardTitle></CardHeader>
<CardContent>

- Consulta: 15 a 30 minutos
- Anamnese estruturada: mais 20
- Noite de papéis, abas e memória

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>O que se perde</CardTitle></CardHeader>
<CardContent>

- Detalhe que some da memória
- Contexto entre consultas
- Tempo de atenção do paciente

</CardContent>
</Card>

</div>

<!--
Tempo ~25s

FALA:
Uma consulta dura de 15 a 30 minutos. E a anamnese estruturada leva mais 20. Resultado: noite de papéis, abas e memória. Quando documentar compete com atender, o detalhe some, o contexto entre consultas se perde, e o paciente recebe menos atenção. O médico atende. Quem documenta?
-->

---

<div class="ktb-eyebrow">O produto</div>

# O que é o KTB Health

Uma plataforma de documentação clínica para médicos.

- **Scribe ambiente**: escuta e transcreve a consulta
- **Estrutura a anamnese** com citações de evidência
- **Entrega o rascunho** para o médico revisar
- **Em qualquer canal**: presencial, teleconsulta ou telefone, sem mudar o fluxo do médico

<div class="pt-6 flex items-center gap-3">
<Badge variant="secondary">Human-in-the-loop</Badge>
<span class="text-sm text-muted-foreground">Não diagnostica. Não decide. Não sugere conduta.</span>
</div>

<!--
Tempo ~25s

FALA:
A KTB Health é uma plataforma de documentação clínica. Ela escuta a consulta, transcreve, estrutura a anamnese com citações de evidência e entrega um rascunho para o médico revisar. Funciona na consulta presencial, na teleconsulta em qualquer app ou por telefone, sem mudar o fluxo do médico.
-->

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
Alinhado à trilha Saúde &amp; bem-estar: sem diagnóstico nem prescrição automática, em nenhuma camada.
</div>

<!--
Tempo ~25s

FALA:
E aqui está o mais importante. A KTB Health nunca diagnostica, nunca decide conduta, nunca sugere o que o médico deveria pensar. Human-in-the-loop não é um recurso: é o produto inteiro. O médico revisa, edita e aprova, e nada entra no prontuário sem assinatura.
-->

---

<div class="ktb-eyebrow">Privacidade</div>

# O dado clínico fica onde deveria

A arquitetura inteira foi desenhada para proteger o paciente.

<div class="grid grid-cols-2 gap-6 pt-6 text-left">

<Card>
<CardHeader><CardTitle>Consentimento e controle</CardTitle></CardHeader>
<CardContent>

- Captura só após consentimento explícito
- Áudio sob controle do médico

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>Compliance por desenho</CardTitle></CardHeader>
<CardContent>

- Roda 100% no próprio ambiente (on-premise)
- Dados sintéticos na demo e nos testes
- LGPD por arquitetura, não por disclaimer

</CardContent>
</Card>

</div>

<!--
Tempo ~25s

FALA:
A arquitetura inteira protege o paciente. A captura só começa depois do consentimento explícito. O áudio fica sob controle do médico, e dá para rodar tudo no próprio ambiente, sem dado sair do hospital. Na demo e nos testes usamos só dados sintéticos. LGPD por arquitetura, não por disclaimer.
-->

---

<div class="ktb-eyebrow">Visão</div>

# Por que agora, e o que vem depois

<div class="pt-2 text-lg text-muted-foreground">
O prontuário do futuro não é um formulário.
</div>

<div class="grid grid-cols-2 gap-6 pt-5 text-left">

<Card>
<CardHeader><CardTitle>Por que agora</CardTitle></CardHeader>
<CardContent>

- **A fronteira:** documentação ambiente é o próximo passo da saúde digital
- **A dor:** o médico brasileiro carrega uma carga que a tecnologia já resolve
- **A corrida:** quem chegar primeiro com confiança e compliance define a categoria

</CardContent>
</Card>

<Card>
<CardHeader><CardTitle>O que vem depois</CardTitle></CardHeader>
<CardContent>

- **Canal próprio de consulta:** a KTB vira o ambiente, não só a captura
- **Histórico do paciente:** contexto entre consultas
- **Confiança e compliance:** cada feature passa pelo filtro do posicionamento

</CardContent>
</Card>
</div>

<div class="pt-5 text-sm text-muted-foreground">
KTB Health é uma plataforma de documentação. O julgamento clínico continua 100% humano: o médico no comando, sempre.
</div>

<!--
Tempo ~30s

FALA:
Por que agora, e o que vem depois? Agora, porque a documentação ambiente é a próxima fronteira da saúde digital, o médico brasileiro carrega uma carga que a tecnologia já resolve, e quem chegar primeiro com confiança e compliance define a categoria. Depois, o canal próprio de consulta, para a KTB ser o ambiente, e o histórico do paciente, com contexto entre consultas. E cada feature passa pelo mesmo filtro: sempre documentação, nunca decisão.
-->

---

# Obrigado

<div class="ktb-cta mt-8">

KTB Health. Documentação de consulta com o médico no comando.

</div>

<!--
Tempo ~5s

FALA:
Obrigado! O médico no comando, sempre.
-->
