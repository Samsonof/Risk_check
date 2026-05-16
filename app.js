const i18n = {
  ru: {
    brandSubtitle: "MVP broker control",
    navDashboard: "Дашборд",
    navQueue: "Очередь риска",
    navClient: "Клиент 360",
    navWithdrawals: "Выводы",
    navBlocks: "Блокировки",
    navRules: "Правила",
    navAccess: "Доступы",
    roleLabel: "Текущая роль",
    languageLabel: "Язык интерфейса",
    eyebrow: "Внутренний мониторинг клиентов",
    searchLabel: "Поиск",
    searchPlaceholder: "ID, email, карта, IP",
    newAlerts: "Новые алерты",
    reviewWithdrawal: "Проверить вывод",
    dashboardTitle: "Дашборд риска",
    queueTitle: "Очередь риска",
    clientTitle: "Клиент 360",
    withdrawalsTitle: "Решение по выводу",
    blocksTitle: "Блокировки",
    rulesTitle: "Правила оценки",
    accessTitle: "Доступы и роли",
    heroTitle: "Сначала решение, потом детали",
    heroText: "Экран показывает, можно ли отдавать вывод: платежи, торговля, KYC, связанные сущности и ответственные за решение собраны в одном месте.",
    heroAction: "Открыть очередь выводов",
    highRisk: "Высокий риск",
    withdrawalsReview: "Выводы на проверке",
    autoApproval: "Автоодобрение",
    reviewSla: "SLA проверки",
    realtimeBlocks: "Real-time blocks",
    investigationQueue: "Очередь расследований",
    investigationQueueHint: "Приоритет считается по риску, сумме вывода и критичности алертов.",
    triggerExamples: "Примеры триггеров",
    triggerExamplesHint: "То, что нужно быстро увидеть ответственному.",
    caseList: "Список кейсов",
    caseListHint: "Фильтр применяется к ID, имени, email, IP и платежным данным.",
    assign: "Назначить",
    openDecision: "Открыть решение",
    clientsForDecision: "Клиенты на решение",
    clientsForDecisionHint: "Выберите заявку, проверьте красные флаги и примите решение.",
    decisionOwners: "Ответственные за решение",
    decisionOwnersHint: "Каждая роль видит свой фокус проверки перед approve/reject.",
    reject: "Отклонить",
    approveRole: "Одобрить ролью",
    auditTrail: "Аудит действий",
    auditTrailHint: "Неизменяемый журнал для расследований и регуляторной проверки.",
    risk: "Риск",
    withdrawal: "Вывод",
    deposit: "Депозит",
    deposits: "Депозиты",
    method: "Метод",
    destination: "Куда",
    amount: "Сумма",
    status: "Статус",
    date: "Дата",
    type: "Тип",
    deals: "Сделки",
    tradeCount: "Количество сделок",
    tradeVolume: "Объем всех сделок",
    deposits30d: "Депозиты за 30 дней",
    withdrawalNow: "Вывод сейчас",
    activeDays: "активных дней",
    kycTiming: "KYC и timing flags",
    kycTimingHint: "Красные карточки нужно проверить до решения по выводу.",
    depositMethods: "Методы депозитов",
    depositMethodsHint: "Какими картами или способами клиент пополнял счет.",
    requestedWithdrawal: "Запрошенный вывод",
    requestedWithdrawalHint: "Метод и направление выплаты.",
    withdrawals30d: "Выводов за 30 дней",
    monthHistory: "История вводов и выводов за последний месяц",
    monthHistoryHint: "Показывает депозиты до KYC, выплаты и текущий hold.",
    decisionSignals: "Сигналы решения",
    decisionSignalsHint: "Главные причины, почему заявка попала на ручную проверку.",
    recommendation: "Рекомендация",
    holdAndReview: "Держать вывод до проверки",
    approveIfClear: "Можно одобрять после проверки",
    pendingApprovals: "Ожидает {n} одобрения",
    approvedByAll: "Вывод одобрен всеми ответственными",
    rejectedState: "Вывод отклонен",
    overrideNote: "Super Admin может выполнить override без лимита на MVP; действие попадет в audit log.",
    clientProfile: "Профиль клиента",
    linkedEntities: "Связанные сущности",
    linkedEntitiesHint: "IP, карта, устройство, телефон, криптокошелек.",
    riskBreakdown: "Состав risk score",
    riskBreakdownHint: "Итоговый балл складывается из платежей, поведения, KYC и связей.",
    backToDecision: "К решению по выводу",
    blocksIntro: "Что блокируем автоматически",
    blocksIntroHint: "Операции получают allow / review / block до выполнения.",
    rulesIntro: "Прозрачные правила MVP",
    rulesIntroHint: "Показываем причину, вес и действие без раскрытия деталей клиенту.",
    accessIntro: "Роли и права",
    accessIntroHint: "Кто видит данные, кто принимает решения и кто может делать override.",
    yes: "Да",
    no: "Нет",
    present: "Есть",
    missing: "Нет",
    beforeKyc: "Были",
    noBeforeKyc: "Нет",
    sourceReview: "Нужна ручная проверка источника средств",
    kycBeforeDeposits: "Первичная проверка была до депозитов",
    tooCloseKyc: "Подчеркнуть: проверка слишком близко к выводу",
    timingOk: "Timing выглядит спокойнее",
    tooSoonAfterDeposit: "Подчеркнуть: быстрый вывод после первого депозита",
    weekOk: "Больше недели после первого депозита",
  },
  en: {
    brandSubtitle: "MVP broker control",
    navDashboard: "Dashboard",
    navQueue: "Risk queue",
    navClient: "Client 360",
    navWithdrawals: "Withdrawals",
    navBlocks: "Blocks",
    navRules: "Rules",
    navAccess: "Access",
    roleLabel: "Current role",
    languageLabel: "Interface language",
    eyebrow: "Internal client monitoring",
    searchLabel: "Search",
    searchPlaceholder: "ID, email, card, IP",
    newAlerts: "New alerts",
    reviewWithdrawal: "Review withdrawal",
    dashboardTitle: "Risk dashboard",
    queueTitle: "Risk queue",
    clientTitle: "Client 360",
    withdrawalsTitle: "Withdrawal decision",
    blocksTitle: "Real-time blocks",
    rulesTitle: "Risk rules",
    accessTitle: "Access and roles",
    heroTitle: "Decision first, details right there",
    heroText: "The screen answers whether the withdrawal can be released: payments, trading, KYC, linked entities and approvers are in one place.",
    heroAction: "Open withdrawal queue",
    highRisk: "High risk",
    withdrawalsReview: "Withdrawals in review",
    autoApproval: "Auto approval",
    reviewSla: "Review SLA",
    realtimeBlocks: "Real-time blocks",
    investigationQueue: "Investigation queue",
    investigationQueueHint: "Priority is based on risk, withdrawal amount and alert severity.",
    triggerExamples: "Trigger examples",
    triggerExamplesHint: "What decision owners need to notice fast.",
    caseList: "Case list",
    caseListHint: "Search by ID, name, email, IP and payment data.",
    assign: "Assign",
    openDecision: "Open decision",
    clientsForDecision: "Clients to decide",
    clientsForDecisionHint: "Pick a request, review red flags and decide.",
    decisionOwners: "Decision owners",
    decisionOwnersHint: "Each role sees its review focus before approve/reject.",
    reject: "Reject",
    approveRole: "Approve as role",
    auditTrail: "Audit trail",
    auditTrailHint: "Immutable log for investigations and regulatory review.",
    risk: "Risk",
    withdrawal: "Withdrawal",
    deposit: "Deposit",
    deposits: "Deposits",
    method: "Method",
    destination: "Destination",
    amount: "Amount",
    status: "Status",
    date: "Date",
    type: "Type",
    deals: "Deals",
    tradeCount: "Number of trades",
    tradeVolume: "Total trade volume",
    deposits30d: "Deposits in 30 days",
    withdrawalNow: "Current withdrawal",
    activeDays: "active days",
    kycTiming: "KYC and timing flags",
    kycTimingHint: "Red cards must be reviewed before releasing funds.",
    depositMethods: "Deposit methods",
    depositMethodsHint: "Cards and methods used for funding.",
    requestedWithdrawal: "Requested withdrawal",
    requestedWithdrawalHint: "Payout method and destination.",
    withdrawals30d: "Withdrawals in 30 days",
    monthHistory: "Deposits and withdrawals over the last month",
    monthHistoryHint: "Shows pre-KYC deposits, payouts and current hold.",
    decisionSignals: "Decision signals",
    decisionSignalsHint: "Main reasons this request is in manual review.",
    recommendation: "Recommendation",
    holdAndReview: "Hold withdrawal for review",
    approveIfClear: "Approve after checks clear",
    pendingApprovals: "Waiting for {n} approval(s)",
    approvedByAll: "Withdrawal approved by all decision owners",
    rejectedState: "Withdrawal rejected",
    overrideNote: "Super Admin can override in MVP; action is written to audit log.",
    clientProfile: "Client profile",
    linkedEntities: "Linked entities",
    linkedEntitiesHint: "IP, card, device, phone, crypto wallet.",
    riskBreakdown: "Risk score breakdown",
    riskBreakdownHint: "Score is based on payments, behavior, KYC and links.",
    backToDecision: "Go to withdrawal decision",
    blocksIntro: "What is blocked automatically",
    blocksIntroHint: "Operations receive allow / review / block before execution.",
    rulesIntro: "Transparent MVP rules",
    rulesIntroHint: "Show reason, weight and action without exposing rule details to clients.",
    accessIntro: "Roles and permissions",
    accessIntroHint: "Who sees data, who decides, who can override.",
    yes: "Yes",
    no: "No",
    present: "Yes",
    missing: "No",
    beforeKyc: "Yes",
    noBeforeKyc: "No",
    sourceReview: "Manual source-of-funds review required",
    kycBeforeDeposits: "KYC Level 1 happened before deposits",
    tooCloseKyc: "Highlight: KYC is too close to withdrawal",
    timingOk: "Timing looks calmer",
    tooSoonAfterDeposit: "Highlight: withdrawal soon after first deposit",
    weekOk: "More than a week after first deposit",
  },
  es: {
    brandSubtitle: "MVP control broker",
    navDashboard: "Panel",
    navQueue: "Cola de riesgo",
    navClient: "Cliente 360",
    navWithdrawals: "Retiros",
    navBlocks: "Bloqueos",
    navRules: "Reglas",
    navAccess: "Accesos",
    roleLabel: "Rol actual",
    languageLabel: "Idioma",
    eyebrow: "Monitoreo interno de clientes",
    searchLabel: "Buscar",
    searchPlaceholder: "ID, email, tarjeta, IP",
    newAlerts: "Alertas nuevas",
    reviewWithdrawal: "Revisar retiro",
    dashboardTitle: "Panel de riesgo",
    queueTitle: "Cola de riesgo",
    clientTitle: "Cliente 360",
    withdrawalsTitle: "Decisión de retiro",
    blocksTitle: "Bloqueos en tiempo real",
    rulesTitle: "Reglas de riesgo",
    accessTitle: "Accesos y roles",
    heroTitle: "Primero la decisión, luego el detalle",
    heroText: "La pantalla responde si se puede liberar el retiro: pagos, trading, KYC, vínculos y aprobadores están en un solo lugar.",
    heroAction: "Abrir cola de retiros",
    highRisk: "Alto riesgo",
    withdrawalsReview: "Retiros en revisión",
    autoApproval: "Auto aprobación",
    reviewSla: "SLA revisión",
    realtimeBlocks: "Bloqueos real-time",
    investigationQueue: "Cola de investigación",
    investigationQueueHint: "La prioridad se calcula por riesgo, importe y severidad de alertas.",
    triggerExamples: "Ejemplos de triggers",
    triggerExamplesHint: "Lo que el responsable debe notar rápido.",
    caseList: "Lista de casos",
    caseListHint: "Busca por ID, nombre, email, IP y datos de pago.",
    assign: "Asignar",
    openDecision: "Abrir decisión",
    clientsForDecision: "Clientes para decidir",
    clientsForDecisionHint: "Elige una solicitud, revisa flags y decide.",
    decisionOwners: "Responsables de decisión",
    decisionOwnersHint: "Cada rol ve su foco de revisión antes de aprobar/rechazar.",
    reject: "Rechazar",
    approveRole: "Aprobar como rol",
    auditTrail: "Auditoría",
    auditTrailHint: "Registro inmutable para investigaciones y revisión regulatoria.",
    risk: "Riesgo",
    withdrawal: "Retiro",
    deposit: "Depósito",
    deposits: "Depósitos",
    method: "Método",
    destination: "Destino",
    amount: "Importe",
    status: "Estado",
    date: "Fecha",
    type: "Tipo",
    deals: "Operaciones",
    tradeCount: "Número de operaciones",
    tradeVolume: "Volumen total",
    deposits30d: "Depósitos en 30 días",
    withdrawalNow: "Retiro actual",
    activeDays: "días activos",
    kycTiming: "KYC y timing flags",
    kycTimingHint: "Las tarjetas rojas deben revisarse antes de liberar fondos.",
    depositMethods: "Métodos de depósito",
    depositMethodsHint: "Tarjetas y métodos usados para fondeo.",
    requestedWithdrawal: "Retiro solicitado",
    requestedWithdrawalHint: "Método y destino del pago.",
    withdrawals30d: "Retiros en 30 días",
    monthHistory: "Depósitos y retiros del último mes",
    monthHistoryHint: "Muestra depósitos pre-KYC, pagos y hold actual.",
    decisionSignals: "Señales de decisión",
    decisionSignalsHint: "Razones principales de la revisión manual.",
    recommendation: "Recomendación",
    holdAndReview: "Mantener retiro en revisión",
    approveIfClear: "Aprobar si los checks están limpios",
    pendingApprovals: "Faltan {n} aprobación(es)",
    approvedByAll: "Retiro aprobado por todos los responsables",
    rejectedState: "Retiro rechazado",
    overrideNote: "Super Admin puede hacer override en MVP; queda en auditoría.",
    clientProfile: "Perfil del cliente",
    linkedEntities: "Entidades vinculadas",
    linkedEntitiesHint: "IP, tarjeta, dispositivo, teléfono, wallet crypto.",
    riskBreakdown: "Composición del score",
    riskBreakdownHint: "El score combina pagos, comportamiento, KYC y vínculos.",
    backToDecision: "Ir a decisión de retiro",
    blocksIntro: "Qué se bloquea automáticamente",
    blocksIntroHint: "Las operaciones reciben allow / review / block antes de ejecutarse.",
    rulesIntro: "Reglas transparentes MVP",
    rulesIntroHint: "Mostrar razón, peso y acción sin exponer detalles al cliente.",
    accessIntro: "Roles y permisos",
    accessIntroHint: "Quién ve datos, quién decide y quién puede hacer override.",
    yes: "Sí",
    no: "No",
    present: "Sí",
    missing: "No",
    beforeKyc: "Sí",
    noBeforeKyc: "No",
    sourceReview: "Revisión manual de origen de fondos requerida",
    kycBeforeDeposits: "KYC Nivel 1 ocurrió antes de depósitos",
    tooCloseKyc: "Marcar: KYC demasiado cerca del retiro",
    timingOk: "Timing se ve más tranquilo",
    tooSoonAfterDeposit: "Marcar: retiro muy pronto tras primer depósito",
    weekOk: "Más de una semana tras primer depósito",
  },
};

const triggerCatalog = {
  twoCardsSameBank: {
    severity: "warning",
    labels: {
      ru: "2+ разные карты одного банка",
      en: "2+ different cards from one bank",
      es: "2+ tarjetas distintas del mismo banco",
    },
    details: {
      ru: "Клиент пополнял счет несколькими картами одного банка. Нужна проверка владельца и паттерна.",
      en: "Client funded with multiple cards from the same bank. Check ownership and pattern.",
      es: "El cliente depositó con varias tarjetas del mismo banco. Revisar titularidad y patrón.",
    },
  },
  failedPaymentsDescending: {
    severity: "danger",
    labels: {
      ru: "Сумма неудачных платежей убывала",
      en: "Failed payment amount was decreasing",
      es: "Importe de pagos fallidos en descenso",
    },
    details: {
      ru: "Похоже на подбор доступного баланса: 5000 → 3000 → 1000.",
      en: "Looks like balance probing: 5000 → 3000 → 1000.",
      es: "Parece prueba de saldo: 5000 → 3000 → 1000.",
    },
  },
  foreignCardCountry: {
    severity: "warning",
    labels: {
      ru: "Карта банка другой страны",
      en: "Bank card from another country",
      es: "Tarjeta bancaria de otro país",
    },
    details: {
      ru: "Страна BIN карты не совпадает со страной регистрации клиента.",
      en: "Card BIN country does not match registration country.",
      es: "El país BIN de la tarjeta no coincide con el país de registro.",
    },
  },
  sharedCryptoWallet: {
    severity: "danger",
    labels: {
      ru: "Криптокошелек уже есть у другого клиента",
      en: "Crypto wallet already used by another client",
      es: "Wallet crypto ya usado por otro cliente",
    },
    details: {
      ru: "Адрес вывода связан с другим аккаунтом. Блокировать авто-вывод.",
      en: "Withdrawal address is linked to another account. Block auto payout.",
      es: "La dirección de retiro está vinculada a otra cuenta. Bloquear auto pago.",
    },
  },
  depositBeforeKyc: {
    severity: "danger",
    labels: {
      ru: "Депозиты до KYC Level 1",
      en: "Deposits before KYC Level 1",
      es: "Depósitos antes de KYC Nivel 1",
    },
    details: {
      ru: "Деньги пришли до первичной проверки документов.",
      en: "Funds arrived before initial document verification.",
      es: "Los fondos llegaron antes de la verificación inicial.",
    },
  },
  kycTooClose: {
    severity: "danger",
    labels: {
      ru: "KYC L1 менее 36 часов до вывода",
      en: "KYC L1 less than 36h before withdrawal",
      es: "KYC L1 menos de 36h antes del retiro",
    },
    details: {
      ru: "Проверка завершена слишком близко к запросу вывода.",
      en: "Verification completed too close to withdrawal request.",
      es: "La verificación terminó demasiado cerca del retiro.",
    },
  },
  noTrading: {
    severity: "danger",
    labels: {
      ru: "Нет торгов до вывода",
      en: "No trading before withdrawal",
      es: "Sin trading antes del retiro",
    },
    details: {
      ru: "Пополнение было, но клиент почти не торговал или не торговал совсем.",
      en: "Client funded the account but barely traded or did not trade.",
      es: "El cliente depositó pero casi no operó o no operó.",
    },
  },
  ipDeviceCluster: {
    severity: "warning",
    labels: {
      ru: "Общий IP/device cluster",
      en: "Shared IP/device cluster",
      es: "Cluster IP/dispositivo compartido",
    },
    details: {
      ru: "IP или устройство встречается у нескольких учеток.",
      en: "IP or device appears across multiple accounts.",
      es: "IP o dispositivo aparece en varias cuentas.",
    },
  },
  securityChange: {
    severity: "warning",
    labels: {
      ru: "Смена email/2FA/телефона перед выводом",
      en: "Email/2FA/phone changed before withdrawal",
      es: "Cambio de email/2FA/teléfono antes del retiro",
    },
    details: {
      ru: "После security change операции ставятся на hold до проверки.",
      en: "After a security change, operations go on hold until review.",
      es: "Tras cambios de seguridad, operaciones quedan en hold.",
    },
  },
  bonusAbuse: {
    severity: "warning",
    labels: {
      ru: "Похоже на bonus/trading abuse",
      en: "Possible bonus/trading abuse",
      es: "Posible abuso de bono/trading",
    },
    details: {
      ru: "Координация, hedging или аномальная активность вокруг бонусов.",
      en: "Coordinated trading, hedging or bonus-related anomalies.",
      es: "Trading coordinado, hedging o anomalías relacionadas con bonos.",
    },
  },
};

function approvalTemplate(overrides = {}) {
  return [
    { key: "risk", role: "Risk Manager", person: "Elena Morozova", focus: overrides.risk || "trading, linked accounts, behavior", status: "pending" },
    { key: "compliance", role: "Compliance Lead", person: "Marta Silva", focus: overrides.compliance || "KYC, AML, source of funds", status: "pending" },
    { key: "finance", role: "Finance Ops", person: "David Kim", focus: overrides.finance || "payment method, payout destination, PSP status", status: "pending" },
  ];
}

const cases = [
  {
    id: "C-10482",
    name: "Ivan Petrov",
    country: "Poland",
    ip: "185.17.8.44",
    email: "ivan.petrov@example.com",
    phone: "+44 7700 900112",
    score: 92,
    level: "Critical",
    recommendation: "hold",
    triggerCodes: ["sharedCryptoWallet", "kycTooClose", "depositBeforeKyc", "noTrading"],
    lastEvent: "2026-05-16 10:41",
    withdrawal: { requestId: "W-7781", amount: 14200, currency: "USD", method: "USDT TRC20", destination: "Wallet 0x7a...19b", requestedAt: "2026-05-16T10:41:00" },
    trading: { deals: 3, volume: 18400, activeDays: 1, comment: "1 micro trade after three deposits." },
    deposits: {
      total30d: 18600,
      firstDepositAt: "2026-05-11T14:10:00",
      beforeKycLevel1: true,
      methods: [
        { label: "Visa 4899 **** 4412", count: 2, amount: 10400, status: "shared card" },
        { label: "USDT TRC20", count: 1, amount: 8200, status: "new wallet" },
      ],
    },
    withdrawals30d: { count: 1, total: 14200 },
    kyc: { level1At: "2026-05-15T02:20:00", level2: false, addressProof: "not provided" },
    monthlyEvents: [
      ["2026-05-11", "Deposit", "Visa 4899 **** 4412", "USD 5,200", "before KYC L1"],
      ["2026-05-12", "Deposit", "Visa 4899 **** 4412", "USD 5,200", "before KYC L1"],
      ["2026-05-14", "Deposit", "USDT TRC20", "USD 8,200", "new wallet"],
      ["2026-05-15", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-16", "Withdrawal", "USDT TRC20", "USD 14,200", "manual review"],
    ],
    linkedEntities: ["IP 185.17.8.44", "Card 4899 **** 4412", "Device fp-88A1", "Wallet 0x7a...19b", "C-10491"],
    scoreBreakdown: [88, 91, 77, 84, 90],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10491",
    name: "Mark Novak",
    country: "Czechia",
    ip: "185.17.8.44",
    email: "mark.n@example.net",
    phone: "+420 601 221 447",
    score: 78,
    level: "High",
    recommendation: "hold",
    triggerCodes: ["ipDeviceCluster", "foreignCardCountry"],
    lastEvent: "2026-05-16 09:30",
    withdrawal: { requestId: "W-7776", amount: 7900, currency: "EUR", method: "Bank transfer SEPA", destination: "IBAN CZ65 **** 9921", requestedAt: "2026-05-16T09:30:00" },
    trading: { deals: 28, volume: 126500, activeDays: 8, comment: "Trading exists, but IP/device overlaps with a high-risk account." },
    deposits: {
      total30d: 10300,
      firstDepositAt: "2026-05-02T11:15:00",
      beforeKycLevel1: false,
      methods: [
        { label: "Mastercard 5321 **** 8804", count: 3, amount: 7800, status: "BIN: SK" },
        { label: "Bank transfer SEPA", count: 1, amount: 2500, status: "same beneficiary" },
      ],
    },
    withdrawals30d: { count: 2, total: 9100 },
    kyc: { level1At: "2026-05-02T08:10:00", level2: true, addressProof: "verified" },
    monthlyEvents: [
      ["2026-05-02", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-02", "Deposit", "Mastercard 5321 **** 8804", "EUR 2,800", "BIN mismatch"],
      ["2026-05-08", "Deposit", "SEPA", "EUR 2,500", "ok"],
      ["2026-05-10", "Withdrawal", "SEPA", "EUR 1,200", "paid"],
      ["2026-05-16", "Withdrawal", "SEPA", "EUR 7,900", "manual review"],
    ],
    linkedEntities: ["IP 185.17.8.44", "Device fp-88A1", "C-10482", "IBAN CZ65 **** 9921"],
    scoreBreakdown: [72, 89, 38, 30, 82],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10319",
    name: "Sofia Almeida",
    country: "Portugal",
    ip: "45.91.21.80",
    email: "sofia.a@example.org",
    phone: "+351 912 440 109",
    score: 72,
    level: "High",
    recommendation: "hold",
    triggerCodes: ["noTrading", "depositBeforeKyc", "kycTooClose"],
    lastEvent: "2026-05-16 08:55",
    withdrawal: { requestId: "W-7769", amount: 3440, currency: "USD", method: "Mastercard refund", destination: "Mastercard 5528 **** 1033", requestedAt: "2026-05-16T08:55:00" },
    trading: { deals: 0, volume: 0, activeDays: 0, comment: "No trades after deposits." },
    deposits: {
      total30d: 3800,
      firstDepositAt: "2026-05-15T13:05:00",
      beforeKycLevel1: true,
      methods: [{ label: "Mastercard 5528 **** 1033", count: 2, amount: 3800, status: "same day deposits" }],
    },
    withdrawals30d: { count: 1, total: 3440 },
    kyc: { level1At: "2026-05-15T21:40:00", level2: false, addressProof: "requested" },
    monthlyEvents: [
      ["2026-05-15", "Deposit", "Mastercard 5528 **** 1033", "USD 1,800", "before KYC L1"],
      ["2026-05-15", "Deposit", "Mastercard 5528 **** 1033", "USD 2,000", "before KYC L1"],
      ["2026-05-15", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-16", "Withdrawal", "Mastercard refund", "USD 3,440", "manual review"],
    ],
    linkedEntities: ["Card 5528 **** 1033", "IP 45.91.21.80", "No trading activity"],
    scoreBreakdown: [76, 42, 95, 79, 28],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10244",
    name: "Amir Cohen",
    country: "Israel",
    ip: "102.128.33.12",
    email: "amir.c@example.com",
    phone: "+972 50 991 7721",
    score: 66,
    level: "Medium",
    recommendation: "review",
    triggerCodes: ["securityChange"],
    lastEvent: "2026-05-16 08:21",
    withdrawal: { requestId: "W-7751", amount: 1300, currency: "USD", method: "Bank transfer", destination: "IBAN IL11 **** 2209", requestedAt: "2026-05-16T08:45:00" },
    trading: { deals: 42, volume: 214000, activeDays: 14, comment: "Healthy trading history, but security changes require hold." },
    deposits: { total30d: 5200, firstDepositAt: "2026-04-24T10:00:00", beforeKycLevel1: false, methods: [{ label: "Bank transfer", count: 2, amount: 5200, status: "same account" }] },
    withdrawals30d: { count: 3, total: 4700 },
    kyc: { level1At: "2026-04-23T16:20:00", level2: true, addressProof: "verified" },
    monthlyEvents: [
      ["2026-04-24", "Deposit", "Bank transfer", "USD 2,800", "ok"],
      ["2026-05-01", "Withdrawal", "Bank transfer", "USD 1,500", "paid"],
      ["2026-05-08", "Deposit", "Bank transfer", "USD 2,400", "ok"],
      ["2026-05-15", "Security", "Phone change", "-", "hold trigger"],
      ["2026-05-16", "Withdrawal", "Bank transfer", "USD 1,300", "manual review"],
    ],
    linkedEntities: ["New device fp-34B2", "Phone changed", "IBAN IL11 **** 2209"],
    scoreBreakdown: [40, 68, 22, 18, 36],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10508",
    name: "Elena García",
    country: "Spain",
    ip: "88.12.44.19",
    email: "elena.garcia@example.es",
    phone: "+34 612 883 901",
    score: 74,
    level: "High",
    recommendation: "hold",
    triggerCodes: ["twoCardsSameBank", "failedPaymentsDescending"],
    lastEvent: "2026-05-16 11:05",
    withdrawal: { requestId: "W-7790", amount: 5200, currency: "EUR", method: "Visa OCT", destination: "Visa 4147 **** 8011", requestedAt: "2026-05-16T11:05:00" },
    trading: { deals: 9, volume: 42800, activeDays: 3, comment: "Low trading depth relative to deposit velocity." },
    deposits: {
      total30d: 7600,
      firstDepositAt: "2026-05-10T10:30:00",
      beforeKycLevel1: false,
      methods: [
        { label: "Santander Visa 4147 **** 8011", count: 2, amount: 4200, status: "same bank" },
        { label: "Santander Mastercard 5355 **** 2040", count: 1, amount: 2400, status: "same bank" },
        { label: "Failed attempts", count: 3, amount: 0, status: "5000 → 3000 → 1000" },
      ],
    },
    withdrawals30d: { count: 1, total: 5200 },
    kyc: { level1At: "2026-05-10T09:00:00", level2: true, addressProof: "verified" },
    monthlyEvents: [
      ["2026-05-10", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-10", "Failed deposit", "Santander Visa", "EUR 5,000", "declined"],
      ["2026-05-10", "Failed deposit", "Santander Visa", "EUR 3,000", "declined"],
      ["2026-05-10", "Failed deposit", "Santander Visa", "EUR 1,000", "declined"],
      ["2026-05-11", "Deposit", "Santander Visa", "EUR 4,200", "ok"],
      ["2026-05-12", "Deposit", "Santander Mastercard", "EUR 2,400", "same bank"],
      ["2026-05-16", "Withdrawal", "Visa OCT", "EUR 5,200", "manual review"],
    ],
    linkedEntities: ["Santander BIN cluster", "Failed payment ladder", "Visa 4147 **** 8011"],
    scoreBreakdown: [82, 44, 57, 22, 38],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10512",
    name: "Diego Ruiz",
    country: "Mexico",
    ip: "201.141.8.72",
    email: "diego.ruiz@example.mx",
    phone: "+52 55 4120 8871",
    score: 81,
    level: "High",
    recommendation: "hold",
    triggerCodes: ["foreignCardCountry", "sharedCryptoWallet"],
    lastEvent: "2026-05-16 11:20",
    withdrawal: { requestId: "W-7794", amount: 6800, currency: "USD", method: "USDT ERC20", destination: "Wallet 0xb4...e91", requestedAt: "2026-05-16T11:20:00" },
    trading: { deals: 17, volume: 76800, activeDays: 5, comment: "Trading exists, but payout wallet is shared." },
    deposits: {
      total30d: 9200,
      firstDepositAt: "2026-05-06T18:10:00",
      beforeKycLevel1: false,
      methods: [{ label: "Visa 4777 **** 0921", count: 3, amount: 9200, status: "BIN: Colombia" }],
    },
    withdrawals30d: { count: 1, total: 6800 },
    kyc: { level1At: "2026-05-06T12:40:00", level2: false, addressProof: "requested" },
    monthlyEvents: [
      ["2026-05-06", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-06", "Deposit", "Visa 4777 **** 0921", "USD 3,200", "foreign BIN"],
      ["2026-05-08", "Deposit", "Visa 4777 **** 0921", "USD 2,500", "foreign BIN"],
      ["2026-05-14", "Deposit", "Visa 4777 **** 0921", "USD 3,500", "foreign BIN"],
      ["2026-05-16", "Withdrawal", "USDT ERC20", "USD 6,800", "shared wallet"],
    ],
    linkedEntities: ["Wallet 0xb4...e91", "C-10482 wallet cluster", "Foreign BIN: CO"],
    scoreBreakdown: [84, 69, 45, 66, 88],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10521",
    name: "Nina Petrova",
    country: "Bulgaria",
    ip: "77.70.21.9",
    email: "nina.petrova@example.bg",
    phone: "+359 88 711 5401",
    score: 58,
    level: "Medium",
    recommendation: "review",
    triggerCodes: ["twoCardsSameBank"],
    lastEvent: "2026-05-16 12:02",
    withdrawal: { requestId: "W-7801", amount: 2100, currency: "EUR", method: "Bank card refund", destination: "Visa 4012 **** 7710", requestedAt: "2026-05-16T12:02:00" },
    trading: { deals: 36, volume: 98500, activeDays: 12, comment: "Trading is present; payment ownership still needs check." },
    deposits: {
      total30d: 4800,
      firstDepositAt: "2026-04-30T09:20:00",
      beforeKycLevel1: false,
      methods: [
        { label: "DSK Visa 4012 **** 7710", count: 2, amount: 2600, status: "same bank" },
        { label: "DSK Mastercard 5400 **** 1182", count: 1, amount: 2200, status: "same bank" },
      ],
    },
    withdrawals30d: { count: 2, total: 3300 },
    kyc: { level1At: "2026-04-29T15:50:00", level2: true, addressProof: "verified" },
    monthlyEvents: [
      ["2026-04-30", "Deposit", "DSK Visa", "EUR 1,300", "ok"],
      ["2026-05-03", "Deposit", "DSK Mastercard", "EUR 2,200", "same bank"],
      ["2026-05-07", "Withdrawal", "Visa refund", "EUR 1,200", "paid"],
      ["2026-05-12", "Deposit", "DSK Visa", "EUR 1,300", "ok"],
      ["2026-05-16", "Withdrawal", "Card refund", "EUR 2,100", "manual review"],
    ],
    linkedEntities: ["DSK bank card cluster", "Visa 4012 **** 7710", "Mastercard 5400 **** 1182"],
    scoreBreakdown: [59, 34, 20, 18, 46],
    approvals: approvalTemplate(),
  },
  {
    id: "C-10533",
    name: "Lucas Martin",
    country: "Argentina",
    ip: "190.210.55.13",
    email: "lucas.martin@example.ar",
    phone: "+54 11 5021 8890",
    score: 83,
    level: "High",
    recommendation: "hold",
    triggerCodes: ["bonusAbuse", "ipDeviceCluster", "failedPaymentsDescending"],
    lastEvent: "2026-05-16 12:24",
    withdrawal: { requestId: "W-7808", amount: 9700, currency: "USD", method: "USDT TRC20", destination: "Wallet 0x91...af0", requestedAt: "2026-05-16T12:24:00" },
    trading: { deals: 86, volume: 612000, activeDays: 4, comment: "High volume in short period around bonus campaign." },
    deposits: {
      total30d: 11800,
      firstDepositAt: "2026-05-13T16:30:00",
      beforeKycLevel1: false,
      methods: [
        { label: "Visa 4509 **** 4091", count: 2, amount: 7800, status: "ok" },
        { label: "Failed attempts", count: 2, amount: 0, status: "7000 → 4000" },
      ],
    },
    withdrawals30d: { count: 1, total: 9700 },
    kyc: { level1At: "2026-05-13T12:00:00", level2: false, addressProof: "not provided" },
    monthlyEvents: [
      ["2026-05-13", "KYC L1", "Documents", "-", "approved"],
      ["2026-05-13", "Failed deposit", "Visa 4509 **** 4091", "USD 7,000", "declined"],
      ["2026-05-13", "Failed deposit", "Visa 4509 **** 4091", "USD 4,000", "declined"],
      ["2026-05-14", "Deposit", "Visa 4509 **** 4091", "USD 7,800", "ok"],
      ["2026-05-15", "Trading", "Bonus campaign", "USD 612,000 vol.", "abuse watch"],
      ["2026-05-16", "Withdrawal", "USDT TRC20", "USD 9,700", "manual review"],
    ],
    linkedEntities: ["Device fp-BONUS1", "IP cluster 190.210.55.13", "Bonus campaign group"],
    scoreBreakdown: [76, 71, 88, 64, 79],
    approvals: approvalTemplate(),
  },
];

const roleNames = {
  superadmin: "Super Admin",
  compliance: "Compliance Lead",
  risk: "Risk Manager",
  finance: "Finance Ops",
  support: "Support Read Only",
};

const scoreLabels = {
  ru: ["Платежи и выводы", "Гео и устройство", "Торговая активность", "KYC / AML", "Связанные аккаунты"],
  en: ["Payments and withdrawals", "Geo and device", "Trading activity", "KYC / AML", "Linked accounts"],
  es: ["Pagos y retiros", "Geo y dispositivo", "Actividad trading", "KYC / AML", "Cuentas vinculadas"],
};

const pageTitleKeys = {
  dashboard: "dashboardTitle",
  queue: "queueTitle",
  client: "clientTitle",
  withdrawals: "withdrawalsTitle",
  blocks: "blocksTitle",
  rules: "rulesTitle",
  access: "accessTitle",
};

let currentLang = "ru";
let selectedCase = cases[0];
let auditEvents = [
  "10:44 Intercom alert sent to support",
  "10:42 Auto-withdrawal blocked by rule GEO-04",
  "10:41 Withdrawal request created",
];

function t(key, params = {}) {
  let value = i18n[currentLang][key] || i18n.ru[key] || key;
  Object.entries(params).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function triggerLabel(code) {
  return triggerCatalog[code].labels[currentLang] || triggerCatalog[code].labels.ru;
}

function triggerDetail(code) {
  return triggerCatalog[code].details[currentLang] || triggerCatalog[code].details.ru;
}

function riskClass(score) {
  if (score >= 85) return "danger";
  if (score >= 70) return "warning";
  if (score >= 40) return "neutral";
  return "calm";
}

function money(amount, currency = "USD") {
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

function hoursBetween(start, end) {
  return Math.round((new Date(end) - new Date(start)) / 36e5);
}

function daysBetween(start, end) {
  return Math.round((new Date(end) - new Date(start)) / 864e5);
}

function localizeStatic() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelector("#searchInput").placeholder = t("searchPlaceholder");
  const activeView = document.querySelector(".view.active-view")?.id || "dashboard";
  document.querySelector("#pageTitle").textContent = t(pageTitleKeys[activeView]);
}

function getKycFlags(item) {
  const hoursAfterL1 = hoursBetween(item.kyc.level1At, item.withdrawal.requestedAt);
  const daysAfterFirstDeposit = daysBetween(item.deposits.firstDepositAt, item.withdrawal.requestedAt);
  return [
    {
      label: "KYC Level 2",
      value: item.kyc.level2 ? t("present") : t("missing"),
      state: item.kyc.level2 ? "calm" : "danger",
      detail: item.kyc.level2 ? t("yes") : `Address proof: ${item.kyc.addressProof}`,
    },
    {
      label: "KYC Level 1",
      value: item.deposits.beforeKycLevel1 ? t("beforeKyc") : t("noBeforeKyc"),
      state: item.deposits.beforeKycLevel1 ? "danger" : "calm",
      detail: item.deposits.beforeKycLevel1 ? t("sourceReview") : t("kycBeforeDeposits"),
    },
    {
      label: triggerLabel("kycTooClose"),
      value: `${hoursAfterL1} h`,
      state: hoursAfterL1 < 36 ? "danger" : "calm",
      detail: hoursAfterL1 < 36 ? t("tooCloseKyc") : t("timingOk"),
    },
    {
      label: currentLang === "ru" ? "Вывод менее недели после первого депозита" : currentLang === "es" ? "Retiro en menos de una semana tras primer depósito" : "Withdrawal less than a week after first deposit",
      value: `${daysAfterFirstDeposit} d`,
      state: daysAfterFirstDeposit < 7 ? "danger" : "calm",
      detail: daysAfterFirstDeposit < 7 ? t("tooSoonAfterDeposit") : t("weekOk"),
    },
  ];
}

function renderDashboardHero() {
  document.querySelector("#dashboardHero").innerHTML = `
    <div>
      <span class="tiny-label">${t("recommendation")}</span>
      <h2>${t("heroTitle")}</h2>
      <p>${t("heroText")}</p>
    </div>
    <button class="primary-action" type="button" data-view-shortcut="withdrawals">${t("heroAction")}</button>
  `;
}

function renderMetrics() {
  const metrics = [
    [t("highRisk"), "52", "+16 / 24h", "danger"],
    [t("withdrawalsReview"), "39", "USD 512,400", "warning"],
    [t("autoApproval"), "68%", "low-risk flow", "calm"],
    [t("reviewSla"), "18 min", "median", "neutral"],
    [t("realtimeBlocks"), "21", "trade / deposit / withdrawal", "danger"],
  ];
  document.querySelector("#metricGrid").innerHTML = metrics
    .map(([label, value, hint, tone]) => `<article class="metric ${tone}"><span>${label}</span><strong>${value}</strong><small>${hint}</small></article>`)
    .join("");
}

function renderDashboardQueue() {
  document.querySelector("#dashboardQueue").innerHTML = cases
    .slice(0, 5)
    .map(
      (item) => `
        <button class="queue-item" data-case="${item.id}" data-open="withdrawals" type="button">
          <div><strong>${item.name}</strong><span>${item.id} · ${item.country}</span></div>
          <div><strong>${money(item.withdrawal.amount, item.withdrawal.currency)}</strong><span>${item.withdrawal.method}</span></div>
          <div><strong>${triggerLabel(item.triggerCodes[0])}</strong><span>${item.trading.deals} ${t("deals")} · ${money(item.trading.volume)}</span></div>
          <span class="pill ${riskClass(item.score)}">${item.score} ${item.level}</span>
        </button>
      `,
    )
    .join("");
}

function renderDashboardTriggers() {
  const codes = ["twoCardsSameBank", "failedPaymentsDescending", "foreignCardCountry", "sharedCryptoWallet", "depositBeforeKyc", "bonusAbuse"];
  document.querySelector("#dashboardTriggers").innerHTML = codes
    .map(
      (code) => `
        <article class="trigger-card ${triggerCatalog[code].severity}">
          <strong>${triggerLabel(code)}</strong>
          <span>${triggerDetail(code)}</span>
        </article>
      `,
    )
    .join("");
}

function renderCaseTable(filter = "") {
  const normalized = filter.trim().toLowerCase();
  const filteredCases = cases.filter((item) =>
    [item.id, item.name, item.email, item.ip, item.withdrawal.method, item.withdrawal.destination, item.triggerCodes.map(triggerLabel).join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );

  document.querySelector("#caseTable").innerHTML = filteredCases
    .map(
      (item) => `
        <button class="case-row ${item.id === selectedCase.id ? "selected" : ""}" data-case="${item.id}" data-open="client" type="button">
          <div><strong>${item.name}</strong><span>${item.id} · ${item.email}</span></div>
          <div><strong>${item.trading.deals} ${t("deals")}</strong><span>${t("tradeVolume")}: ${money(item.trading.volume)}</span></div>
          <div><strong>${money(item.withdrawal.amount, item.withdrawal.currency)}</strong><span>${item.withdrawal.method}</span></div>
          <div><strong>${triggerLabel(item.triggerCodes[0])}</strong><span>${item.lastEvent}</span></div>
          <span class="pill ${riskClass(item.score)}">${item.score}</span>
        </button>
      `,
    )
    .join("");
}

function renderSelectedCase() {
  document.querySelector("#selectedName").textContent = selectedCase.name;
  document.querySelector("#selectedMeta").textContent = `${selectedCase.id} · ${selectedCase.country} · ${selectedCase.ip}`;
  document.querySelector("#selectedScore").textContent = selectedCase.score;
  const pill = document.querySelector("#selectedRiskPill");
  pill.textContent = selectedCase.level;
  pill.className = `pill ${riskClass(selectedCase.score)}`;
  document.querySelector("#selectedDetails").innerHTML = `
    <div><span>${t("deals")}</span><strong>${selectedCase.trading.deals}</strong></div>
    <div><span>${t("tradeVolume")}</span><strong>${money(selectedCase.trading.volume)}</strong></div>
    <div><span>${t("withdrawal")}</span><strong>${money(selectedCase.withdrawal.amount, selectedCase.withdrawal.currency)}</strong></div>
    <div><span>${t("method")}</span><strong>${selectedCase.withdrawal.method}</strong></div>
  `;
}

function renderWithdrawalCaseList() {
  const list = document.querySelector("#withdrawalCaseList");
  if (!list) return;
  list.innerHTML = cases
    .map((item) => {
      const flags = getKycFlags(item).filter((flag) => flag.state === "danger").length + item.triggerCodes.length;
      return `
        <button class="decision-case ${item.id === selectedCase.id ? "selected" : ""}" data-case="${item.id}" data-open="withdrawals" type="button">
          <span class="pill ${riskClass(item.score)}">${item.score} ${item.level}</span>
          <strong>${item.name}</strong>
          <span>${item.id} · ${money(item.withdrawal.amount, item.withdrawal.currency)} · ${item.withdrawal.method}</span>
          <small>${item.trading.deals} ${t("deals")} · ${money(item.trading.volume)} · ${flags} flags</small>
        </button>
      `;
    })
    .join("");
}

function renderTriggerCards(item) {
  return item.triggerCodes
    .map(
      (code) => `
        <article class="trigger-card ${triggerCatalog[code].severity}">
          <strong>${triggerLabel(code)}</strong>
          <span>${triggerDetail(code)}</span>
        </article>
      `,
    )
    .join("");
}

function renderKycChecks(item) {
  return getKycFlags(item)
    .map(
      (flag) => `
        <article class="check-card ${flag.state}">
          <span>${flag.label}</span>
          <strong>${flag.value}</strong>
          <small>${flag.detail}</small>
        </article>
      `,
    )
    .join("");
}

function renderPaymentMethods(item) {
  return item.deposits.methods
    .map(
      (method) => `
        <div class="method-row">
          <div><strong>${method.label}</strong><span>${method.status}</span></div>
          <b>${method.count} ${t("deposits")}</b>
          <b>${money(method.amount)}</b>
        </div>
      `,
    )
    .join("");
}

function renderMonthlyHistory(item) {
  return item.monthlyEvents
    .map(([date, type, method, amount, status]) => {
      const flagged = /before|manual|hold|declined|shared|foreign|abuse|mismatch/i.test(status);
      return `<div class="history-row ${flagged ? "flagged" : ""}"><span>${date}</span><strong>${type}</strong><span>${method}</span><b>${amount}</b><span>${status}</span></div>`;
    })
    .join("");
}

function renderRecommendation(item) {
  const tone = item.recommendation === "hold" ? "danger" : "warning";
  const text = item.recommendation === "hold" ? t("holdAndReview") : t("approveIfClear");
  return `<div class="recommendation ${tone}"><span>${t("recommendation")}</span><strong>${text}</strong><small>${triggerLabel(item.triggerCodes[0])}</small></div>`;
}

function renderDecisionDossier() {
  const root = document.querySelector("#decisionDossier");
  if (!root) return;

  root.innerHTML = `
    <section class="client-header decision-header">
      <div>
        <p class="eyebrow">${selectedCase.withdrawal.requestId} · ${selectedCase.id}</p>
        <h2>${selectedCase.name}</h2>
        <span class="muted">${selectedCase.email} · ${selectedCase.phone} · ${selectedCase.country}</span>
      </div>
      <div class="client-status">
        <span class="pill ${riskClass(selectedCase.score)}">${t("risk")} ${selectedCase.score}</span>
        <span class="pill warning">${t("withdrawal")}: ${money(selectedCase.withdrawal.amount, selectedCase.withdrawal.currency)}</span>
        <span class="pill neutral">${selectedCase.withdrawal.method}</span>
      </div>
    </section>

    <section class="decision-summary">
      ${renderRecommendation(selectedCase)}
      <div class="soft-checklist">
        <span>${t("tradeCount")}: <strong>${selectedCase.trading.deals}</strong></span>
        <span>${t("deposits30d")}: <strong>${money(selectedCase.deposits.total30d)}</strong></span>
        <span>KYC L2: <strong>${selectedCase.kyc.level2 ? t("yes") : t("no")}</strong></span>
      </div>
    </section>

    <div class="decision-metrics">
      <article class="metric neutral"><span>${t("tradeCount")}</span><strong>${selectedCase.trading.deals}</strong><small>${selectedCase.trading.activeDays} ${t("activeDays")}</small></article>
      <article class="metric neutral"><span>${t("tradeVolume")}</span><strong>${money(selectedCase.trading.volume)}</strong><small>${selectedCase.trading.comment}</small></article>
      <article class="metric warning"><span>${t("deposits30d")}</span><strong>${money(selectedCase.deposits.total30d)}</strong><small>${selectedCase.deposits.methods.length} method(s)</small></article>
      <article class="metric danger"><span>${t("withdrawalNow")}</span><strong>${money(selectedCase.withdrawal.amount, selectedCase.withdrawal.currency)}</strong><small>${selectedCase.withdrawal.destination}</small></article>
    </div>

    <section class="panel">
      <div class="panel-head"><div><h2>${t("decisionSignals")}</h2><p>${t("decisionSignalsHint")}</p></div></div>
      <div class="trigger-cards">${renderTriggerCards(selectedCase)}</div>
    </section>

    <section class="panel">
      <div class="panel-head"><div><h2>${t("kycTiming")}</h2><p>${t("kycTimingHint")}</p></div></div>
      <div class="check-grid">${renderKycChecks(selectedCase)}</div>
    </section>

    <div class="decision-subgrid">
      <section class="panel">
        <div class="panel-head"><div><h2>${t("depositMethods")}</h2><p>${t("depositMethodsHint")}</p></div></div>
        <div class="method-list">${renderPaymentMethods(selectedCase)}</div>
      </section>
      <section class="panel">
        <div class="panel-head"><div><h2>${t("requestedWithdrawal")}</h2><p>${t("requestedWithdrawalHint")}</p></div></div>
        <div class="withdrawal-focus">
          <span class="tiny-label">${t("method")}</span><strong>${selectedCase.withdrawal.method}</strong>
          <span class="tiny-label">${t("destination")}</span><strong>${selectedCase.withdrawal.destination}</strong>
          <span class="tiny-label">${t("amount")}</span><strong>${money(selectedCase.withdrawal.amount, selectedCase.withdrawal.currency)}</strong>
          <span class="tiny-label">${t("withdrawals30d")}</span><strong>${selectedCase.withdrawals30d.count} · ${money(selectedCase.withdrawals30d.total, selectedCase.withdrawal.currency)}</strong>
        </div>
      </section>
    </div>

    <section class="panel">
      <div class="panel-head"><div><h2>${t("monthHistory")}</h2><p>${t("monthHistoryHint")}</p></div></div>
      <div class="history-table">
        <div class="history-row header"><span>${t("date")}</span><span>${t("type")}</span><span>${t("method")}</span><span>${t("amount")}</span><span>${t("status")}</span></div>
        ${renderMonthlyHistory(selectedCase)}
      </div>
    </section>
  `;
}

function renderClientProfile() {
  const root = document.querySelector("#clientProfile");
  if (!root) return;
  root.innerHTML = `
    <div class="client-header">
      <div><p class="eyebrow">${t("clientProfile")} · ${selectedCase.id}</p><h2>${selectedCase.name}</h2><span class="muted">${selectedCase.email} · ${selectedCase.phone} · ${selectedCase.country}</span></div>
      <div class="client-status"><span class="pill ${riskClass(selectedCase.score)}">${t("risk")} ${selectedCase.score}</span><span class="pill warning">${t("withdrawal")}</span><span class="pill ${selectedCase.kyc.level2 ? "calm" : "danger"}">KYC L2 ${selectedCase.kyc.level2 ? t("yes") : t("no")}</span></div>
    </div>
    <div class="client-grid">
      <section class="panel"><div class="panel-head"><div><h2>${t("riskBreakdown")}</h2><p>${t("riskBreakdownHint")}</p></div></div><div class="score-breakdown">${scoreLabels[currentLang].map((label, index) => `<div><span>${label}</span><progress value="${selectedCase.scoreBreakdown[index]}" max="100"></progress><strong>${selectedCase.scoreBreakdown[index]}</strong></div>`).join("")}</div></section>
      <section class="panel"><div class="panel-head"><div><h2>${t("linkedEntities")}</h2><p>${t("linkedEntitiesHint")}</p></div></div><div class="entity-map"><span class="entity main">${selectedCase.id}</span>${selectedCase.linkedEntities.map((entity, index) => `<span class="entity ${index < 2 ? "danger" : "warning"}">${entity}</span>`).join("")}</div></section>
      <section class="panel wide"><div class="panel-head"><div><h2>${t("decisionSignals")}</h2><p>${t("decisionSignalsHint")}</p></div><button class="primary-action" type="button" data-view-shortcut="withdrawals">${t("backToDecision")}</button></div><div class="trigger-cards">${renderTriggerCards(selectedCase)}</div></section>
    </div>
  `;
}

function renderApprovals() {
  const grid = document.querySelector("#approvalGrid");
  if (!grid) return;
  grid.innerHTML = selectedCase.approvals
    .map(
      (item) => `
        <article class="approval-person ${item.status}">
          <span class="tiny-label">${item.role}</span>
          <strong>${item.person}</strong>
          <span>${item.focus}</span>
          <span class="pill ${item.status === "approved" ? "calm" : item.status === "rejected" ? "danger" : "neutral"}">${item.status}</span>
        </article>
      `,
    )
    .join("");
  const approvedCount = selectedCase.approvals.filter((item) => item.status === "approved").length;
  const rejectedCount = selectedCase.approvals.filter((item) => item.status === "rejected").length;
  if (rejectedCount > 0) {
    document.querySelector("#approvalState").textContent = t("rejectedState");
    document.querySelector("#approvalNote").textContent = "";
  } else if (approvedCount === selectedCase.approvals.length) {
    document.querySelector("#approvalState").textContent = t("approvedByAll");
    document.querySelector("#approvalNote").textContent = "";
  } else {
    document.querySelector("#approvalState").textContent = t("pendingApprovals", { n: selectedCase.approvals.length - approvedCount });
    document.querySelector("#approvalNote").textContent = t("overrideNote");
  }
}

function renderAudit() {
  document.querySelector("#auditList").innerHTML = auditEvents
    .map((event) => {
      const [time, ...text] = event.split(" ");
      return `<li><time>${time}</time><strong>${text.join(" ")}</strong><span>Actor: ${roleNames[getRole()]}</span></li>`;
    })
    .join("");
}

function renderBlocks() {
  const operations = [
    ["Trading", "Open deal block", "Critical risk, bonus abuse, security change, linked account in review", "danger"],
    ["Deposits", "Deposit hold", "Foreign BIN, two cards from one bank, failed payments decreasing, deposits before KYC", "warning"],
    ["Withdrawals", "Withdrawal freeze", "Shared crypto wallet, new beneficiary, no trading, KYC too close to payout", "danger"],
  ];
  const sources = ["Admin API", "Trading API", "KYC status", "Metabase exports", "IP/device intelligence", "Entity graph: card, wallet, IP, device"];
  document.querySelector("#blocksContent").innerHTML = `
    <div class="block-layout">
      <section class="panel wide"><div class="panel-head"><div><h2>${t("blocksIntro")}</h2><p>${t("blocksIntroHint")}</p></div><span class="pill danger">Enforcement on</span></div><div class="guard-grid">${operations.map(([kind, title, text, tone]) => `<article class="guard-card ${tone}"><span class="tiny-label">${kind}</span><strong>${title}</strong><p>${text}</p></article>`).join("")}</div></section>
      <section class="panel"><div class="panel-head"><div><h2>${currentLang === "es" ? "Fuentes de señales" : currentLang === "en" ? "Signal sources" : "Источники сигналов"}</h2><p>${currentLang === "es" ? "Datos para decisión en tiempo real." : currentLang === "en" ? "Data used by the real-time decision service." : "Данные для real-time decision service."}</p></div></div><div class="source-list">${sources.map((source) => `<div><span>${source}</span><strong>allow / review / block</strong></div>`).join("")}</div></section>
    </div>
  `;
}

function renderRules() {
  const rules = [
    ["twoCardsSameBank", 12, "Review payment ownership"],
    ["failedPaymentsDescending", 14, "Hold deposit and withdrawal"],
    ["foreignCardCountry", 10, "Step-up payment review"],
    ["sharedCryptoWallet", 20, "Block auto-withdrawal"],
    ["depositBeforeKyc", 15, "Compliance review"],
    ["bonusAbuse", 11, "Block deal opening"],
    ["ipDeviceCluster", 13, "Merge linked cases"],
  ];
  document.querySelector("#rulesContent").innerHTML = `
    <div class="rules-layout">
      <section class="panel wide"><div class="panel-head"><div><h2>${t("rulesIntro")}</h2><p>${t("rulesIntroHint")}</p></div><span class="pill calm">Version 0.4</span></div><div class="rules-table">
        <div class="rules-row header"><span>${currentLang === "ru" ? "Критерий" : currentLang === "es" ? "Criterio" : "Rule"}</span><span>Weight</span><span>Example</span><span>Action</span></div>
        ${rules.map(([code, weight, action]) => `<div class="rules-row"><span>${triggerLabel(code)}</span><span>${weight}</span><span>${triggerDetail(code)}</span><span>${action}</span></div>`).join("")}
      </div></section>
      <section class="panel"><div class="panel-head"><div><h2>${currentLang === "ru" ? "Пороги" : currentLang === "es" ? "Umbrales" : "Thresholds"}</h2><p>${currentLang === "ru" ? "Границы меняются без релиза." : currentLang === "es" ? "Se cambian sin release." : "Change without a release."}</p></div></div><div class="thresholds"><div><span>0-39</span><strong>Low</strong><small>auto</small></div><div><span>40-69</span><strong>Medium</strong><small>monitor</small></div><div><span>70-84</span><strong>High</strong><small>manual review</small></div><div><span>85-100</span><strong>Critical</strong><small>block auto payout</small></div></div></section>
    </div>
  `;
}

function renderAccess() {
  const rows = [
    ["Super Admin", "Yes", "Yes", "Yes", "Yes"],
    ["Compliance Lead", "Yes", "Yes", "Yes", "No"],
    ["Risk Manager", "Masked", "Yes", "Yes", "No"],
    ["Finance Ops", "Masked", "No", "Yes", "No"],
    ["Support", "No PII", "No", "No", "No"],
    ["Auditor", "Read only", "Read only", "Read only", "No"],
  ];
  document.querySelector("#accessContent").innerHTML = `
    <div class="access-layout">
      <section class="panel wide"><div class="panel-head"><div><h2>${t("accessIntro")}</h2><p>${t("accessIntroHint")}</p></div></div><div class="access-table">
        <div class="access-row header"><span>Role</span><span>PII</span><span>Risk rules</span><span>Withdrawal decision</span><span>Override</span></div>
        ${rows.map((row) => `<div class="access-row">${row.map((cell, index) => (index === 0 ? `<span>${cell}</span>` : `<strong>${cell}</strong>`)).join("")}</div>`).join("")}
      </div></section>
      <section class="panel"><div class="panel-head"><div><h2>Intercom</h2><p>${currentLang === "ru" ? "Только безопасные теги и методичка, без PII и деталей правил." : currentLang === "es" ? "Solo tags seguros y playbook, sin PII ni reglas detalladas." : "Safe tags and playbook only, no PII or detailed rules."}</p></div><span class="pill calm">Webhook ready</span></div><pre class="payload">{
  "risk_label": "manual_review_required",
  "tags": ["possible_fraud", "withdrawal_review"],
  "support_playbook": "riskops_playbook_v1"
}</pre></section>
    </div>
  `;
}

function getRole() {
  return document.querySelector("#roleSelect").value;
}

function updateRolePermissions() {
  const role = getRole();
  document.querySelector("#approveWithdrawal").disabled = !["risk", "compliance", "finance"].includes(role);
  document.querySelector("#rejectWithdrawal").disabled = !["risk", "compliance", "finance", "superadmin"].includes(role);
  document.querySelector("#overrideWithdrawal").disabled = role !== "superadmin";
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active-view", view.id === viewId));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewId));
  document.querySelector("#pageTitle").textContent = t(pageTitleKeys[viewId]);
}

function selectCase(caseId, viewId) {
  const next = cases.find((item) => item.id === caseId);
  if (!next) return;
  selectedCase = next;
  renderAll();
  showView(viewId);
}

function approveCurrentRole() {
  const approval = selectedCase.approvals.find((item) => item.key === getRole());
  if (!approval || approval.status === "approved") return;
  approval.status = "approved";
  auditEvents.unshift(`${new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })} ${roleNames[getRole()]} approved ${selectedCase.withdrawal.requestId}`);
  renderApprovals();
  renderAudit();
}

function rejectWithdrawal() {
  const approval = selectedCase.approvals.find((item) => item.key === getRole());
  if (approval) approval.status = "rejected";
  auditEvents.unshift(`${new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })} ${roleNames[getRole()]} rejected ${selectedCase.withdrawal.requestId}`);
  renderApprovals();
  renderAudit();
}

function overrideWithdrawal() {
  selectedCase.approvals.forEach((item) => {
    item.status = "approved";
  });
  auditEvents.unshift(`${new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })} Super Admin override approved ${selectedCase.withdrawal.requestId}`);
  renderApprovals();
  renderAudit();
}

function renderAll() {
  localizeStatic();
  renderDashboardHero();
  renderMetrics();
  renderDashboardQueue();
  renderDashboardTriggers();
  renderCaseTable(document.querySelector("#searchInput").value);
  renderSelectedCase();
  renderWithdrawalCaseList();
  renderDecisionDossier();
  renderClientProfile();
  renderApprovals();
  renderAudit();
  renderBlocks();
  renderRules();
  renderAccess();
  updateRolePermissions();
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest(".nav-item");
  if (nav) showView(nav.dataset.view);

  const shortcut = event.target.closest("[data-view-shortcut]");
  if (shortcut) showView(shortcut.dataset.viewShortcut);

  const caseButton = event.target.closest("[data-case]");
  if (caseButton) selectCase(caseButton.dataset.case, caseButton.dataset.open || "withdrawals");
});

document.querySelector("#searchInput").addEventListener("input", (event) => {
  renderCaseTable(event.target.value);
  if (!document.querySelector("#queue").classList.contains("active-view")) showView("queue");
});

document.querySelector("#roleSelect").addEventListener("change", () => {
  updateRolePermissions();
  renderAudit();
});

document.querySelector("#languageSelect").addEventListener("change", (event) => {
  currentLang = event.target.value;
  renderAll();
});

document.querySelector("#approveWithdrawal").addEventListener("click", approveCurrentRole);
document.querySelector("#rejectWithdrawal").addEventListener("click", rejectWithdrawal);
document.querySelector("#overrideWithdrawal").addEventListener("click", overrideWithdrawal);

renderAll();
