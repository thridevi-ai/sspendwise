// ============================================================
// SpendWise App.js — localStorage-based, no backend needed
// ============================================================

// DOM References
const balanceEl = document.getElementById('balance');
const moneyPlus = document.getElementById('money-plus');
const moneyMinus = document.getElementById('money-minus');
const moneyAvg = document.getElementById('money-avg');
const list = document.getElementById('list');
const form = document.getElementById('form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search');
const languageSelect = document.getElementById('language-select');
const emptyState = document.getElementById('empty-state');
const chartEmpty = document.getElementById('chart-empty');
const filterCategory = document.getElementById('filter-category');
const filterPeriod = document.getElementById('filter-period');

let transactions = [];
let myChart = null;
let editId = null;
let nextId = 1;

// ─────────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────────
const translations = {
    en: {
        "total-balance": "Total Balance", "income": "Income", "expenses": "Total Expenses",
        "avg-expense": "Avg Expense", "add-new": "Add Transaction", "description": "Description",
        "amount": "Amount", "category": "Category", "date": "Date",
        "add-btn": "+ Add Transaction", "update-btn": "✓ Update Transaction",
        "analytics": "Spending Analytics", "history": "Transaction History",
        "search-placeholder": "Search...", "description-placeholder": "e.g. Salary, Rent, Coffee...",
        "amount-placeholder": "0.00", "cat-income": "Income", "cat-food": "Food",
        "cat-transport": "Transport", "cat-shopping": "Shopping", "cat-utilities": "Utilities",
        "cat-entertainment": "Entertainment", "cat-other": "Other",
        "fill-fields": "Please fill in all fields"
    },
    hi: {
        "total-balance": "कुल शेष", "income": "आय", "expenses": "कुल खर्च",
        "avg-expense": "औसत खर्च", "add-new": "लेन-देन जोड़ें", "description": "विवरण",
        "amount": "राशि", "category": "श्रेणी", "date": "तारीख",
        "add-btn": "+ जोड़ें", "update-btn": "✓ अपडेट करें",
        "analytics": "व्यय विश्लेषण", "history": "लेन-देन इतिहास",
        "search-placeholder": "खोजें...", "description-placeholder": "जैसे: वेतन, किराया...",
        "amount-placeholder": "0.00", "cat-income": "आय", "cat-food": "भोजन",
        "cat-transport": "परिवहन", "cat-shopping": "खरीदारी", "cat-utilities": "उपयोगिताएं",
        "cat-entertainment": "मनोरंजन", "cat-other": "अन्य",
        "fill-fields": "कृपया सभी फ़ील्ड भरें"
    },
    es: {
        "total-balance": "Saldo Total", "income": "Ingresos", "expenses": "Gastos Totales",
        "avg-expense": "Gasto Promedio", "add-new": "Agregar Transacción", "description": "Descripción",
        "amount": "Monto", "category": "Categoría", "date": "Fecha",
        "add-btn": "+ Agregar", "update-btn": "✓ Actualizar",
        "analytics": "Análisis de Gastos", "history": "Historial",
        "search-placeholder": "Buscar...", "description-placeholder": "ej. Salario, Renta...",
        "amount-placeholder": "0.00", "cat-income": "Ingresos", "cat-food": "Comida",
        "cat-transport": "Transporte", "cat-shopping": "Compras", "cat-utilities": "Servicios",
        "cat-entertainment": "Entretenimiento", "cat-other": "Otro",
        "fill-fields": "Por favor complete todos los campos"
    },
    fr: {
        "total-balance": "Solde Total", "income": "Revenu", "expenses": "Dépenses Totales",
        "avg-expense": "Dépense Moy.", "add-new": "Ajouter Transaction", "description": "Description",
        "amount": "Montant", "category": "Catégorie", "date": "Date",
        "add-btn": "+ Ajouter", "update-btn": "✓ Mettre à jour",
        "analytics": "Analyse", "history": "Historique",
        "search-placeholder": "Chercher...", "description-placeholder": "ex. Salaire, Loyer...",
        "amount-placeholder": "0.00", "cat-income": "Revenu", "cat-food": "Nourriture",
        "cat-transport": "Transport", "cat-shopping": "Shopping", "cat-utilities": "Services",
        "cat-entertainment": "Divertissement", "cat-other": "Autre",
        "fill-fields": "Veuillez remplir tous les champs"
    },
    de: {
        "total-balance": "Gesamtguthaben", "income": "Einkommen", "expenses": "Gesamtausgaben",
        "avg-expense": "Durchschn. Ausgaben", "add-new": "Transaktion hinzufügen", "description": "Beschreibung",
        "amount": "Betrag", "category": "Kategorie", "date": "Datum",
        "add-btn": "+ Hinzufügen", "update-btn": "✓ Aktualisieren",
        "analytics": "Ausgabenanalyse", "history": "Transaktionsverlauf",
        "search-placeholder": "Suchen...", "description-placeholder": "z.B. Gehalt, Miete...",
        "amount-placeholder": "0.00", "cat-income": "Einkommen", "cat-food": "Essen",
        "cat-transport": "Transport", "cat-shopping": "Shopping", "cat-utilities": "Versorgung",
        "cat-entertainment": "Unterhaltung", "cat-other": "Sonstiges",
        "fill-fields": "Bitte füllen Sie alle Felder aus"
    },
    zh: {
        "total-balance": "总余额", "income": "收入", "expenses": "总支出",
        "avg-expense": "平均支出", "add-new": "添加交易", "description": "描述",
        "amount": "金额", "category": "类别", "date": "日期",
        "add-btn": "+ 添加交易", "update-btn": "✓ 更新交易",
        "analytics": "支出分析", "history": "交易记录",
        "search-placeholder": "搜索...", "description-placeholder": "例如：工资、租金、咖啡...",
        "amount-placeholder": "0.00", "cat-income": "收入", "cat-food": "食品",
        "cat-transport": "交通", "cat-shopping": "购物", "cat-utilities": "水电费",
        "cat-entertainment": "娱乐", "cat-other": "其他",
        "fill-fields": "请填写所有字段"
    },
    ja: {
        "total-balance": "合計残高", "income": "収入", "expenses": "総支出",
        "avg-expense": "平均支出", "add-new": "取引を追加", "description": "説明",
        "amount": "金額", "category": "カテゴリー", "date": "日付",
        "add-btn": "+ 取引を追加", "update-btn": "✓ 取引を更新",
        "analytics": "支出分析", "history": "取引履歴",
        "search-placeholder": "検索...", "description-placeholder": "例：給与、家賃、コーヒー...",
        "amount-placeholder": "0.00", "cat-income": "収入", "cat-food": "食費",
        "cat-transport": "交通費", "cat-shopping": "買い物", "cat-utilities": "光熱費",
        "cat-entertainment": "エンターテイメント", "cat-other": "その他",
        "fill-fields": "すべてのフィールドに入力してください"
    },
    pt: {
        "total-balance": "Saldo Total", "income": "Receita", "expenses": "Despesas Totais",
        "avg-expense": "Despesa Média", "add-new": "Adicionar Transação", "description": "Descrição",
        "amount": "Valor", "category": "Categoria", "date": "Data",
        "add-btn": "+ Adicionar Transação", "update-btn": "✓ Atualizar Transação",
        "analytics": "Análise de Gastos", "history": "Histórico de Transações",
        "search-placeholder": "Pesquisar...", "description-placeholder": "ex. Salário, Aluguel, Café...",
        "amount-placeholder": "0.00", "cat-income": "Receita", "cat-food": "Alimentação",
        "cat-transport": "Transporte", "cat-shopping": "Compras", "cat-utilities": "Serviços Públicos",
        "cat-entertainment": "Entretenimento", "cat-other": "Outro",
        "fill-fields": "Por favor, preencha todos os campos"
    },
    ru: {
        "total-balance": "Общий баланс", "income": "Доход", "expenses": "Общие расходы",
        "avg-expense": "Средний расход", "add-new": "Добавить транзакцию", "description": "Описание",
        "amount": "Сумма", "category": "Категория", "date": "Дата",
        "add-btn": "+ Добавить транзакцию", "update-btn": "✓ Обновить транзакцию",
        "analytics": "Анализ расходов", "history": "История транзакций",
        "search-placeholder": "Поиск...", "description-placeholder": "напр. Зарплата, Аренда, Кофе...",
        "amount-placeholder": "0.00", "cat-income": "Доход", "cat-food": "Еда",
        "cat-transport": "Транспорт", "cat-shopping": "Покупки", "cat-utilities": "Коммунальные услуги",
        "cat-entertainment": "Развлечения", "cat-other": "Другое",
        "fill-fields": "Пожалуйста, заполните все поля"
    },
    ar: {
        "total-balance": "إجمالي الرصيد", "income": "الدخل", "expenses": "إجمالي النفقات",
        "avg-expense": "متوسط المصروفات", "add-new": "إضافة معاملة", "description": "الوصف",
        "amount": "المبلغ", "category": "الفئة", "date": "التاريخ",
        "add-btn": "+ إضافة معاملة", "update-btn": "✓ تحديث المعاملة",
        "analytics": "تحليل النفقات", "history": "سجل المعاملات",
        "search-placeholder": "بحث...", "description-placeholder": "مثال: الراتب، الإيجار، القهوة...",
        "amount-placeholder": "0.00", "cat-income": "الدخل", "cat-food": "طعام",
        "cat-transport": "نقل", "cat-shopping": "تسوق", "cat-utilities": "مرافق",
        "cat-entertainment": "ترفيه", "cat-other": "أخرى",
        "fill-fields": "يرجى ملء جميع الحقول"
    },
    ko: {
        "total-balance": "총 잔액", "income": "수입", "expenses": "총 지출",
        "avg-expense": "평균 지출", "add-new": "거래 추가", "description": "설명",
        "amount": "금액", "category": "카테고리", "date": "날짜",
        "add-btn": "+ 거래 추가", "update-btn": "✓ 거래 업데이트",
        "analytics": "지출 분석", "history": "거래 내역",
        "search-placeholder": "검색...", "description-placeholder": "예: 급여, 임대료, 커피...",
        "amount-placeholder": "0.00", "cat-income": "수입", "cat-food": "음식",
        "cat-transport": "교통", "cat-shopping": "쇼핑", "cat-utilities": "공과금",
        "cat-entertainment": "엔터테인먼트", "cat-other": "기타",
        "fill-fields": "모든 필드를 작성해주세요"
    },
    te: {
        "total-balance": "మొత్తం బ్యాలెన్స్", "income": "ఆదాయం", "expenses": "మొత్తం ఖర్చులు",
        "avg-expense": "సగటు ఖర్చు", "add-new": "లావాదేవీని జోడించండి", "description": "వివరణ",
        "amount": "మొత్తం", "category": "వర్గం", "date": "తేదీ",
        "add-btn": "+ లావాదేవీని జోడించండి", "update-btn": "✓ నవీకరించండి",
        "analytics": "ఖర్చు విశ్లేషణ", "history": "లావాదేవీల చరిత్ర",
        "search-placeholder": "శోధించండి...", "description-placeholder": "ఉదా. జీతం, అద్దె, కాఫీ...",
        "amount-placeholder": "0.00", "cat-income": "ఆదాయం", "cat-food": "ఆహారం",
        "cat-transport": "రవాణా", "cat-shopping": "షాపింగ్", "cat-utilities": "యుటిలిటీస్",
        "cat-entertainment": "వినోదం", "cat-other": "ఇతర",
        "fill-fields": "దయచేసి అన్ని ఫీల్డ్‌లను పూరించండి"
    },
    ta: {
        "total-balance": "மொத்த இருப்பு", "income": "வருமானம்", "expenses": "மொத்த செலவுகள்",
        "avg-expense": "சராசரி செலவு", "add-new": "பரிவர்த்தனையைச் சேர்", "description": "விளக்கம்",
        "amount": "தொகை", "category": "வகை", "date": "தேதி",
        "add-btn": "+ சேர்", "update-btn": "✓ புதுப்பி",
        "analytics": "செலவு பகுப்பாய்வு", "history": "பரிவர்த்தனை வரலாறு",
        "search-placeholder": "தேடு...", "description-placeholder": "எ.கா. சம்பளம், வாடகை...",
        "amount-placeholder": "0.00", "cat-income": "வருமானம்", "cat-food": "உணவு",
        "cat-transport": "போக்குவரத்து", "cat-shopping": "ஷாப்பிங்", "cat-utilities": "பயன்பாடுகள்",
        "cat-entertainment": "பொழுதுபோக்கு", "cat-other": "மற்றவை",
        "fill-fields": "அனைத்து புலங்களையும் நிரப்பவும்"
    }
};

// ─────────────────────────────────────────────
// LOCALSTORAGE HELPERS
// ─────────────────────────────────────────────
function loadTransactions() {
    const stored = localStorage.getItem('sw_transactions');
    if (stored) {
        transactions = JSON.parse(stored);
        nextId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
    }
}

function saveTransactions() {
    localStorage.setItem('sw_transactions', JSON.stringify(transactions));
}

// ─────────────────────────────────────────────
// LANGUAGE
// ─────────────────────────────────────────────
function setLanguage(lang) {
    localStorage.setItem('sw_language', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    if (editId) {
        submitBtn.innerText = translations[lang]['update-btn'];
    } else {
        submitBtn.innerText = translations[lang]['add-btn'];
    }
}

const currentLang = localStorage.getItem('sw_language') || 'en';
if (languageSelect) {
    languageSelect.value = currentLang;
    setLanguage(currentLang);
    languageSelect.addEventListener('change', e => setLanguage(e.target.value));
}

// ─────────────────────────────────────────────
// DATE HELPERS
// ─────────────────────────────────────────────
function getLocalDateString() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

if (dateInput) dateInput.value = getLocalDateString();

// ─────────────────────────────────────────────
// ADD / EDIT TRANSACTION
// ─────────────────────────────────────────────
function handleSubmit(e) {
    e.preventDefault();

    const text = textInput.value.trim();
    const rawAmount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!text || isNaN(rawAmount) || !category || !date) {
        const lang = localStorage.getItem('sw_language') || 'en';
        showToast(translations[lang]['fill-fields'], 'error');
        return;
    }

    // Determine sign: Income = positive, everything else = negative
    let finalAmount = Math.abs(rawAmount);
    if (category !== 'Income') finalAmount = -finalAmount;

    if (editId !== null) {
        // Update existing
        const idx = transactions.findIndex(t => t.id === editId);
        if (idx !== -1) {
            transactions[idx] = { id: editId, text, amount: finalAmount, category, date };
        }
        editId = null;
        const lang = localStorage.getItem('sw_language') || 'en';
        submitBtn.innerText = translations[lang]['add-btn'];
        submitBtn.style.background = '';
        cancelBtn.style.display = 'none';
        showToast('✅ Transaction updated!', 'success');
    } else {
        // Add new
        const newTx = { id: nextId++, text, amount: finalAmount, category, date };
        transactions.unshift(newTx); // newest first
        showToast('✅ Transaction added!', 'success');
    }

    saveTransactions();
    init();

    // Reset form
    textInput.value = '';
    amountInput.value = '';
    categoryInput.value = 'Income';
    dateInput.value = getLocalDateString();
}

function editTransaction(id) {
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;

    textInput.value = tx.text;
    amountInput.value = Math.abs(tx.amount);
    categoryInput.value = tx.category;
    dateInput.value = tx.date;

    editId = id;
    const lang = localStorage.getItem('sw_language') || 'en';
    submitBtn.innerText = translations[lang]['update-btn'];
    submitBtn.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
    cancelBtn.style.display = 'block';

    document.querySelector('.add-panel').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
    editId = null;
    textInput.value = '';
    amountInput.value = '';
    categoryInput.value = 'Income';
    dateInput.value = getLocalDateString();
    const lang = localStorage.getItem('sw_language') || 'en';
    submitBtn.innerText = translations[lang]['add-btn'];
    submitBtn.style.background = '';
    cancelBtn.style.display = 'none';
}

function removeTransaction(id) {
    if (!confirm('Delete this transaction?')) return;
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions();
    init();
    showToast('🗑️ Transaction deleted.', 'info');
}

// ─────────────────────────────────────────────
// RENDER LIST
// ─────────────────────────────────────────────
function addTransactionDOM(tx) {
    const lang = localStorage.getItem('sw_language') || 'en';
    const catKey = `cat-${tx.category.toLowerCase()}`;
    const catLabel = (translations[lang] && translations[lang][catKey]) || tx.category;
    const sign = tx.amount >= 0 ? '+' : '-';
    const absAmt = Math.abs(tx.amount).toFixed(2);
    const isPlus = tx.amount >= 0;

    const catColors = {
        Income: '#10b981', Food: '#f59e0b', Transport: '#3b82f6',
        Shopping: '#ec4899', Utilities: '#8b5cf6', Entertainment: '#06b6d4', Other: '#94a3b8'
    };
    const catIcons = {
        Income: '💵', Food: '🍔', Transport: '🚗', Shopping: '🛍️',
        Utilities: '💡', Entertainment: '🎬', Other: '📌'
    };

    const item = document.createElement('li');
    item.classList.add('tx-item', isPlus ? 'tx-plus' : 'tx-minus');
    item.innerHTML = `
        <div class="tx-left">
            <div class="tx-icon" style="background: ${catColors[tx.category] || '#94a3b8'}22; color: ${catColors[tx.category] || '#94a3b8'}">
                ${catIcons[tx.category] || '📌'}
            </div>
            <div class="tx-info">
                <span class="tx-name">${escapeHtml(tx.text)}</span>
                <span class="tx-meta">${tx.date} · <span class="tx-cat" style="color:${catColors[tx.category] || '#94a3b8'}">${catLabel}</span></span>
            </div>
        </div>
        <div class="tx-right">
            <span class="tx-amount ${isPlus ? 'positive' : 'negative'}">${sign}$${absAmt}</span>
            <div class="tx-actions">
                <button class="action-btn edit" onclick="editTransaction(${tx.id})" title="Edit">✎</button>
                <button class="action-btn delete" onclick="removeTransaction(${tx.id})" title="Delete">×</button>
            </div>
        </div>
    `;
    list.appendChild(item);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

// ─────────────────────────────────────────────
// UPDATE SUMMARY VALUES
// ─────────────────────────────────────────────
function updateValues() {
    const amounts = transactions.map(t => t.amount);
    const total = amounts.reduce((a, b) => a + b, 0);
    const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
    const expArr = amounts.filter(a => a < 0);
    const expense = expArr.reduce((a, b) => a + b, 0);
    const avg = expArr.length > 0 ? (Math.abs(expense) / expArr.length) : 0;

    balanceEl.innerText = `$${total.toFixed(2)}`;
    balanceEl.style.color = total >= 0 ? '#10b981' : '#ef4444';
    moneyPlus.innerText = `+$${income.toFixed(2)}`;
    moneyMinus.innerText = `-$${Math.abs(expense).toFixed(2)}`;
    moneyAvg.innerText = `-$${avg.toFixed(2)}`;
}

// ─────────────────────────────────────────────
// CHART
// ─────────────────────────────────────────────
function updateChart() {
    const canvas = document.getElementById('expenseChart');
    if (!canvas || !window.Chart) return;
    const ctx = canvas.getContext('2d');

    const expenseData = transactions.filter(t => t.amount < 0);
    const categories = [...new Set(expenseData.map(t => t.category))];

    if (myChart) { myChart.destroy(); myChart = null; }

    if (categories.length === 0) {
        canvas.style.display = 'none';
        if (chartEmpty) chartEmpty.style.display = 'block';
        return;
    }

    canvas.style.display = 'block';
    if (chartEmpty) chartEmpty.style.display = 'none';

    const lang = localStorage.getItem('sw_language') || 'en';
    const labels = categories.map(cat => {
        const key = `cat-${cat.toLowerCase()}`;
        return (translations[lang] && translations[lang][key]) || cat;
    });
    const totals = categories.map(cat =>
        Math.abs(expenseData.filter(t => t.category === cat).reduce((a, t) => a + t.amount, 0))
    );
    const colors = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#94a3b8'];

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{
                data: totals,
                backgroundColor: colors.slice(0, categories.length),
                borderWidth: 0,
                hoverOffset: 12
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#94a3b8', usePointStyle: true, padding: 16, font: { family: 'Inter', size: 12 } }
                }
            },
            cutout: '68%',
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// ─────────────────────────────────────────────
// FILTER & SEARCH
// ─────────────────────────────────────────────
function getFilteredTransactions() {
    const term = searchInput ? searchInput.value.toLowerCase() : '';
    const catFilter = filterCategory ? filterCategory.value : 'all';
    const period = filterPeriod ? filterPeriod.value : 'all';
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();

    return transactions.filter(t => {
        // Text search
        if (term && !t.text.toLowerCase().includes(term) && !t.category.toLowerCase().includes(term)) return false;
        // Category filter
        if (catFilter !== 'all' && t.category !== catFilter) return false;
        // Period filter
        if (period !== 'all') {
            const d = new Date(t.date);
            if (period === 'this-month') {
                if (d.getMonth() !== thisMonth || d.getFullYear() !== thisYear) return false;
            } else if (period === 'last-month') {
                const lm = thisMonth === 0 ? 11 : thisMonth - 1;
                const ly = thisMonth === 0 ? thisYear - 1 : thisYear;
                if (d.getMonth() !== lm || d.getFullYear() !== ly) return false;
            } else if (period === 'this-year') {
                if (d.getFullYear() !== thisYear) return false;
            }
        }
        return true;
    });
}

function renderList(txList) {
    list.innerHTML = '';
    if (txList.length === 0) {
        if (emptyState) emptyState.style.display = 'flex';
    } else {
        if (emptyState) emptyState.style.display = 'none';
        txList.forEach(addTransactionDOM);
    }
}

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
function init() {
    renderList(getFilteredTransactions());
    updateValues();
    updateChart();
}

// ─────────────────────────────────────────────
// SET INITIAL BALANCE
// ─────────────────────────────────────────────
function setInitialBalance() {
    const amount = prompt('Enter your initial balance (e.g. 1000):');
    if (amount === null || amount.trim() === '' || isNaN(amount)) return;
    const tx = {
        id: nextId++,
        text: 'Initial Balance',
        amount: parseFloat(amount),
        category: 'Income',
        date: getLocalDateString()
    };
    transactions.unshift(tx);
    saveTransactions();
    init();
    showToast('✅ Initial balance set!', 'success');
}

// ─────────────────────────────────────────────
// TOAST NOTIFICATION
// ─────────────────────────────────────────────
function showToast(msg, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `toast toast-${type} show`;
    setTimeout(() => toast.className = 'toast', 3000);
}

// ─────────────────────────────────────────────
// DOWNLOAD FEATURE
// ─────────────────────────────────────────────
function openModal() {
    const modal = document.getElementById('download-modal');
    modal.style.display = 'flex';
    populateYears();
    updateDownloadOptions();
    // Set current month default
    const now = new Date();
    const dlMonth = document.getElementById('dl-month');
    if (dlMonth) dlMonth.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function closeModal() {
    document.getElementById('download-modal').style.display = 'none';
}

function populateYears() {
    const yearSelect = document.getElementById('dl-year');
    if (!yearSelect) return;
    const years = [...new Set(transactions.map(t => new Date(t.date).getFullYear()))];
    if (!years.includes(new Date().getFullYear())) years.push(new Date().getFullYear());
    years.sort((a, b) => b - a);
    yearSelect.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
}

function updateDownloadOptions() {
    const type = document.getElementById('dl-filter-type').value;
    document.getElementById('dl-month-group').style.display = type === 'month' ? 'block' : 'none';
    document.getElementById('dl-year-group').style.display = type === 'year' ? 'block' : 'none';
    updateDownloadPreview();
}

function getDownloadTransactions() {
    const type = document.getElementById('dl-filter-type').value;
    if (type === 'all') return transactions;

    if (type === 'month') {
        const m = document.getElementById('dl-month').value; // "YYYY-MM"
        if (!m) return transactions;
        return transactions.filter(t => t.date.startsWith(m));
    }

    if (type === 'year') {
        const y = parseInt(document.getElementById('dl-year').value);
        return transactions.filter(t => new Date(t.date).getFullYear() === y);
    }
    return transactions;
}

function updateDownloadPreview() {
    const count = getDownloadTransactions().length;
    const el = document.getElementById('dl-count');
    if (el) el.textContent = `${count} transaction${count !== 1 ? 's' : ''}`;
}

document.getElementById('dl-filter-type')?.addEventListener('change', updateDownloadOptions);
document.getElementById('dl-month')?.addEventListener('change', updateDownloadPreview);
document.getElementById('dl-year')?.addEventListener('change', updateDownloadPreview);

function executeDownload() {
    const txList = getDownloadTransactions();
    if (txList.length === 0) {
        showToast('⚠️ No transactions for selected period.', 'error');
        return;
    }

    const format = document.getElementById('dl-format').value;
    const type = document.getElementById('dl-filter-type').value;
    const now = new Date();

    let filename = 'spendwise_transactions';
    if (type === 'month') {
        const m = document.getElementById('dl-month').value;
        filename += `_${m}`;
    } else if (type === 'year') {
        filename += `_${document.getElementById('dl-year').value}`;
    } else {
        filename += `_all`;
    }

    if (format === 'csv') {
        downloadCSV(txList, filename + '.csv');
    } else {
        downloadJSON(txList, filename + '.json');
    }

    closeModal();
    showToast('📥 Download started!', 'success');
}

function downloadCSV(txList, filename) {
    const headers = ['ID', 'Description', 'Amount', 'Category', 'Date', 'Type'];
    const rows = txList.map(t => [
        t.id,
        `"${t.text.replace(/"/g, '""')}"`,
        t.amount.toFixed(2),
        t.category,
        t.date,
        t.amount >= 0 ? 'Income' : 'Expense'
    ]);

    // Add summary rows
    const total = txList.reduce((a, t) => a + t.amount, 0);
    const income = txList.filter(t => t.amount > 0).reduce((a, t) => a + t.amount, 0);
    const expense = txList.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0);

    const csvContent = [
        headers.join(','),
        ...rows.map(r => r.join(',')),
        '',
        'SUMMARY',
        `Total Income,$${income.toFixed(2)}`,
        `Total Expenses,$${Math.abs(expense).toFixed(2)}`,
        `Net Balance,$${total.toFixed(2)}`
    ].join('\n');

    triggerDownload('data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csvContent), filename);
}

function downloadJSON(txList, filename) {
    const total = txList.reduce((a, t) => a + t.amount, 0);
    const income = txList.filter(t => t.amount > 0).reduce((a, t) => a + t.amount, 0);
    const expense = txList.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0);

    const data = {
        generated: new Date().toISOString(),
        summary: {
            totalIncome: income.toFixed(2),
            totalExpenses: Math.abs(expense).toFixed(2),
            netBalance: total.toFixed(2),
            transactionCount: txList.length
        },
        transactions: txList
    };

    const jsonStr = JSON.stringify(data, null, 2);
    triggerDownload('data:application/json;charset=utf-8,' + encodeURIComponent(jsonStr), filename);
}

function triggerDownload(dataUri, filename) {
    const link = document.createElement('a');
    link.setAttribute('href', dataUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Close modal on backdrop click
document.getElementById('download-modal')?.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// ─────────────────────────────────────────────
// EVENT LISTENERS
// ─────────────────────────────────────────────
form.addEventListener('submit', handleSubmit);

document.getElementById('set-balance-btn')?.addEventListener('click', setInitialBalance);

searchInput?.addEventListener('input', () => renderList(getFilteredTransactions()));
filterCategory?.addEventListener('change', () => renderList(getFilteredTransactions()));
filterPeriod?.addEventListener('change', () => renderList(getFilteredTransactions()));

document.getElementById('logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem('sw_loggedIn');
    localStorage.removeItem('sw_currentUser');
    window.location.href = 'login.html';
});

// ─────────────────────────────────────────────
// BOOTSTRAP
// ─────────────────────────────────────────────
loadTransactions();
init();
