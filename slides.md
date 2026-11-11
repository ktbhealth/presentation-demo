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

<div class="absolute bottom-16 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
github.com/ktbhealth
</div>

<!--
Tempo ~15s

FALA:
Olá! Somos o Emanuel, o Luis, o Vinicius e o Mickeias, da KTB Health. Na trilha Saúde e bem-estar, trazemos uma ideia simples: documento clínico pronto para revisão. O médico decide. A KTB Health registra.

DICA:
Apresente o problema em uma frase. O chip mostra a trilha: Saúde & bem-estar.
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

DICA:
Foco no custo: documentar compete com atender. Impacto é um dos 4 critérios com mesmo peso.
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

DICA:
Quatro verbos: escuta, transcreve, estrutura, entrega. Feche com o chip Human-in-the-loop.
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

DICA:
ELEGIBILIDADE: a trilha de saúde exclui diagnóstico/prescrição automática. Este slide é a prova de conformidade. Fale devagar aqui.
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

DICA:
Dados sintéticos (exigência da trilha), consentimento explícito, LGPD por desenho, on-premise.
-->

---

<div class="ktb-eyebrow">Por que agora · O que vem depois</div>

# O prontuário do futuro não é um formulário

<div class="pt-2 text-lg text-muted-foreground">
A documentação ambiente é a próxima fronteira da saúde digital. Este é o nosso caminho.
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

- **Canal próprio e app desktop:** a KTB vira o ambiente
- **Histórico do paciente:** contexto entre consultas
- **Confiança e compliance:** cada feature passa pelo filtro do posicionamento

</CardContent>
</Card>
</div>

<div class="pt-5 text-sm text-muted-foreground">
KTB Health é uma plataforma de documentação. O julgamento clínico continua 100% humano: o médico no comando, sempre.
</div>

<!--
Tempo ~25s

FALA:
Por que agora? A documentação ambiente é a próxima fronteira da saúde digital, e o médico brasileiro carrega uma carga que a tecnologia já resolve. Quem chegar primeiro com confiança e compliance define a categoria. Vem aí canal próprio de consulta, app desktop e histórico do paciente. Sempre documentação, nunca decisão.

DICA:
Visão de mercado, sem jargão técnico: cada item da esquerda tem resposta na direita (fronteira -> canal e app; dor -> histórico entre consultas; corrida -> confiança e compliance). Se o tempo apertar, resuma o roadmap em uma frase. Feche a tese: ferramenta de documentação, nunca de decisão.
-->

---

# Obrigado

<div class="ktb-cta mt-8">

KTB Health. Documentação de consulta com o médico no comando.

<div class="pt-6 text-lg font-medium">
github.com/ktbhealth
</div>

</div>

<!--
Tempo ~8s

FALA:
Obrigado! O repositório é público, em github.com/ktbhealth. O médico no comando, sempre.

DICA:
Encerre com github.com/ktbhealth. O repo é público e criado durante o evento (regulamento 6.1).
-->
