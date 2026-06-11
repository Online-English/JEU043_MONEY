// =========================================================================
// --- BASE DE DONNÉES FINANCIÈRE (140 Mots de l'Argent sur 7 Niveaux) ---
// =========================================================================
const moneyData = [
    // NIVEAU 1 : L'Argent de Poche & Le Cash (20 mots)
    { en: "Cash", fr: "Espèces / Liquide", emoji: "💵", level: 1 },
    { en: "Coin", fr: "Pièce de monnaie", emoji: "🪙", level: 1 },
    { en: "Bill", fr: "Billet de banque", emoji: "💵", level: 1 },
    { en: "Penny", fr: "Centime / Sou", emoji: "🪙", level: 1 },
    { en: "Pocket money", fr: "Argent de poche", emoji: "🪙", level: 1 },
    { en: "Dollar", fr: "Dollar", emoji: "💵", level: 1 },
    { en: "Euro", fr: "Euro", emoji: "💶", level: 1 },
    { en: "Wallet", fr: "Portefeuille", emoji: "💼", level: 1 },
    { en: "Piggy bank", fr: "Tirelire", emoji: "🐷", level: 1 },
    { en: "Change", fr: "Monnaie (Rendue)", emoji: "🪙", level: 1 },
    { en: "Spend", fr: "Dépenser", emoji: "💸", level: 1 },
    { en: "Save", fr: "Économiser / Épargner", emoji: "📈", level: 1 },
    { en: "Buy", fr: "Acheter", emoji: "🛒", level: 1 },
    { en: "Pay", fr: "Payer", emoji: "💳", level: 1 },
    { en: "Cost", fr: "Coûter / Coût", emoji: "📊", level: 1 },
    { en: "Price", fr: "Prix", emoji: "🏷️", level: 1 },
    { en: "Expensive", fr: "Cher / Onéreux", emoji: "💎", level: 1 },
    { en: "Cheap", fr: "Pas cher / Bon marché", emoji: "🏷️", level: 1 },
    { en: "Free", fr: "Gratuit", emoji: "🎁", level: 1 },
    { en: "Rich", fr: "Riche", emoji: "👑", level: 1 },

    // NIVEAU 2 : Les Opérations Bancaires Courantes (20 mots)
    { en: "Bank", fr: "Banque", emoji: "🏦", level: 2 },
    { en: "Account", fr: "Compte bancaire", emoji: "💳", level: 2 },
    { en: "Card", fr: "Carte bancaire", emoji: "💳", level: 2 },
    { en: "ATM", fr: "Guichet automatique", emoji: "🏧", level: 2 },
    { en: "Deposit", fr: "Dépôt (Argent)", emoji: "📥", level: 2 },
    { en: "Safe", fr: "Coffre-fort", emoji: "🔒", level: 2 },
    { en: "Interest", fr: "Intérêt (Bancaire)", emoji: "📊", level: 2 },
    { en: "Loan", fr: "Prêt / Emprunt", emoji: "🤝", level: 2 },
    { en: "Balance", fr: "Solde de compte", emoji: "📊", level: 2 },
    { en: "PIN", fr: "Code secret / Code PIN", emoji: "🔢", level: 2 },
    { en: "Transfer", fr: "Virement / Transfert", emoji: "🔄", level: 2 },
    { en: "Statement", fr: "Relevé de compte", emoji: "📄", level: 2 },
    { en: "Check", fr: "Chèque", emoji: "📄", level: 2 },
    { en: "Clerk", fr: "Guichetier / Employé", emoji: "🧑‍💼", level: 2 },
    { en: "Vault", fr: "Chambre forte", emoji: "🔒", level: 2 },
    { en: "Fee", fr: "Frais / Commission", emoji: "💸", level: 2 },
    { en: "Savings", fr: "Épargne (Argent placé)", emoji: "🐷", level: 2 },
    { en: "Credit", fr: "Crédit", emoji: "📈", level: 2 },
    { en: "Debit", fr: "Débit", emoji: "📉", level: 2 },
    { en: "Withdraw", fr: "Retirer de l'argent", emoji: "📤", level: 2 },

    // NIVEAU 3 : Shopping, Dépenses & Taxes (20 mots)
    { en: "Receipt", fr: "Ticket de caisse", emoji: "📄", level: 3 },
    { en: "Bill", fr: "Facture", emoji: "📄", level: 3 },
    { en: "Tax", fr: "Taxe / Impôt", emoji: "📜", level: 3 },
    { en: "Cashier", fr: "Caissier / Caissière", emoji: "🧑‍💼", level: 3 },
    { en: "Customer", fr: "Client", emoji: "🧍", level: 3 },
    { en: "Cart", fr: "Chariot / Caddie", emoji: "🛒", level: 3 },
    { en: "Basket", fr: "Panier", emoji: "🧺", level: 3 },
    { en: "Shop", fr: "Magasin / Boutique", emoji: "🏪", level: 3 },
    { en: "Purchase", fr: "Achat", emoji: "🛍️", level: 3 },
    { en: "Refund", fr: "Remboursement", emoji: "💸", level: 3 },
    { en: "Discount", fr: "Réduction / Rabais", emoji: "📊", level: 3 },
    { en: "Sale", fr: "Soldes", emoji: "🏷️", level: 3 },
    { en: "Coupon", fr: "Bon de réduction / Coupon", emoji: "🎫", level: 3 },
    { en: "Price tag", fr: "Étiquette de prix", emoji: "🏷️", level: 3 },
    { en: "Total", fr: "Montant total", emoji: "📊", level: 3 },
    { en: "Expense", fr: "Dépense", emoji: "💸", level: 3 },
    { en: "Income", fr: "Revenu", emoji: "💵", level: 3 },
    { en: "Budget", fr: "Budget", emoji: "📅", level: 3 },
    { en: "Allowance", fr: "Allocation / Allocation fixe", emoji: "🪙", level: 3 },
    { en: "Debt", fr: "Dette", emoji: "🚨", level: 3 },

    // NIVEAU 4 : Travail, Revenus & Salaires (20 mots)
    { en: "Earn", fr: "Gagner (De l'argent)", emoji: "📈", level: 4 },
    { en: "Salary", fr: "Salaire mensuel", emoji: "💵", level: 4 },
    { en: "Wage", fr: "Salaire horaire / Journalier", emoji: "💵", level: 4 },
    { en: "Job", fr: "Travail / Emploi", emoji: "💼", level: 4 },
    { en: "Work", fr: "Travailler", emoji: "🏢", level: 4 },
    { en: "Boss", fr: "Patron / Directeur", emoji: "👑", level: 4 },
    { en: "Paycheck", fr: "Chèque de paie", emoji: "📄", level: 4 },
    { en: "Tip", fr: "Pourboire", emoji: "🪙", level: 4 },
    { en: "Profit", fr: "Bénéfice / Profit", emoji: "📈", level: 4 },
    { en: "Revenue", fr: "Chiffre d'affaires", emoji: "📊", level: 4 },
    { en: "Tax return", fr: "Déclaration d'impôts", emoji: "📜", level: 4 },
    { en: "Commission", fr: "Commission", emoji: "💸", level: 4 },
    { en: "Bonus", fr: "Prime / Bonus", emoji: "✨", level: 4 },
    { en: "Part-time", fr: "Temps partiel", emoji: "⏳", level: 4 },
    { en: "Employment", fr: "Emploi / Recrutement", emoji: "📋", level: 4 },
    { en: "Profession", fr: "Profession / Métier", emoji: "💼", level: 4 },
    { en: "Career", fr: "Carrière", emoji: "🚀", level: 4 },
    { en: "Cash flow", fr: "Flux de trésorerie", emoji: "🌊", level: 4 },
    { en: "Wealth", fr: "Opulence / Richesse", emoji: "💎", level: 4 },
    { en: "Fortune", fr: "Fortune", emoji: "👑", level: 4 },

    // NIVEAU 5 : Gestion du Budget, Dettes & Crédit (20 mots)
    { en: "Borrow", fr: "Emprunter", emoji: "📥", level: 5 },
    { en: "Lend", fr: "Prêter", emoji: "📤", level: 5 },
    { en: "Owe", fr: "Devoir (De l'argent)", emoji: "🚨", level: 5 },
    { en: "Bankrupt", fr: "En faillite", emoji: "💥", level: 5 },
    { en: "Financial", fr: "Financier", emoji: "📊", level: 5 },
    { en: "Insurance", fr: "Assurance", emoji: "📄", level: 5 },
    { en: "Fine", fr: "Amende", emoji: "🧾", level: 5 },
    { en: "Penalty", fr: "Pénalité / Majoration", emoji: "🚨", level: 5 },
    { en: "Investment", fr: "Investissement", emoji: "🚀", level: 5 },
    { en: "Capital", fr: "Capital", emoji: "🏦", level: 5 },
    { en: "Fund", fr: "Fonds (Argent)", emoji: "💼", level: 5 },
    { en: "Stock", fr: "Action (Bourse)", emoji: "📈", level: 5 },
    { en: "Share", fr: "Part / Action", emoji: "📊", level: 5 },
    { en: "Broker", fr: "Courtier / Broker", emoji: "🧑‍💼", level: 5 },
    { en: "Market", fr: "Marché financier", emoji: "🏛️", level: 5 },
    { en: "Asset", fr: "Actif / Bien possédant de la valeur", emoji: "💎", level: 5 },
    { en: "Liability", fr: "Passif / Dette", emoji: "🔲", level: 5 },
    { en: "Mortgage", fr: "Prêt immobilier / Hypothèque", emoji: "🏠", level: 5 },
    { en: "Contract", fr: "Contrat", emoji: "📜", level: 5 },
    { en: "Audit", fr: "Audit des comptes", emoji: "📋", level: 5 },

    // NIVEAU 6 : Monnaie Numérique, E-Commerce & Flux Virtuels (20 mots)
    { en: "Contactless", fr: "Sans contact (Paiement)", emoji: "📶", level: 6 },
    { en: "Online banking", fr: "Banque en ligne", emoji: "💻", level: 6 },
    { en: "Subscription", fr: "Abonnement", emoji: "💳", level: 6 },
    { en: "Transaction", fr: "Transaction", emoji: "🔄", level: 6 },
    { en: "App", fr: "Application bancaire", emoji: "📱", level: 6 },
    { en: "Cryptocurrency", fr: "Cryptomonnaie", emoji: "🪙", level: 6 },
    { en: "Token", fr: "Jeton / Token", emoji: "🎟️", level: 6 },
    { en: "Digital wallet", fr: "Portefeuille numérique", emoji: "💾", level: 6 },
    { en: "E-commerce", fr: "Commerce électronique", emoji: "🖥️", level: 6 },
    { en: "Checkout", fr: "Règlement / Passage en caisse", emoji: "💳", level: 6 },
    { en: "Scanner", fr: "Scanner / Lecteur de carte", emoji: "🔍", level: 6 },
    { en: "Password", fr: "Mot de passe", emoji: "🔑", level: 6 },
    { en: "Secure", fr: "Sécurisé", emoji: "🔒", level: 6 },
    { en: "Scam", fr: "Arnaque / Escroquerie", emoji: "🕵️", level: 6 },
    { en: "Fraud", fr: "Fraude", emoji: "❌", level: 6 },
    { en: "Refund policy", fr: "Conditions de remboursement", emoji: "📜", level: 6 },
    { en: "Link", fr: "Lien de paiement", emoji: "🔗", level: 6 },
    { en: "Cart online", fr: "Panier virtuel", emoji: "🛒", level: 6 },
    { en: "Virtual", fr: "Virtuel", emoji: "🔮", level: 6 },
    { en: "Code", fr: "Code d'activation", emoji: "🔢", level: 6 },

    // NIVEAU 7 : Macroéconomie, Investissements & Richesse (20 mots)
    { en: "Inflation", fr: "Inflation", emoji: "🎈", level: 7 },
    { en: "Economy", fr: "Économie", emoji: "🌍", level: 7 },
    { en: "Deflation", fr: "Déflation", emoji: "📉", level: 7 },
    { en: "Wealthy", fr: "Fortuné / Très riche", emoji: "👑", level: 7 },
    { en: "Millionaire", fr: "Millionnaire", emoji: "💎", level: 7 },
    { en: "Billionaire", fr: "Milliardaire", emoji: "👑", level: 7 },
    { en: "Inheritance", fr: "Héritage", emoji: "🎁", level: 7 },
    { en: "Charity", font: "Association caritative", emoji: "🤝", level: 7 },
    { en: "Donation", fr: "Don / Donation", emoji: "🎁", level: 7 },
    { en: "Investment fund", fr: "Fonds d'investissement", emoji: "💼", level: 7 },
    { en: "Growth", fr: "Croissance économique", emoji: "📈", level: 7 },
    { en: "Value", fr: "Valeur marchande", emoji: "💎", level: 7 },
    { en: "Currency", fr: "Devise nationale", emoji: "💱", level: 7 },
    { en: "Exchange rate", fr: "Taux de change", emoji: "📊", level: 7 },
    { en: "GDP", fr: "PIB (Produit Intérieur Brut)", emoji: "🌍", level: 7 },
    { en: "Global market", fr: "Marché mondial", emoji: "🌐", level: 7 },
    { en: "Monopoly", fr: "Monopole", emoji: "👑", level: 7 },
    { en: "Bankruptcy", fr: "Banqueroute / Faillite d'État", emoji: "💥", level: 7 },
    { en: "Net worth", fr: "Patrimoine net / Valeur nette", emoji: "📊", level: 7 },
    { en: "Enterprise", fr: "Multinationale / Entreprise", emoji: "🏢", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE TRADING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Rendement Pur ! 🎯", desc: "Un perfect de 10/10 en Bilan Comptable. Zéro perte.", icon: "📊", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Légende du Bull Run ! 🔥", desc: "Série mythique de 15 arbitrages consécutifs sans faillite.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Flash-Trader Overclocké 🕒", desc: "20 comptes sauvés en mode Alerte Flash-Crash !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Magnat de la Finance 🦾", desc: "Tu as ouvert l'accès aux protocoles de macroéconomie du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = moneyData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_money', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-piggy-bank text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-piggy-bank text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FF88', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES DEFICIENCES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_money', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_money', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE TITRES FINANCIERS ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Compte Débiteur 📉";
    if (pLevel >= 3) title = "Épargnant Actif 📊";
    if (pLevel >= 6) title = "Gestionnaire de Budget 🏛️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Analyste Financier Senior 🚀";
    if (pLevel >= 12) title = "Gouverneur de la Banque Centrale 🏛️";
    if (pLevel >= 15) title = "Magnat du Cash Tycoon G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la liquidation totale de ton portefeuille et la réinitialisation de ton historique financier ?")) {
        const keysToRemove = ['oe_total_points_money', 'oe_high_quiz_money', 'oe_high_speak_money', 'oe_high_timeattack_money', 'oe_max_streak_money', 'oe_fav_money', 'oe_error_history_money', 'oe_unlocked_badges_money'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Registre vidé. Prêt pour une nouvelle pré-saison de cash !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_money', totalPoints);
    localStorage.setItem('oe_high_quiz_money', highScores.quiz);
    localStorage.setItem('oe_high_speak_money', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_money', highScores.timeattack);
    localStorage.setItem('oe_max_streak_money', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_money')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_money')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_money')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_money')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_money')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_money')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_money')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_money')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}