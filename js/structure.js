// Listening Section Application
const listening = {
    currentQuestion: 0,
    userAnswers: {},
    timerInterval: null,
    timeLeft: 2400, // 40 minutes in seconds
    isSubmitted: false,

    // Question data with correct answers
    // Question data - 40 questions with correct answers from PDF
    questions: [
        { id: 1, text: "_____ range in color from pale yellow to bright orange", options: ["Canary", "Canaries", "The canary", "A canaries"], correct: "B" },
        { id: 2, text: "_____ of precious gems is determined by their hardness, color, dan brilliance", options: ["Value", "The value", "A value", "Values"], correct: "B" },
        { id: 3, text: "_____ a tornado spins in a counterclockwise direction in the northern hemisphere, it spins in the opposite direction in the southern hemisphere", options: ["Because", "Although", "Despite", "However"], correct: "B" },
        { id: 4, text: "The Caldecott Medal, _____ for the best childrens's picture book, is awarded each January", options: ["award", "a prize", "the prize", "prizes"], correct: "B" },
        { id: 5, text: "The horn of the rhinoceros consists of a cone of tight bundles of keratin _____ from the epidermis", options: ["grow", "grows", "growing", "grown"], correct: "C" },
        { id: 6, text: "Most species of heliotropes are weeds, _____ of them are cultived", options: ["and some", "but some", "or some", "yet some"], correct: "B" },
        { id: 7, text: "Thunder occurs as _____ through air, causing the heated air to expand and collide with layers of cooler air", options: ["electrical charge pass", "an electrical charge passes", "the electrical charges pass", "electrical charges passes"], correct: "B" },
        { id: 8, text: "Researchers have long debated _____ Saturn's moon Titan contains hydrocarbon oceans and lakes", options: ["that", "whether", "if", "when"], correct: "B" },
        { id: 9, text: "Nimbostratus clouds are thick, dark grey clouds _____ forebode rain", options: ["who", "what", "which", "where"], correct: "C" },
        { id: 10, text: "_____ in several early civilizations, a cubit was based on the length of the forearn from the tip of the middle finger to the elbow", options: ["Use as a measurement", "Used as a measurement", "Using as a measurement", "Uses as a measurement"], correct: "B" },
        { id: 11, text: "Only when air and water seep through its outer coat _____", options: ["seed germinate", "does a seed germinate", "a seed germinates", "germinate does seed"], correct: "B" },
        { id: 12, text: "_____ seasonal rainfall, especially in regions near the tropics, is winds that blow in a opposite direction in winter than in summer", options: ["That causes", "Which causes", "What causes", "It causes"], correct: "C" },
        { id: 13, text: "The extinct Martin volcano Olympus Mons is approximately three times _____ Mount Everest", options: ["high as is", "as high as", "higher than", "as high"], correct: "A" },
        { id: 14, text: "The flight instructor, _____ at the air base, said that orders not to fight had been given", options: ["interviewed", "when interviewed", "interviewing", "who interviewed"], correct: "B" },
        { id: 15, text: "In the northern and central parts of the state of Idaho _____ and churning rivers", options: ["found majestic mountains", "are found majestic mountains", "majestic mountains found", "majestic mountains"], correct: "B" },
        { id: 16, text: "Light can _____ from the Sun to the Earth in eight minutes and twenty seconds", options: ["travel", "travels", "traveling", "traveled"], correct: "B" },
        { id: 17, text: "Every human typically _____ twenty-three pairs of chromosomes in most cells", options: ["has", "have", "having", "had"], correct: "B" },
        { id: 18, text: "Most sedimentary rocks start forming when grains of clay, silt, or _____ settle in river valley or on the bottoms of lake and oceans", options: ["sand", "sandy", "sands", "sandiness"], correct: "B" },
        { id: 19, text: "The total thickness of the ventricular walls of the heart _____ about three times that of the atria", options: ["is", "are", "was", "were"], correct: "B" },
        { id: 20, text: "The type of jazz known as 'swing' was introduced by Duke Ellington when he wrote and _____ 'It Don't Mean a Thing If It Ain't Got That Swing'", options: ["record", "records", "recorded", "recording"], correct: "B" },
        { id: 21, text: "The bones of mammals, not _____ those of other vertebrates, show a high degree of differentiation", options: ["like", "alike", "unlike", "likely"], correct: "B" },
        { id: 22, text: "The neocortex has evolved more recently _____ other layers of the brain", options: ["than", "then", "that", "as"], correct: "B" },
        { id: 23, text: "The United States receives a large amount of revenue from taxation _____ tobacco products", options: ["of", "of a", "from", "from a"], correct: "B" },
        { id: 24, text: "_____ fats are composed of one molecule of glycerin combined with three molecules of fatty acids", options: ["Many", "Much", "Most", "More"], correct: "B" },
        { id: 25, text: "The capital of the Confederacy was originally in Mobile, but _____ moved to Richmond", options: ["it was", "they were", "there were", "that was"], correct: "B" },
        { id: 26, text: "A pearl develops when a tiny grain of sand or stone or some _____ irritant accidentally enters into the shell of a pearl oyster", options: ["other", "another", "else", "more"], correct: "B" },
        { id: 27, text: "The English horn is an alto oboe with a pitch one-fifth lower that _____ soprano oboe", options: ["a", "the", "an", "that"], correct: "B" },
        { id: 28, text: "In the Milky Way galaxy, the most _____ observed supernova appeared in 1604", options: ["recent", "recently", "recent observed", "recently observed"], correct: "A" },
        { id: 29, text: "Never in the history of humanity _____ there been more people living on this relatively small planet", options: ["have", "has", "had", "having"], correct: "B" },
        { id: 30, text: "Because of the mobility of Americans today, it is difficult for _____ to put down real roots", options: ["them", "they", "their", "theirs"], correct: "B" },
        { id: 31, text: "For five years after the Civil War, Robert E. Lee served _____ president of Washington College, which was later called Washington and Lee", options: ["as", "to", "for", "like"], correct: "B" },
        { id: 32, text: "The number of wild horses on Assateague _____ increasing lately, resulting in overgrazed marsh and dune grasses", options: ["increases", "is", "is increasing lately", "has been increasing"], correct: "B" },
        { id: 33, text: "_____ was successfully used during World War II to treat battle fatigue", options: ["Hypnoses", "Hypnosis", "Hypnosing", "Hypnotize"], correct: "A" },
        { id: 34, text: "The lobster, like many crustaceans, can cast off a _____ appendage and regenerate a new appendage to nearly normal size", options: ["damage", "damaging", "damaged", "damages"], correct: "B" },
        { id: 35, text: "Humans _____ twenty primary, or deciduous, teeth and thirty-two permanent ones", options: ["normal develop", "develop normally", "normally develop", "developing normal"], correct: "B" },
        { id: 36, text: "The curricula of American public schools are set in individual states; they _____ by the federal government", options: ["are not determined", "do not determine", "does not determine", "is not determined"], correct: "B" },
        { id: 37, text: "The fact that sophisticated technology has become part of _____ in travel delivery systems has not made travel schedules less hectic", options: ["evolution", "revolution", "development", "revolving"], correct: "B" },
        { id: 38, text: "Balanchine's plotless ballets, _____ Jewels and The Four Temperaments, present dance purely as a celebration of the movement of the human body", options: ["as", "such", "like", "such as"], correct: "B" },
        { id: 39, text: "In a solar battery, a photosensitive semiconducting substance such as silicon crystal is the source of _____", options: ["electric", "electrical", "electricity", "electrician"], correct: "D" },
        { id: 40, text: "In early days hydrochloric acid was _____ by heating a mixture of sodium chloride with iron sulfate", options: ["made", "done", "created", "produced"], correct: "B" }
    ],

    // Initialize the application
    init() {
        console.log('Listening Section Initialized');
        this.renderQuestion();
        this.renderPalette();
        this.startTimer();
        this.updateProgress();
    },

    // Start countdown timer
    startTimer() {
        this.timerInterval = setInterval(() => {
            if (this.timeLeft > 0) {
                this.timeLeft--;
                this.updateTimerDisplay();
            } else {
                this.submitTest(true); // Auto submit when time runs out
            }
        }, 1000);
    },

    // Update timer display
    updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    },

    // Render current question
    renderQuestion() {
        const question = this.questions[this.currentQuestion];
        const container = document.getElementById('questionContainer');
        
        const optionLetters = ['A', 'B', 'C', 'D'];
        const savedAnswer = this.userAnswers[question.id];
        
        let optionsHTML = '';
        question.options.forEach((option, index) => {
            const letter = optionLetters[index];
            const isSelected = savedAnswer === letter;
            const isCorrect = this.isSubmitted && letter === question.correct;
            const isIncorrect = this.isSubmitted && savedAnswer === letter && letter !== question.correct;
            
            let optionClass = 'option';
            if (isSelected && !this.isSubmitted) optionClass += ' selected';
            if (isCorrect) optionClass += ' correct';
            if (isIncorrect) optionClass += ' incorrect';
            
            optionsHTML += `
                <div class="${optionClass}" onclick="listening.selectAnswer('${letter}')">
                    <input type="radio" 
                           name="question${question.id}" 
                           id="option${letter}" 
                           value="${letter}" 
                           ${isSelected ? 'checked' : ''}
                           ${this.isSubmitted ? 'disabled' : ''}>
                    <label for="option${letter}">${letter}. ${option}</label>
                </div>
            `;
        });

        container.innerHTML = `
            <div class="question-number">Question ${question.id} of 50</div>
            <div class="question-text">${question.text}</div>
            <div class="options">${optionsHTML}</div>
        `;

        this.updateNavigationButtons();
    },

    // Select an answer
    selectAnswer(letter) {
        if (this.isSubmitted) return;
        
        const question = this.questions[this.currentQuestion];
        this.userAnswers[question.id] = letter;
        this.renderQuestion();
        this.renderPalette();
        this.updateProgress();
    },

    // Navigate to next question
    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.renderQuestion();
            this.renderPalette();
            this.updateCurrentQuestion();
        }
    },

    // Navigate to previous question
    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.renderQuestion();
            this.renderPalette();
            this.updateCurrentQuestion();
        }
    },

    // Jump to specific question
    goToQuestion(index) {
        this.currentQuestion = index;
        this.renderQuestion();
        this.renderPalette();
        this.updateCurrentQuestion();
    },

    // Update navigation buttons
    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        if (prevBtn) prevBtn.disabled = this.currentQuestion === 0;
        
        if (this.currentQuestion === this.questions.length - 1) {
            if (nextBtn) nextBtn.style.display = 'none';
            if (submitBtn) submitBtn.style.display = 'flex';
        } else {
            if (nextBtn) nextBtn.style.display = 'flex';
            if (submitBtn) submitBtn.style.display = 'none';
        }
    },

    // Update current question display
    updateCurrentQuestion() {
        const element = document.getElementById('current-question');
        if (element) {
            element.textContent = this.currentQuestion + 1;
        }
    },

    // Update progress
    updateProgress() {
        const answeredCount = Object.keys(this.userAnswers).length;
        const element = document.getElementById('answered-count');
        if (element) {
            element.textContent = answeredCount;
        }
    },

    // Render question palette
    renderPalette() {
        const paletteGrid = document.getElementById('paletteGrid');
        if (!paletteGrid) return;

        let paletteHTML = '';
        this.questions.forEach((q, index) => {
            const isAnswered = this.userAnswers[q.id] !== undefined;
            const isCurrent = index === this.currentQuestion;
            
            let className = 'palette-item';
            if (isCurrent) className += ' current';
            else if (isAnswered) className += ' answered';

            paletteHTML += `
                <div class="${className}" onclick="listening.goToQuestion(${index})">
                    ${q.id}
                </div>
            `;
        });

        paletteGrid.innerHTML = paletteHTML;
    },

    // Submit test
    submitTest(autoSubmit = false) {
        const answeredCount = Object.keys(this.userAnswers).length;
        
        if (!autoSubmit && answeredCount < this.questions.length) {
            const unanswered = this.questions.length - answeredCount;
            if (!confirm(`You have ${unanswered} unanswered question(s). Do you want to submit anyway?`)) {
                return;
            }
        }

        clearInterval(this.timerInterval);
        this.isSubmitted = true;
        
        // Calculate results
        let correctCount = 0;
        this.questions.forEach(q => {
            if (this.userAnswers[q.id] === q.correct) {
                correctCount++;
            }
        });

        const incorrectCount = answeredCount - correctCount;
        const unansweredCount = this.questions.length - answeredCount;
        const score = Math.round((correctCount / this.questions.length) * 100);

        // Show results
        this.showResults(correctCount, incorrectCount, unansweredCount, score);
    },

    // Show results modal
    showResults(correct, incorrect, unanswered, score) {
        const modal = document.getElementById('resultModal');
        const resultContent = document.getElementById('resultContent');

        let grade = 'Needs Improvement';
        if (score >= 90) grade = 'Excellent';
        else if (score >= 80) grade = 'Very Good';
        else if (score >= 70) grade = 'Good';
        else if (score >= 60) grade = 'Fair';

        resultContent.innerHTML = `
            <div class="result-stats">
                <div class="stat-item">
                    <div class="stat-value">${score}%</div>
                    <div class="stat-label">Your Score</div>
                </div>
                <div class="stat-item correct">
                    <div class="stat-value">${correct}</div>
                    <div class="stat-label">Correct Answers</div>
                </div>
                <div class="stat-item incorrect">
                    <div class="stat-value">${incorrect}</div>
                    <div class="stat-label">Incorrect Answers</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${unanswered}</div>
                    <div class="stat-label">Unanswered</div>
                </div>
            </div>
            <div style="text-align: center; font-size: 24px; font-weight: bold; color: #667eea; margin-top: 20px;">
                Grade: ${grade}
            </div>
        `;

        modal.style.display = 'block';
    },

    // Review answers
    reviewAnswers() {
        const modal = document.getElementById('resultModal');
        modal.style.display = 'none';
        this.currentQuestion = 0;
        this.renderQuestion();
        this.renderPalette();
    }
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    listening.init();
});