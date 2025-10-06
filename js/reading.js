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
        // 📘 PASSAGE 1: Audubon’s Route to Success as a Painter of Birds
        { id: 1, text: "Soal 1 - 9 \n \n John James Audubon, often regarded as the foremost painter of birds in the nineteenth century, did not achieve fame easily. In his early years, Audubon tried various modes of earning a living, including managing a store and working in business. However, his efforts were largely unsuccessful. His lack of attention to finances and his growing debts eventually led to his imprisonment when he was unable to pay what he owed. After this experience, Audubon decided not to pursue business any longer and instead devoted his life to art and nature. Audubon spent years traveling through forests and swamps, observing and painting birds in their natural settings. His paintings were admired for their lifelike accuracy and dynamic poses, which made them realistic portrayals rather than simple illustrations. Despite hardships, his wife helped support him by teaching, and together they survived until his work gained recognition. After 1839, with the publication of The Birds of America, Audubon’s reputation and wealth grew considerably, securing his place among the great naturalist artists of his time. \n \n This passage is mainly about _____", options: ["Audubon’s route to success as a painter of birds", "Audubon’s life as a businessman", "The birds painted by Audubon", "The imprisonment of Audubon"], correct: "A" },
        { id: 2, text: "The word “foremost” in line 1 _____", options: ["famous", "leading", "important", "first"], correct: "B" },
        { id: 3, text: "In the second paragraph, the author mainly discusses _____", options: ["successful paintings", "Audubon’s unsuccessful practices", "support from his wife", "artistic style"], correct: "B" },
        { id: 4, text: "The word “mode” in line 7 could best be replaced by _____", options: ["pattern", "way", "method", "style"], correct: "C" },
        { id: 5, text: "Audubon decided not to continue to pursue business when _____", options: ["he moved to Europe", "he became an artist", "he was put in prison because he owed money", "his wife asked him to quit"], correct: "C" },
        { id: 6, text: "The word 'pursue' in line 11 is closest in meaning to _____", options: ["follow", "ignore", "abandon", "replace"], correct: "A" },
        { id: 7, text: "According to the passage, Audubon’s paintings _____", options: ["were realistic portrayals", "were imaginary creations", "were copied from books", "were rejected by critics"], correct: "A" },
        { id: 8, text: "The word 'support' in line 13 could best be replaced by _____", options: ["help", "care for", "provide for", "stand by"], correct: "C" },
        { id: 9, text: "It can be inferred from the passage that after 1839 Audubon _____", options: ["lost his fortune", "became wealthy", "moved to France", "retired from art"], correct: "B" },

        // 🐝 PASSAGE 2: The Truth About Killer Bees
        { id: 10, text: "Untuk Soal 10 - 19 \n \n Stories in the media about killer bees have often frightened the public. However, the main idea of this passage is that killer bees are not as aggressive as their reputation suggests. The danger of these bees has been inflated, or exaggerated, by sensational reports. In fact, the hybrid known as the “killer bee” did not exist early in the twentieth century; it was created in the 1950s when African bees were brought to Brazil to improve honey production. These bees were considered beneficial because they were very aggressive and produced honey efficiently. When African and local bees interbred, a new species emerged. Although this hybrid is still aggressive, studies show that killer bees are actually less aggressive than African bees themselves. They—that is, experts—have observed that the bees attack mostly when disturbed. Inclement weather is not a factor in bee attacks, but group size is: the bees often move in large swarms, as described in lines 19–20 of the passage. Understanding these facts can help the public react rationally to the presence of these insects. \n \n The subject of the preceding paragraph was most likely _____", options: ["stories in the media about killer bees", "the biology of honey bees", "African bee habitats", "the spread of bee diseases"], correct: "A" },
        { id: 11, text: "The main idea of this passage is that killer bees _____", options: ["are more dangerous than African bees", "are not aggressive as their reputation suggests", "attack people without reason", "produce no honey"], correct: "B" },
        { id: 12, text: "The word 'inflated' in line 4 could best be replaced by _____", options: ["expanded", "exaggerated", "improved", "increased"], correct: "B" },
        { id: 13, text: "It can be inferred from the passage that the killer bee _____", options: ["did not exist early in the twentieth century", "originated in Africa", "was always aggressive", "is no longer dangerous"], correct: "A" },
        { id: 14, text: "When were African bees considered beneficial?", options: ["They were very aggressive", "They produced no honey", "They were calm", "They did not sting"], correct: "A" },
        { id: 15, text: "A 'hybrid' in line 5 is _____", options: ["a species", "a mixture", "a type of bee", "a swarm"], correct: "B" },
        { id: 16, text: "It is stated in the passage that killer bees _____", options: ["are less aggressive than African bees", "never attack", "are extinct", "live only in Africa"], correct: "A" },
        { id: 17, text: "The pronoun 'They' in line 13 refers to _____", options: ["bees", "people", "experts", "scientists"], correct: "C" },
        { id: 18, text: "What is NOT mentioned in the passage as a contributing factor in an attack by killer bees?", options: ["Noise", "Disturbance", "Inclement weather", "Group size"], correct: "C" },
        { id: 19, text: "Where in the passage does the author describe the size of the groups in which killer bees move?", options: ["Line 1–3", "Line 7–8", "Line 19–20", "Line 25–26"], correct: "C" },

        // 🌕 PASSAGE 3: The Expression “Once in a Blue Moon”
        { id: 20, text: "Untuk soal 20 - 28 \n \n The idiomatic expression “once in a blue moon” refers to something that happens very rarely. This phrase has been around for more than 100 years. Despite its wording, a blue moon is a full moon that is not blue in color. The word hue simply means “color,” and the term “blue moon” refers to the rare occasion when a second full moon occurs within the same calendar month. This can happen only when the lunar cycle, which lasts about 29.5 days, aligns precisely with the month’s length (as described in line 8). A possible date for a blue moon might be December 31, since the first full moon could appear at the beginning of the month. There are usually about 35 blue moons in a century. Interestingly, after large volcanic eruptions, particles in the atmosphere can scatter light in a way that actually makes the moon look bluish. These natural events have given rise to, or spurred the creation of, the expression “once in a blue moon,” reminding us how rare such moments truly are. \n \n This passage is about _____", options: ["an idiomatic expression", "astronomical events", "moon color", "lunar eclipses"], correct: "A" },
        { id: 21, text: "How long has the expression 'once in a blue moon' been around?", options: ["For a decade", "For more than 100 years", "Since 1950", "Since ancient times"], correct: "B" },
        { id: 22, text: "A blue moon could best be described as _____", options: ["a blue-colored moon", "a new moon", "a full moon that is not blue in color", "a half moon"], correct: "C" },
        { id: 23, text: "The word 'hue' in line 17 is closest in meaning to _____", options: ["light", "shade", "color", "shape"], correct: "C" },
        { id: 24, text: "Which of the following might be the date of a blue moon?", options: ["June 15", "August 1", "December 31", "March 10"], correct: "C" },
        { id: 25, text: "How many blue moons would there most likely be in a century?", options: ["12", "24", "35", "50"], correct: "C" },
        { id: 26, text: "According to the passage, the moon actually looked blue _____", options: ["after large volcanic eruptions", "during solar eclipses", "at the North Pole", "in ancient times"], correct: "A" },
        { id: 27, text: "The expression 'given rise to' in line 19 could best be replaced by _____", options: ["caused", "spurred the creation of", "turned into", "described"], correct: "B" },
        { id: 28, text: "Where in the passage does the author describe the duration of a lunar cycle?", options: ["Line 1", "Line 5", "Line 8", "Line 12"], correct: "C" },

        // 🏦 PASSAGE 4: A.P. Giannini and the Birth of the Bank of America
        { id: 29, text: "Untuk soal 29 - 40 \n \n Amedeo Peter Giannini, an Italian-American banker, founded the Bank of Italy in San Francisco in 1904. Later, Giannini changed the name of the Bank of Italy to the Bank of America, symbolizing its national growth. He opened his first bank in what used to be a bar, and his early clients were local immigrants and small business owners (lines 2–5). When the devastating San Francisco earthquake struck in 1906, it occurred in the aftermath of a fire that destroyed much of the city. As the raging flames spread, Giannini rescued the bank’s gold, hiding it under crates of oranges in his wagon to protect it from looters during the chaos, or total confusion. After the disaster, he quickly reopened his bank and began lending money to those rebuilding their homes and businesses. Over time, the Bank of Italy consolidated, or merged, with several other banks to expand its reach. After Giannini’s retirement, he soon returned to work, determined to help his institution weather the storm of, or survive the ordeal of, the Great Depression. The information in this passage is presented in chronological order, and the next paragraph would likely discuss the international development of the Bank of America. \n \n According to the passage, Giannini _____", options: ["sold the bank", "later changed the name of the Bank of Italy", "moved to Europe", "retired early"], correct: "B" },
        { id: 30, text: "Where did Giannini open his first bank?", options: ["In what used to be a bar", "In a market", "In his home", "In a warehouse"], correct: "A" },
        { id: 31, text: "Which of the following is NOT true about the San Francisco earthquake?", options: ["It destroyed much of the city", "It occurred in the aftermath of a fire", "It happened after the Depression", "It caused chaos"], correct: "B" },
        { id: 32, text: "The word 'raging' in line 8 could best be replaced by _____", options: ["burning", "intense", "wild", "strong"], correct: "B" },
        { id: 33, text: "It can be inferred from the passage that Giannini used crates of oranges _____", options: ["to hide the gold", "to sell fruit", "as donations", "to feed workers"], correct: "A" },
        { id: 34, text: "The word 'chaos' in line 10 is closest in meaning to _____", options: ["fear", "total confusion", "violence", "movement"], correct: "B" },
        { id: 35, text: "The word 'consolidated' in line 17 is closest in meaning to _____", options: ["merged", "expanded", "created", "controlled"], correct: "A" },
        { id: 36, text: "The passage states that after his retirement, Giannini _____", options: ["left the country", "returned to work", "founded another bank", "wrote a book"], correct: "B" },
        { id: 37, text: "The expression 'weathered the storm of' in line 23 could best be replaced by _____", options: ["survived the ordeal of", "escaped from", "fought against", "ignored"], correct: "A" },
        { id: 38, text: "Where in the passage does the author describe Giannini’s first banking clients?", options: ["Line 2–5", "Line 10–11", "Line 20–22", "Line 25–26"], correct: "A" },
        { id: 39, text: "How is the information in the passage presented?", options: ["By comparison", "By cause and effect", "In chronological order", "In contrast"], correct: "C" },
        { id: 40, text: "The paragraph following the passage most likely discusses _____", options: ["the international development of the Bank of America", "the fall of the bank", "the Great Depression", "Giannini’s family"], correct: "A" },

        // 🌩️ PASSAGE 5: The Development of Thunderstorms and Squall Lines
        { id: 41, text: "Untuk soal 41 - 50 \n \n This passage explains the development of thunderstorms and squall lines. Meteorologists study the mechanisms, or methods, that produce these violent weather systems. In summer, the greater temperature difference between warm air near the ground and cold air at higher altitudes makes thunderstorms more likely to occur. Most thunderstorms are benign, meaning harmless, but when several storm cells act in concert, or as a cluster, they can form a squall line—a string of thunderheads advancing ahead of a cold front. The pronoun “itself” refers to this advancing front. Supercells, the most powerful type of thunderstorm, can last for hours and often produce tornadoes. All of the following are mentioned about supercells except that they are of short duration. Students studying weather phenomena like these would likely encounter this passage in a meteorology course. The paragraph following this one would most likely discuss the development of tornadoes within supercells, continuing the scientific explanation of severe storms. \n \n The topic of the passage is _____", options: ["the development of thunderstorms and squall lines", "the causes of hurricanes", "wind movement", "climate change"], correct: "A" },
        { id: 42, text: "‘Mechanisms’ in line 2 are most likely _____", options: ["reasons", "methods", "movements", "forms"], correct: "B" },
        { id: 43, text: "It can be inferred from the passage that in summer _____", options: ["storms are weaker", "the greater temperature differential between higher and lower altitudes makes thunderstorms more likely to occur", "there are fewer storms", "air pressure is constant"], correct: "B" },
        { id: 44, text: "The word 'benign' in line 16 is closest in meaning to _____", options: ["harmless", "dangerous", "intense", "powerful"], correct: "A" },
        { id: 45, text: "The expression 'in concert' in line 17 could best be replaced by _____", options: ["at once", "as a cluster", "together with music", "in formation"], correct: "B" },
        { id: 46, text: "According to the passage, a 'squall line' in line 20 is _____", options: ["a type of rainfall", "a string of thunderheads", "a weather front", "a lightning storm"], correct: "B" },
        { id: 47, text: "The pronoun 'itself' in line 21 refers to _____", options: ["a thunderstorm", "an advancing cold front", "the sky", "air pressure"], correct: "B" },
        { id: 48, text: "All of the following are mentioned in the passage about supercells EXCEPT that they _____", options: ["they can last for hours", "they produce tornadoes", "are of short duration", "they are powerful"], correct: "C" },
        { id: 49, text: "This reading would most probably be assigned in which of the following courses?", options: ["Geography", "Meteorology", "Astronomy", "Geology"], correct: "B" },
        { id: 50, text: "The paragraph following the passage most likely discusses _____", options: ["the development of tornadoes within supercells", "climate change", "rainfall measurement", "weather prediction"], correct: "A" }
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
            <div class="question-text">${question.text.replace(/\n/g, '<br>')}</div>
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