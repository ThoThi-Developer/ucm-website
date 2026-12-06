// ─── i18n ────────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  en: {
    "nav.features": "Features","nav.privacy": "Privacy", "nav.pricing": "Pricing", "nav.faq": "FAQ", "nav.download": "Download",

    "hero.badge": "Now available on the App Store",
    "hero.tagline": "Budgeting that feels effortless.",
    "hero.desc": "ucm — U Can Manage — is the iOS personal finance app with no subscription, no account and no tracking. Just your money, beautifully organized.",
    "hero.cta_download": "Download on the App Store",
    "hero.cta_features": "See features →",
    "hero.stat1_val": "$0/mo", "hero.stat1_label": "No subscription",
    "hero.stat2_label": "Data sold",
    "hero.stat3_label": "Devices synced",

    "problem.label": "The Problem",
    "problem.title": "Most budgeting apps<br>get it wrong.",
    "problem.sub": "Too bloated, too expensive, or too basic. ucm was designed for real people who just want to know where their money is going — without a finance degree or a monthly bill.",
    "problem.them_label": "Old-school apps",
    "problem.them_1": "$10–$15/month subscriptions that never end",
    "problem.them_2": "Require account creation and bank linking",
    "problem.them_3": "Overwhelming dashboards full of noise",
    "problem.them_4": "Your data stored on their servers, forever",
    "problem.them_5": "Built for web first, bolted onto iOS",
    "problem.ucm_label": "ucm",
    "problem.ucm_1": "One purchase. Yours forever. No recurring fees.",
    "problem.ucm_2": "Zero account required — open and go",
    "problem.ucm_3": "Clean, focused UI that shows what matters",
    "problem.ucm_4": "On-device storage, synced via your iCloud",
    "problem.ucm_5": "Native SwiftUI — built for iPhone and iPad",
    "problem.wall_label": "Spreadsheets",
    "problem.wall_1": "Free, but you do all the work manually",
    "problem.wall_2": "No structure, no categories, no automation",
    "problem.wall_3": "Terrible on mobile",
    "problem.wall_4": "No reminders, no recurring entries",
    "problem.wall_5": "Usually abandoned within a week",

    "features.label": "Features",
    "features.title": "Everything you need.<br>Nothing you don't.",

    "feat1.eyebrow": "Budget Tracking",
    "feat1.title": "Log expenses in seconds.",
    "feat1.desc": "A full-screen quick-entry interface with a custom numpad, category chips, and one-tap save. Adding a transaction feels faster than opening your wallet.",
    "feat1.pill1": "Custom numpad", "feat1.pill2": "Category chips", "feat1.pill3": "One-tap save",

    "feat2.eyebrow": "Budget Planning",
    "feat2.title": "Rollover budgets that actually save you money.",
    "feat2.desc": "Set monthly budgets per category. Unspent money doesn't disappear — it carries forward to next month's budget, so an underspent month gives you more room later.",
    "feat2.pill1": "Monthly budgets", "feat2.pill2": "Rollover savings", "feat2.pill3": "Category breakdown",

    "feat3.eyebrow": "Insights, reimagined",
    "feat3.title": "A coach. Not a dashboard.",
    "feat3.desc": "One score tells you if you're OK. One sentence tells you what to do next. A budget app that talks back — not just another wall of charts.",
    "feat3.pill1": "Health Score 0–100", "feat3.pill2": "Weekly Move", "feat3.pill3": "Runway", "feat3.pill4": "Savings rate",
    "feat35.eyebrow": "Real Hourly Wage",
    "feat35.title": "Every $100 is hours of your life.",
    "feat35.desc": "From <em>Your Money or Your Life</em> — the bestselling book that changed how millions think about money. ucm converts every expense into hours-of-life worked. That $1,200 trip isn't $1,200 — it's 38 hours of your time.",
    "feat35.pill1": "Time, not just dollars", "feat35.pill2": "Behavior change", "feat35.pill3": "Rare in budget apps",
    "feat35.link": "How the Real Hourly Wage works →",
    "rhw.eyebrow": "REAL WAGE", "rhw.currency": "$", "rhw.whole": "31", "rhw.cents": ".30",
    "rhw.unit": "/ hour of your life", "rhw.example": "$100 coffee run", "rhw.hours": "3.2 hours", "rhw.foot": "of your time",
    "hero.diff": "See what you spend in hours of your life — not just dollars.",
    "faq.label": "FAQ",
    "faq.title": "Questions, answered.",
    "faq.q1": "Is it really a one-time purchase?",
    "faq.a1": "Yes. Pay once and own the app forever — that includes the Pro features built into the app.",
    "faq.q2": "What happens if you stop developing the app?",
    "faq.a2": "The app keeps working. ucm runs entirely on your device — your data lives in your own iCloud, not our servers, so nothing depends on us staying online.",
    "faq.q3": "Why is it so cheap?",
    "faq.a3": "Because there's no server to pay for and no investors to satisfy. Other apps charge $10–15 every month forever. ucm is a one-time price — you're paying for software, not renting it.",
    "faq.q4": "Can I get a refund?",
    "faq.a4": "Yes — refunds are handled by Apple through the standard App Store process, typically within 14 days of purchase.",
    "faq.q5": "Is my data really private?",
    "faq.a5": "Completely. ucm has no account, no login, and no analytics tracking you. Your finances never touch our servers. See the <a href=\"#privacy\">privacy details</a> above.",
    "faq.q6": "Will I lose my data if I switch devices?",
    "faq.a6": "No. ucm syncs through your private iCloud account, so your data follows you across iPhone and iPad automatically — encrypted, and only visible to you.",
    "faq.q7": "Is there an Android version?",
    "faq.a7": "Not yet — ucm is built iOS-first to take full advantage of the platform. An Android version is being considered for the future.",













    "details.label": "Everything it does",
    "details.title": "Every feature.<br>Built for real life.",

    "det2.name": "Rollover Budgets", "det2.desc": "Unspent budget carries forward month to month automatically.",
    "det3.name": "Bank CSV Import", "det3.desc": "Import months of history from most bank exports in seconds — auto-detects columns, shows a preview before importing.",
    "det4.name": "Split Transactions", "det4.desc": "Divide any transaction across multiple categories with a live tracker.",
    "det5.name": "Recurring Transactions", "det5.desc": "Log rent, subscriptions, and bills once — ucm repeats them for you.",
    "det6.name": "Subscription Audit", "det6.desc": "See every recurring expense with monthly and annual totals. Flags charges not seen in 60+ days so nothing slips through. And when a charge no longer matches its price, ucm tells you.",
    "det7.name": "Receipt Scanner", "det7.desc": "On-device scanning reads your receipts and pre-fills every field. Completely private.",
    "det8.name": "Credit Card Tracking", "det8.desc": "Track multiple cards, due dates, and balances. Get a reminder 5 days before each payment, and check any statement against your bank in one number.",
    "det9.name": "Savings Goals", "det9.desc": "Set targets with deadlines and watch progress rings fill up.",
    "det10.name": "Insights Coach", "det10.desc": "Health Score, Weekly Move, Real Hourly Wage, Runway, plus the full detailed dashboard.",
    "det11.name": "Monthly Review", "det11.desc": "A shareable financial report — income, expenses, biggest categories.",
    "det12.name": "Smart Notifications", "det12.desc": "Budget threshold alerts, weekly spending recap, mid-month check-in, and card due reminders — all personalised to your data.",
    "det13.name": "Budget History", "det13.desc": "Compare spending month by month. See where you improved, where you overspent, and how your habits are evolving.",
    "det22.name": "50/30/20 Guardrails", "det22.desc": "See whether your spending follows the 50/30/20 rule: needs, wants and savings, measured against your income.",
    "det23.name": "Unlimited Categories", "det23.desc": "Free covers up to 17 expense and 7 income categories, built-in ones included. Pro lets you add as many as you need.",
    "det14.name": "Discretionary Income", "det14.desc": "After bills and budgets, see exactly what's truly free to spend — no guesswork.",
    "det15.name": "Milestones &amp; Achievements", "det15.desc": "Gamified financial habits — earn milestones as you hit savings targets and spending streaks.",
    "det16.name": "Face ID / Touch ID", "det16.desc": "Lock the app with biometrics. Auto-locks when you leave.",
    "det17.name": "iCloud Sync", "det17.desc": "Seamless sync across iPhone and iPad — no account needed.",
    "det18.name": "CSV Export", "det18.desc": "Export your full history in standard or QuickBooks-compatible format.",
    "det20.name": "Car Mileage", "det20.desc": "Log odometer readings or import them from a spreadsheet, and see what every kilometre really costs you.",
    "det21.name": "iPhone Duo &amp; iPad", "det21.desc": "Two columns around the fold on the open iPhone Duo; on iPad, a sidebar that's always there and two columns in landscape.",



    "car1.title": "Quick Entry", "car1.desc": "Full-screen entry with a custom numpad and category chips. Logging a transaction takes under 5 seconds — faster than opening your wallet.",
    "car2.title": "Monthly Budgets", "car2.desc": "Set a spending limit per category every month. Watch your progress in real time and know exactly when you're close to the edge.",


    "car5.title": "Transaction History", "car5.desc": "Search, filter by category or date range, and bulk-delete entries. Your complete financial history is always a tap away.",
    "car6.title": "Home Screen Widget", "car6.desc": "See your balance and budget status without opening the app. Available in small and medium on your Home Screen, and in three sizes on your Lock Screen.",


    "car85.title": "Real Hourly Wage", "car85.desc": "From <em>Your Money or Your Life</em>. Every expense converted into hours of your life. One of the most behavior-shifting metrics in personal finance.",





    "car16.title": "Net Worth Over Time", "car16.desc": "ucm records your balance at the end of every month and charts it — so you can see whether you're actually getting ahead, and where you started.",


    "priv.label": "Privacy Promise",
    "priv.title": "Your data never<br>leaves your control.",
    "priv.desc": "No account. No ads. No tracking. The core app runs entirely on your device and iCloud — no server, no cloud middleman. Your finances belong to you — and only you.",
    "priv.pillar1": "No account required", "priv.pillar2": "Zero data collection", "priv.pillar3": "No ads. Ever.", "priv.pillar4": "iCloud encrypted", "priv.pillar5": "No server. No tracking.",

    "price.label": "Pricing",
    "price.title": "Simple pricing.<br>No subscription.",
    "price.sub": "Start free. Unlock the full app for the price of a coffee — one payment, no renewal.",
    "price.free_badge": "Free", "price.free_plan": "Free",
    "price.free_tagline": "Everything you need to start taking control of your money — no card required.",
    "price.free_period": "always free", "price.free_disclaimer": "No credit card · No account",
    "price.free_label": "Highlights",
    "price.free_f1": "Quick entry, budgets &amp; rollover", "price.free_f2": "Bank CSV import &amp; full history", "price.free_f3": "Widgets, iCloud sync &amp; Face ID", "price.free_f4": "No account. No tracking. No ads.",
    "price.free_cta": "Download Free",
    "price.pro_badge": "Most popular", "price.pro_plan": "Pro",
    "price.pro_tagline": "The full picture. Every feature. One payment — yours for life.",
    "price.pro_period": "one-time · no subscription", "price.pro_forever": "Pay once. Yours forever. ✓",
    "price.pro_label": "Everything in Free, plus",
    "price.pro_f1": "<strong style=\"color:var(--text-primary)\">Insights Coach</strong> — Health Score, Weekly Move, Real Hourly Wage",
    "price.pro_f2": "<strong style=\"color:var(--text-primary)\">Smart notifications</strong> &amp; monthly review",
    "price.pro_f3": "<strong style=\"color:var(--text-primary)\">Savings goals</strong>, recurring &amp; subscription audit",
    "price.pro_f4": "<strong style=\"color:var(--text-primary)\">Receipt scanner</strong>, credit cards &amp; net worth",
    "price.pro_f5": "All future updates included",
    "price.compare": "Compare every feature in Free and Pro ↑",
    "price.currency_disclaimer": "One-time price, billed once by the App Store in your local currency.",
    "price.pro_cta": "Get Pro — {price}", 

    "dl.title": "Start managing<br>your money today.",
    "dl.sub": "Join people who finally feel in control of their finances — without the stress, the subscription, or the spreadsheet.",
    "dl.badge_small": "Download on the", "dl.badge_big": "App Store",

    "foot.privacy": "Privacy Policy", "foot.support": "Support", "foot.features": "Features","foot.pricing": "Pricing",
    "other.eyebrow": "More from ThoThi", "other.title": "Our other apps",
    "other.st_desc": "Always know what's next — a private TV & movie tracker.",
    "foot.copy": "ThoThi Technologies. All rights reserved.",
    "foot.terms": "Terms of Use", "foot.made": "A <b>ThoThi</b> app", "other.all": "All our apps at thothi.app ›"
  },

  "pt-BR": {
    "nav.features": "Recursos","nav.privacy": "Privacidade", "nav.pricing": "Planos", "nav.faq": "Dúvidas", "nav.download": "Baixar",

    "hero.badge": "Já disponível na App Store",
    "hero.tagline": "Orçamento sem esforço.",
    "hero.desc": "O ucm — Você Consegue Gerenciar — é o app de finanças pessoais para iOS sem assinatura, sem conta e sem rastreamento. Apenas o seu dinheiro, organizado com clareza.",
    "hero.cta_download": "Baixar na App Store",
    "hero.cta_features": "Ver recursos →",
    "hero.stat1_val": "Grátis", "hero.stat1_label": "Sem assinatura",
    "hero.stat2_label": "Dados vendidos",
    "hero.stat3_label": "Dispositivos sincronizados",

    "problem.label": "O Problema",
    "problem.title": "A maioria dos apps de orçamento<br>erra a mão.",
    "problem.sub": "Inchados, caros ou básicos demais. O ucm foi desenhado para pessoas reais que só querem saber para onde vai o dinheiro — sem precisar de um diploma em finanças ou de uma mensalidade.",
    "problem.them_label": "Apps tradicionais",
    "problem.them_1": "Assinaturas de R$50–R$80/mês que nunca acabam",
    "problem.them_2": "Exigem criação de conta e conexão com banco",
    "problem.them_3": "Painéis sobrecarregados, cheios de ruído",
    "problem.them_4": "Seus dados nos servidores deles, para sempre",
    "problem.them_5": "Feitos para web e adaptados ao iOS",
    "problem.ucm_label": "ucm",
    "problem.ucm_1": "Uma compra. Seu para sempre. Sem mensalidade.",
    "problem.ucm_2": "Nenhuma conta — abriu, começou",
    "problem.ucm_3": "Interface limpa que mostra o que importa",
    "problem.ucm_4": "Armazenamento no dispositivo, sincronizado pelo seu iCloud",
    "problem.ucm_5": "SwiftUI nativo — feito para iPhone e iPad",
    "problem.wall_label": "Planilhas",
    "problem.wall_1": "Grátis, mas você faz tudo manualmente",
    "problem.wall_2": "Sem estrutura, sem categorias, sem automação",
    "problem.wall_3": "Péssimas no celular",
    "problem.wall_4": "Sem lembretes, sem lançamentos recorrentes",
    "problem.wall_5": "Geralmente abandonadas em menos de uma semana",

    "features.label": "Recursos",
    "features.title": "Tudo que você precisa.<br>Nada que você não precisa.",

    "feat1.eyebrow": "Controle de Gastos",
    "feat1.title": "Registre despesas em segundos.",
    "feat1.desc": "Tela cheia de lançamento rápido com teclado numérico próprio, chips de categoria e um toque para salvar. Adicionar uma transação é mais rápido do que abrir a carteira.",
    "feat1.pill1": "Teclado próprio", "feat1.pill2": "Chips de categoria", "feat1.pill3": "Um toque para salvar",

    "feat2.eyebrow": "Planejamento de Orçamento",
    "feat2.title": "Orçamentos que de fato fazem você economizar.",
    "feat2.desc": "Defina orçamentos mensais por categoria. O que sobra não desaparece — é transferido para o orçamento do próximo mês, dando mais folga depois.",
    "feat2.pill1": "Orçamentos mensais", "feat2.pill2": "Acúmulo de saldo", "feat2.pill3": "Detalhamento por categoria",

    "feat3.eyebrow": "Insights, reinventados",
    "feat3.title": "Um coach. Não um painel.",
    "feat3.desc": "Um score diz se você está bem. Uma frase diz o que fazer a seguir. Um app de orçamento que responde — não só mais uma parede de gráficos.",
    "feat3.pill1": "Score de Saúde 0–100", "feat3.pill2": "Jogada da semana", "feat3.pill3": "Reserva", "feat3.pill4": "Taxa de poupança",
    "feat35.eyebrow": "Salário Real por hora",
    "feat35.title": "Cada R$100 são horas da sua vida.",
    "feat35.desc": "Do livro <em>Sua Vida ou Seu Dinheiro</em> — o best-seller que mudou como milhões pensam sobre dinheiro. O ucm converte cada despesa em horas de vida trabalhadas. Aquela viagem de R$1.500 não é R$1.500 — são 48 horas do seu tempo. Mais de uma semana inteira de trabalho.",
    "feat35.pill1": "Tempo, não só dinheiro", "feat35.pill2": "Mudança de hábito", "feat35.pill3": "Raro em apps de orçamento",
    "feat35.link": "Como funciona o Salário Real por hora →",
    "rhw.eyebrow": "SALÁRIO REAL", "rhw.currency": "R$", "rhw.whole": "31", "rhw.cents": ",30",
    "rhw.unit": "/ hora da sua vida", "rhw.example": "R$100 no jantar", "rhw.hours": "3,2 horas", "rhw.foot": "do seu tempo",
    "hero.diff": "Finanças feitas pro Brasil — e sem assinatura.",
    "faq.label": "Dúvidas",
    "faq.title": "Suas perguntas, respondidas.",
    "faq.q1": "É realmente compra única?",
    "faq.a1": "Sim. Pague uma vez e o app é seu pra sempre — incluindo os recursos Pro do app.",
    "faq.q2": "E se vocês pararem de desenvolver o app?",
    "faq.a2": "O app continua funcionando. O ucm roda inteiramente no seu aparelho — seus dados ficam no seu próprio iCloud, não nos nossos servidores. Nada depende de a gente estar online.",
    "faq.q3": "Por que é tão barato?",
    "faq.a3": "Porque não há servidor pra pagar nem investidores pra agradar. Outros apps cobram R$10–30 todo mês, pra sempre. O ucm é preço único — você paga pelo software, não aluga.",
    "faq.q4": "Posso pedir reembolso?",
    "faq.a4": "Sim — reembolsos são feitos pela Apple, pelo processo padrão da App Store, normalmente em até 14 dias após a compra.",
    "faq.q5": "Meus dados são mesmo privados?",
    "faq.a5": "Totalmente. O ucm não tem conta, não tem login e não tem rastreamento. Suas finanças nunca passam pelos nossos servidores. Veja os <a href=\"#privacy\">detalhes de privacidade</a> acima.",
    "faq.q6": "Vou perder meus dados se trocar de aparelho?",
    "faq.a6": "Não. O ucm sincroniza pela sua conta iCloud privada, então seus dados acompanham você entre iPhone e iPad automaticamente — criptografados e visíveis só pra você.",
    "faq.q7": "Tem versão para Android?",
    "faq.a7": "Ainda não — o ucm foi feito iOS-first para aproveitar todos os recursos da plataforma. Uma versão Android está sendo considerada para o futuro.",













    "details.label": "Tudo que ele faz",
    "details.title": "Cada recurso.<br>Feito para a vida real.",

    "det2.name": "Orçamento Acumulativo", "det2.desc": "O saldo não gasto é transferido automaticamente para o mês seguinte.",
    "det3.name": "Importação CSV de Banco", "det3.desc": "Importe meses de histórico da maioria dos extratos bancários em segundos — detecta colunas automaticamente e mostra prévia antes de importar.",
    "det4.name": "Divisão de Transações", "det4.desc": "Divida qualquer transação entre múltiplas categorias com rastreador ao vivo.",
    "det5.name": "Transações Recorrentes", "det5.desc": "Registre aluguel, assinaturas e contas uma vez — o ucm repete para você.",
    "det6.name": "Auditoria de Assinaturas", "det6.desc": "Veja toda despesa recorrente com totais mensais e anuais. Marca cobranças não vistas há mais de 60 dias para nada passar despercebido. E quando uma cobrança não bate mais com o preço, o ucm avisa.",
    "det7.name": "Leitor de Recibos", "det7.desc": "Leitura no dispositivo identifica seus recibos e pré-preenche todos os campos. Totalmente privado.",
    "det8.name": "Controle de Cartões", "det8.desc": "Acompanhe múltiplos cartões, vencimentos e saldos. Receba um lembrete 5 dias antes de cada pagamento e confira qualquer fatura com o banco em um número.",
    "det9.name": "Metas de Poupança", "det9.desc": "Defina metas com prazos e veja os anéis de progresso se preencherem.",
    "det10.name": "Coach de Insights", "det10.desc": "Score de Saúde, Jogada da semana, Salário Real por hora, Reserva, e o painel detalhado completo.",
    "det11.name": "Revisão Mensal", "det11.desc": "Um relatório financeiro compartilhável — renda, despesas, principais categorias.",
    "det12.name": "Notificações Inteligentes", "det12.desc": "Alertas de limite de orçamento, resumo semanal de gastos, check-in no meio do mês e lembretes de vencimento de cartão — tudo personalizado com seus dados.",
    "det13.name": "Histórico de Orçamento", "det13.desc": "Compare gastos mês a mês. Veja onde melhorou, onde gastou demais e como seus hábitos estão evoluindo.",
    "det22.name": "Regra 50/30/20", "det22.desc": "Veja se seus gastos seguem a regra 50/30/20: necessidades, desejos e poupança, medidos pela sua renda.",
    "det23.name": "Categorias Ilimitadas", "det23.desc": "O Grátis vai até 17 categorias de despesa e 7 de receita, incluindo as prontas. No Pro, crie quantas precisar.",
    "det14.name": "Renda Disponível", "det14.desc": "Após contas e orçamentos, veja exatamente o que está livre para gastar — sem adivinhação.",
    "det15.name": "Conquistas e Marcos", "det15.desc": "Hábitos financeiros gamificados — ganhe marcos ao bater metas de poupança e sequências de gastos.",
    "det16.name": "Face ID / Touch ID", "det16.desc": "Bloqueie o app com biometria. Bloqueia automaticamente quando você sai.",
    "det17.name": "Sincronização iCloud", "det17.desc": "Sincronização perfeita entre iPhone e iPad — sem conta necessária.",
    "det18.name": "Exportação CSV", "det18.desc": "Exporte seu histórico completo em formato padrão ou compatível com QuickBooks.",
    "det20.name": "Quilometragem do Carro", "det20.desc": "Registre o hodômetro ou importe de uma planilha, e veja quanto cada quilômetro realmente custa.",
    "det21.name": "iPhone Duo e iPad", "det21.desc": "Duas colunas na dobra do iPhone Duo aberto; no iPad, uma barra lateral sempre visível e duas colunas na horizontal.",



    "car1.title": "Lançamento Rápido", "car1.desc": "Tela cheia com teclado numérico próprio e chips de categoria. Registrar uma transação leva menos de 5 segundos — mais rápido que abrir a carteira.",
    "car2.title": "Orçamentos Mensais", "car2.desc": "Defina um limite de gasto por categoria todo mês. Acompanhe o progresso em tempo real e saiba exatamente quando está perto do limite.",


    "car5.title": "Histórico de Transações", "car5.desc": "Busque, filtre por categoria ou intervalo de datas e exclua em massa. Seu histórico financeiro completo a um toque.",
    "car6.title": "Widget na Tela Inicial", "car6.desc": "Veja seu saldo e o status do orçamento sem abrir o app. Disponível em tamanho pequeno e médio na Tela Inicial, e em três tamanhos na Tela Bloqueada.",


    "car85.title": "Salário Real por hora", "car85.desc": "Do livro <em>Sua Vida ou Seu Dinheiro</em>. Cada despesa convertida em horas da sua vida. Uma das métricas que mais mudam comportamento em finanças pessoais.",





    "car16.title": "Patrimônio ao Longo do Tempo", "car16.desc": "O ucm registra seu saldo no fim de cada mês e mostra num gráfico — para você ver se está realmente avançando, e de onde começou.",


    "priv.label": "Promessa de Privacidade",
    "priv.title": "Seus dados nunca<br>saem do seu controle.",
    "priv.desc": "Sem conta. Sem anúncios. Sem rastreamento. O app roda inteiramente no seu dispositivo e iCloud — sem servidor, sem intermediário na nuvem. Suas finanças pertencem a você — e somente a você.",
    "priv.pillar1": "Sem conta necessária", "priv.pillar2": "Zero coleta de dados", "priv.pillar3": "Sem anúncios. Nunca.", "priv.pillar4": "Criptografado pelo iCloud", "priv.pillar5": "Sem servidor. Sem rastreamento.",

    "price.label": "Planos",
    "price.title": "Preço simples.<br>Sem assinatura.",
    "price.sub": "Comece grátis. Desbloqueie o app completo pelo preço de um café — um pagamento, sem renovação.",
    "price.free_badge": "Grátis", "price.free_plan": "Grátis",
    "price.free_tagline": "Tudo que você precisa para começar a controlar seu dinheiro — sem cartão de crédito.",
    "price.free_period": "sempre grátis", "price.free_disclaimer": "Sem cartão · Sem conta",
    "price.free_label": "Destaques",
    "price.free_f1": "Registro rápido, orçamentos e acúmulo", "price.free_f2": "Importação de CSV do banco e histórico completo", "price.free_f3": "Widgets, sincronização iCloud e Face ID", "price.free_f4": "Sem conta. Sem rastreamento. Sem anúncios.",
    "price.free_cta": "Baixar Grátis",
    "price.pro_badge": "Mais popular", "price.pro_plan": "Pro",
    "price.pro_tagline": "O panorama completo. Todos os recursos. Um pagamento — seu para sempre.",
    "price.pro_period": "pagamento único · sem assinatura", "price.pro_forever": "Pague uma vez. Seu para sempre. ✓",
    "price.pro_label": "Tudo do Grátis, mais",
    "price.pro_f1": "<strong style=\"color:var(--text-primary)\">Coach de Insights</strong> — Score de Saúde, Jogada da semana, Salário Real por hora",
    "price.pro_f2": "<strong style=\"color:var(--text-primary)\">Notificações inteligentes</strong> e revisão mensal",
    "price.pro_f3": "<strong style=\"color:var(--text-primary)\">Metas de poupança</strong>, recorrentes e auditoria de assinaturas",
    "price.pro_f4": "<strong style=\"color:var(--text-primary)\">Leitor de recibos</strong>, cartões e patrimônio",
    "price.pro_f5": "Todas as atualizações futuras incluídas",
    "price.compare": "Compare todos os recursos do Grátis e do Pro ↑",
    "price.currency_disclaimer": "Preço único, cobrado uma vez pela App Store na sua moeda local.",
    "price.pro_cta": "Comprar Pro — {price}", 

    "dl.title": "Comece a gerenciar<br>seu dinheiro hoje.",
    "dl.sub": "Junte-se a quem finalmente sente que controla as próprias finanças — sem o estresse, a assinatura ou a planilha.",
    "dl.badge_small": "Baixe na", "dl.badge_big": "App Store",

    "foot.privacy": "Política de Privacidade", "foot.support": "Suporte", "foot.features": "Recursos","foot.pricing": "Planos",
    "other.eyebrow": "Mais da ThoThi", "other.title": "Nossos outros apps",
    "other.st_desc": "Sempre saiba o que vem a seguir — um app privado para séries e filmes.",
    "foot.copy": "ThoThi Technologies. Todos os direitos reservados.",
    "foot.terms": "Termos de Uso", "foot.made": "Um app da <b>ThoThi</b>", "other.all": "Todos os nossos apps em thothi.app ›"
  }
};

// ─── Localized App Store price ───────────────────────────────────────────
// One source of truth: the price follows the visitor's country (the App Store
// charges by storefront); the language only changes the words around it.
// Prices are fixed per-region tiers set in App Store Connect, so a small
// confirmed map is safe. Unknown regions fall back to USD; the disclaimer
// under the pricing title covers the rest.
const PRICES = {
  BR: { sym: 'R$',  whole: '29', cents: ',90', label: 'R$29,90' },
  CA: { sym: 'CA$', whole: '6',  cents: '.99', label: 'CA$6.99' },
  US: { sym: '$',   whole: '4',  cents: '.99', label: '$4.99' }
};
function detectRegion() {
  try {
    const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en-US'];
    for (const loc of langs) {
      const r = (window.Intl && Intl.Locale) ? new Intl.Locale(loc).region : loc.split('-')[1];
      if (r) return r.toUpperCase();
    }
    // Bare "pt" with no country: this site's Portuguese is Brazilian.
    if ((langs[0] || '').toLowerCase().startsWith('pt')) return 'BR';
  } catch (e) {}
  return 'US';
}
const PRICE = PRICES[detectRegion()] || PRICES.US;
function renderPrice(lang) {
  const el = document.getElementById('proPrice');
  if (el) el.innerHTML = '<sup>' + PRICE.sym + '</sup>' + PRICE.whole + '<span class="pp-cents">' + PRICE.cents + '</span>';
  const cta = document.getElementById('proCta');
  const tpl = (TRANSLATIONS[lang] && TRANSLATIONS[lang]['price.pro_cta']) || 'Get Pro — {price}';
  if (cta) cta.textContent = tpl.replace('{price}', PRICE.label);
}

function applyLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = TRANSLATIONS[lang][key];
    if (val != null) el.innerHTML = val;
  });
  // Sections that belong to only one language (e.g. the Brazil band).
  document.querySelectorAll('[data-lang-only]').forEach(el => {
    el.style.display = (el.dataset.langOnly === lang) ? '' : 'none';
  });
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });
  renderPrice(lang);
  try { localStorage.setItem('ucm.site.lang', lang); } catch (e) {}
}

(function () {
  let initial = 'en';
  try {
    const stored = localStorage.getItem('ucm.site.lang');
    if (stored === 'en' || stored === 'pt-BR') initial = stored;
    else if ((navigator.language || '').toLowerCase().startsWith('pt')) initial = 'pt-BR';
  } catch (e) {}
  applyLang(initial);
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.langBtn));
  });
})();



// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Footer year
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });

// Trigger hero reveals immediately
setTimeout(() => {
  document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
}, 100);

// Email reveal (same as thothi.app): the address never appears in the HTML; it is assembled only on click.
const MAIL = { user: 'developer', host: ['br', 'com', 'thothi'] };
function mailAddr() { return MAIL.user + String.fromCharCode(64) + MAIL.host.slice().reverse().join('.'); }
document.addEventListener('click', e => {
  const b = e.target.closest ? e.target.closest('[data-reveal-email]') : null;
  if (!b) return;
  const a = document.createElement('a');
  a.href = 'mai' + 'lto:' + mailAddr();
  a.textContent = mailAddr();
  b.parentNode.replaceChild(a, b);
  a.focus();
});
