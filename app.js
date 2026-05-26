/**
 * Application Core Logic - SPA Quiz Engine
 * Conçu avec une approche objet modulaire, sécurisée et performante.
 */

// --- Gestion des États Applicatifs ---
const State = {
    originalPool: [],       // Copie brute immuable des données initiales
    activePool: [],         // Pool de questions en cours de traitement
    currentIndex: 0,        // Index de la question courante dans le pool actif
    currentQuestion: null,  // Raccourci vers l'objet de la question courante
    
    // Registres de suivi indexés par l'ID unique de la question
    userAnswers: {},        // Données saisies ou cochées
    results: {},            // Statut de validation : 'JUSTE' ou 'FAUX'
    isFilteredToErrors: false,

    /**
     * Algorithme de mélange de Fisher-Yates (Optimisé O(n))
     */
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    /**
     * Initialise et prépare une question (mélange interne des options QCM)
     */
    prepareQuestion(question) {
        if (question.type !== 'qcm') return { ...question };

        // Copie profonde pour éviter les effets de bord sur l'immuabilité
        const qCopy = { ...question, options: [...question.options] };
        
        // Stockage des textes des réponses correctes d'origine avant mixage
        const correctTexts = question.correctAnswers.map(idx => question.options[idx]);

        // Mélange des options
        this.shuffleArray(qCopy.options);

        // Réindexation dynamique des nouveaux emplacements
        qCopy.correctAnswers = qCopy.options
            .map((opt, idx) => correctTexts.includes(opt) ? idx : null)
            .filter(v => v !== null);

        return qCopy;
    },

    /**
     * Initialisation globale au lancement
     */
    init(data) {
        this.originalPool = data.map(q => this.prepareQuestion(q));
        this.resetGlobal();
    },

    /**
     * Réinitialisation complète avec un nouvel ordre aléatoire global
     */
    resetGlobal() {
        this.activePool = [...this.originalPool];
        this.shuffleArray(this.activePool);
        this.currentIndex = 0;
        this.userAnswers = {};
        this.results = {};
        this.isFilteredToErrors = false;
    },

    /**
     * Filtre le pool actif pour isoler les échecs et non répondus
     */
    filterErrorsAndUnanswered() {
        this.activePool = this.activePool.filter(q => {
            const res = this.results[q.id];
            return res === 'FAUX' || !res;
        });
        this.currentIndex = 0;
        this.isFilteredToErrors = true;
    },

    /**
     * Débriefing Option 1 : Conserver le premier ordre aléatoire d'apparition
     */
    retryErrorsSameOrder() {
        const errorIds = Object.keys(this.results).filter(id => this.results[id] === 'FAUX').map(Number);
        
        // On filtre l'originalPool trié selon l'ordre actuel d'apparition dans activePool
        this.activePool = this.originalPool
            .filter(q => errorIds.includes(q.id))
            .sort((a, b) => {
                const idxA = this.activePool.findIndex(q => q.id === a.id);
                const idxB = this.activePool.findIndex(q => q.id === b.id);
                return idxA - idxB;
            });
            
        this.currentIndex = 0;
        this.isFilteredToErrors = false;
    },

    /**
     * Débriefing Option 2 : Filtrer les erreurs et générer un nouveau mixage
     */
    retryErrorsNewOrder() {
        const errorIds = Object.keys(this.results).filter(id => this.results[id] === 'FAUX').map(Number);
        this.activePool = this.originalPool.filter(q => errorIds.includes(q.id));
        this.shuffleArray(this.activePool);
        this.currentIndex = 0;
        this.isFilteredToErrors = false;
    }
};

// --- Contrôleur d'Interface Graphique (UI) ---
const UI = {
    // Éléments du DOM
    cardContainer: document.getElementById('question-card'),
    scoreScreen: document.getElementById('score-screen'),
    progressIndicator: document.getElementById('progress-indicator'),
    progressBar: document.getElementById('progress-bar'),
    btnFilterErrors: document.getElementById('btn-filter-errors'),
    btnResetGlobal: document.getElementById('btn-reset-global'),

    init() {
        // Enregistrement des événements globaux
        this.btnResetGlobal.addEventListener('click', () => {
            State.resetGlobal();
            this.render();
        });

        this.btnFilterErrors.addEventListener('click', () => {
            State.filterErrorsAndUnanswered();
            this.render();
        });

        document.getElementById('btn-retry-errors-same').addEventListener('click', () => {
            State.retryErrorsSameOrder();
            this.render();
        });

        document.getElementById('btn-retry-errors-new').addEventListener('click', () => {
            State.retryErrorsNewOrder();
            this.render();
        });

        document.getElementById('btn-restart-all').addEventListener('click', () => {
            State.resetGlobal();
            this.render();
        });
    },

    /**
     * Rafraîchit l'affichage complet de l'application
     */
    render() {
        // Vérification de la complétion du pool actif
        if (State.activePool.length === 0 || State.currentIndex >= State.activePool.length) {
            this.showScoreScreen();
            return;
        }

        this.scoreScreen.classList.add('hidden');
        this.cardContainer.classList.remove('hidden');

        State.currentQuestion = State.activePool[State.currentIndex];
        
        // Mise à jour de la barre d'outils et des compteurs
        const total = State.activePool.length;
        const currentNum = State.currentIndex + 1;
        this.progressIndicator.textContent = `Question ${currentNum} / ${total}`;
        this.progressBar.style.width = `${(currentNum / total) * 100}%`;

        // Alerte visuelle si le filtre "Erreurs" est actif
        if (State.isFilteredToErrors) {
            this.btnFilterErrors.classList.remove('btn-secondary');
            this.btnFilterErrors.classList.add('btn-success');
        } else {
            this.btnFilterErrors.classList.remove('btn-success');
            this.btnFilterErrors.classList.add('btn-secondary');
        }

        // Rendu selon le type de question
        if (State.currentQuestion.type === 'qcm') {
            this.renderQCM(State.currentQuestion);
        } else {
            this.renderOpenQuestion(State.currentQuestion);
        }
    },

    /**
     * Rendu d'une question à choix multiples
     */
    renderQCM(q) {
        let optionsHTML = q.options.map((opt, idx) => `
            <label class="option-label" id="label-opt-${idx}">
                <input type="checkbox" name="qcm-opt" value="${idx}" id="opt-${idx}">
                <span>${opt}</span>
            </label>
        `).join('');

        this.cardContainer.innerHTML = `
            <div class="question-text">${q.question}</div>
            <div class="options-container">${optionsHTML}</div>
            <div class="actions-container" id="action-zone">
                <button id="btn-validate" class="btn btn-primary">Valider</button>
            </div>
        `;

        document.getElementById('btn-validate').addEventListener('click', () => this.validateQCM(q));
    },

    /**
     * Validation et coloration du QCM
     */
    validateQCM(q) {
        const checkboxes = document.querySelectorAll('input[name="qcm-opt"]');
        const selectedIndexes = Array.from(checkboxes)
                                     .filter(cb => cb.checked)
                                     .map(cb => parseInt(cb.value));

        // Évaluation de la justesse (les tableaux doivent matcher parfaitement)
        const isJuste = q.correctAnswers.length === selectedIndexes.length && 
                        q.correctAnswers.every(v => selectedIndexes.includes(v));

        State.results[q.id] = isJuste ? 'JUSTE' : 'FAUX';

        // Coloration dynamique et masquage des éléments hors sujet
        q.options.forEach((_, idx) => {
            const label = document.getElementById(`label-opt-${idx}`);
            const checkbox = document.getElementById(`opt-${idx}`);
            checkbox.disabled = true;

            const isSelected = selectedIndexes.includes(idx);
            const isCorrect = q.correctAnswers.includes(idx);

            if (isSelected) {
                if (isCorrect) {
                    label.classList.add('checked-juste');
                } else {
                    label.classList.add('checked-faux');
                }
            } else if (isCorrect) {
                label.classList.add('non-cochée-juste');
            } else {
                // Règle cruciale : Masquer les autres options non pertinentes après validation
                label.classList.add('hidden');
            }
        });

        this.showCorrectionAndNextBtn(q.rationale);
    },

    /**
     * Rendu d'une question ouverte (Champ libre + Auto-évaluation)
     */
    renderOpenQuestion(q) {
        this.cardContainer.innerHTML = `
            <div class="question-text">${q.question}</div>
            <div class="open-answer-container">
                <textarea id="open-input" class="textarea-answer" placeholder="Rédigez votre réponse ici..."></textarea>
            </div>
            <div class="actions-container" id="action-zone">
                <button id="btn-validate-open" class="btn btn-primary">Valider ma réponse</button>
            </div>
        `;

        document.getElementById('btn-validate-open').addEventListener('click', () => this.validateOpen(q));
    },

    /**
     * Traitement de la question ouverte et affichage du panneau d'auto-évaluation
     */
    validateOpen(q) {
        const inputArea = document.getElementById('open-input');
        inputArea.disabled = true;
        State.userAnswers[q.id] = inputArea.value;

        // Injection du bloc de correction de cours et des boutons de décision manuelle
        this.showCorrectionAndNextBtn(q.rationale);

        const actionZone = document.getElementById('action-zone');
        actionZone.innerHTML = `
            <div class="manual-eval-box">
                <button id="btn-eval-juste" class="btn btn-success">✓ Juste</button>
                <button id="btn-eval-faux" class="btn btn-danger">✗ Faux</button>
            </div>
        `;

        document.getElementById('btn-eval-juste').addEventListener('click', () => this.submitManualEval(q.id, 'JUSTE'));
        document.getElementById('btn-eval-faux').addEventListener('click', () => this.submitManualEval(q.id, 'FAUX'));
    },

    /**
     * Clôture de l'auto-évaluation et affichage du bouton d'avancement
     */
    submitManualEval(questionId, status) {
        State.results[questionId] = status;
        
        const actionZone = document.getElementById('action-zone');
        actionZone.innerHTML = `<button id="btn-next" class="btn btn-primary">Question suivante</button>`;
        document.getElementById('btn-next').addEventListener('click', () => this.nextQuestion());
    },

    /**
     * Génère l'affichage du rationale de correction de manière unifiée
     */
    showCorrectionAndNextBtn(rationaleText) {
        // Insertion de l'encadré d'explication théorique
        const rBox = document.createElement('div');
        rBox.className = 'rationale-box';
        rBox.innerHTML = `<h4>Correction officielle :</h4><p>${rationaleText}</p>`;
        this.cardContainer.insertBefore(rBox, document.getElementById('action-zone'));

        // Si ce n'est pas une question ouverte (qui attend ses boutons d'évaluation), on met le bouton suivant
        if (State.currentQuestion.type === 'qcm') {
            const actionZone = document.getElementById('action-zone');
            actionZone.innerHTML = `<button id="btn-next" class="btn btn-primary">Question suivante</button>`;
            document.getElementById('btn-next').addEventListener('click', () => this.nextQuestion());
        }
    },

    /**
     * Avance le pointeur d'indexation
     */
    nextQuestion() {
        State.currentIndex++;
        this.render();
    },

    /**
     * Rendu de l'écran de score final
     */
    showScoreScreen() {
        this.cardContainer.classList.add('hidden');
        this.scoreScreen.classList.remove('hidden');

        // Calcul des métriques sur le pool actif actuel
        const totalActive = State.activePool.length;
        const activeIds = State.activePool.map(q => q.id);
        const successCount = activeIds.filter(id => State.results[id] === 'JUSTE').length;
        const failCount = activeIds.filter(id => State.results[id] === 'FAUX').length;

        const percentage = totalActive > 0 ? Math.round((successCount / totalActive) * 100) : 0;

        document.getElementById('score-text').textContent = `Résultat : ${successCount} juste(s) - ${failCount} erreur(s) sur ${totalActive} traitée(s)`;
        document.getElementById('score-percentage').textContent = `${percentage}%`;

        // Conditionnement de l'activation des boutons de réévaluation des erreurs
        document.getElementById('btn-retry-errors-same').disabled = (failCount === 0);
        document.getElementById('btn-retry-errors-new').disabled = (failCount === 0);
        
        // Reset des compteurs généraux de progression
        this.progressIndicator.textContent = `Session terminée`;
        this.progressBar.style.width = `100%`;
    }
};

// --- Point d'entrée de l'application (DOM Ready) ---
document.addEventListener('DOMContentLoaded', () => {
    State.init(questionsData);
    UI.init();
    UI.render();
});