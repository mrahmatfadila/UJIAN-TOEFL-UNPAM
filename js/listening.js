// Listening Section Application
const listening = {
    currentQuestion: 0,
    userAnswers: {},
    timerInterval: null,
    timeLeft: 2400, // 40 minutes in seconds
    isSubmitted: false,

    // Question data with correct answers
    questions: [
        // Short Listening (1-30)
        { id: 1, text: "What does the speaker mean?", options: ["What Carla said was unjust", "Carla was right in her statement", "The situation was fair", "Carla didn't say anything"], correct: "A" },
        { id: 2, text: "What is the woman's opinion?", options: ["She dislikes the change", "She thinks it's an improvement", "She has no opinion", "She wants to discuss it later"], correct: "B" },
        { id: 3, text: "What happened to him?", options: ["He dropped out", "He changed majors", "He has finally finished his studies", "He is still studying"], correct: "C" },
        { id: 4, text: "What was his reaction?", options: ["He was disappointed", "He expected it to cost more", "He thought it was too expensive", "He was surprised the dress was not expensive"], correct: "D" },
        { id: 5, text: "What does the woman suggest?", options: ["Park somewhere else", "Add more money to the meter", "Leave immediately", "Call for help"], correct: "B" },
        { id: 6, text: "What does the man imply about the book?", options: ["It's not possible to obtain the book yet", "The book is available now", "He already has the book", "The book is out of print"], correct: "A" },
        { id: 7, text: "What was his complaint?", options: ["It was too short", "It was too long", "It was perfect", "It was confusing"], correct: "B" },
        { id: 8, text: "What does the woman need?", options: ["A new notebook", "She needs to use the man's notes", "Time to study alone", "Help with homework"], correct: "B" },
        { id: 9, text: "What is she doing?", options: ["Shopping for clothes", "She's looking for a birthday gift", "Buying groceries", "Window shopping"], correct: "B" },
        { id: 10, text: "What did he do?", options: ["He went swimming", "He didn't go for a swim", "He went to the beach", "He practiced diving"], correct: "B" },
        { id: 11, text: "Where does she think her sweater is?", options: ["At school", "In her car", "She believes her sweater was left at her sister's house", "At the dry cleaners"], correct: "C" },
        { id: 12, text: "What is her response?", options: ["She will do it tomorrow", "She doesn't have time to complete additional reports", "She already finished them", "She needs help"], correct: "B" },
        { id: 13, text: "Why won't he continue?", options: ["He's tired", "He's had enough exercise", "He's injured", "He has another appointment"], correct: "B" },
        { id: 14, text: "What is the man's opinion?", options: ["He disagrees strongly", "He agrees with the woman", "He has no opinion", "He needs more information"], correct: "B" },
        { id: 15, text: "What happened to the exam?", options: ["It was very difficult", "The exam was postponed", "Everyone passed", "It was cancelled"], correct: "B" },
        { id: 16, text: "What does the man say about the form?", options: ["It's not important", "Take your time", "It is necessary to submit the form quickly", "Wait until next week"], correct: "C" },
        { id: 17, text: "Where does this conversation take place?", options: ["In a jewelry store", "At a bank", "In a restaurant", "At a hotel"], correct: "A" },
        { id: 18, text: "What are they discussing?", options: ["Electric bill", "The telephone bill", "Water bill", "Internet service"], correct: "B" },
        { id: 19, text: "What does she think about her boss?", options: ["She dislikes him", "She has a good opinion of her boss", "She wants to quit", "She thinks he's unfair"], correct: "B" },
        { id: 20, text: "What does Mike think?", options: ["The show is cancelled", "He thinks the performance begins at three", "It starts at two", "He's not sure"], correct: "B" },
        { id: 21, text: "What does the man need to do?", options: ["Go to work", "Make an appointment with his dentist", "Call his friend", "Buy medicine"], correct: "B" },
        { id: 22, text: "What time is it?", options: ["Three o'clock", "Four o'clock", "It is almost five o'clock", "Six o'clock"], correct: "C" },
        { id: 23, text: "What happened to the article?", options: ["It was lost", "It was published", "The article was placed on reserve", "It was rejected"], correct: "C" },
        { id: 24, text: "How does he feel?", options: ["Very stressed", "Somewhat worried", "He is extremely relaxed", "Slightly nervous"], correct: "C" },
        { id: 25, text: "What does the woman think?", options: ["She disagrees", "She shares the man's opinion about the report", "She hasn't read it", "She needs more time"], correct: "B" },
        { id: 26, text: "What is the status of the policy?", options: ["It was approved", "The policy has not yet been decided", "It was rejected", "It's under review"], correct: "B" },
        { id: 27, text: "What about the snow?", options: ["It was unexpected", "The snow had been predicted", "It never came", "It was record-breaking"], correct: "B" },
        { id: 28, text: "How does she feel about her performance?", options: ["Very proud", "Quite satisfied", "She's unhappy with how she did", "Doesn't care"], correct: "C" },
        { id: 29, text: "What was his problem?", options: ["He lost his key", "He could not open the door", "The door was locked from inside", "He went to the wrong room"], correct: "B" },
        { id: 30, text: "What does the woman say?", options: ["He might be wrong", "He is absolutely correct", "She's not sure", "They should check again"], correct: "B" },

        // Long Listening (31-50)
        { id: 31, text: "What is unusual about the haircut?", options: ["The color", "The haircut is unusually short", "The style", "The price"], correct: "B" },
        { id: 32, text: "How does he feel about it?", options: ["He loves it", "He dislikes it immensely", "He's neutral", "He hasn't decided"], correct: "B" },
        { id: 33, text: "What did he see on the floor?", options: ["Water", "Dirt", "Piles of his hair", "Nothing unusual"], correct: "C" },
        { id: 34, text: "What does the barber say?", options: ["I'm sorry", "It'll grow back", "Come back tomorrow", "I'll fix it"], correct: "B" },
        { id: 35, text: "How often does this happen?", options: ["Every day", "Every week", "Every month", "Rarely"], correct: "B" },
        { id: 36, text: "What did the great-grandmother predict?", options: ["Good weather", "That a storm was coming", "Sunshine", "Snow"], correct: "B" },
        { id: 37, text: "How does she know about the weather?", options: ["Weather forecast", "In her bones", "A scientist told her", "She guessed"], correct: "B" },
        { id: 38, text: "What should people do?", options: ["Ignore her", "Believe his great-grandmother's predictions about the weather", "Check the news", "Wait and see"], correct: "B" },
        { id: 39, text: "Where are the crocodiles?", options: ["In a zoo", "In a river", "On a tram", "In the ocean"], correct: "C" },
        { id: 40, text: "What does 'crocodile tears' mean?", options: ["Real sadness", "It means they are pretending to be sad", "Happy tears", "Tears of joy"], correct: "B" },
        { id: 41, text: "Why do crocodiles cry?", options: ["They are sad", "They are getting rid of salt", "They are happy", "They are in pain"], correct: "B" },
        { id: 42, text: "What is the man doing?", options: ["Writing", "Taking photographs", "Painting", "Filming"], correct: "B" },
        { id: 43, text: "What subject is the lecture about?", options: ["World History", "American History", "European History", "Asian History"], correct: "B" },
        { id: 44, text: "What does 'clipper' mean?", options: ["To cut", "To move fast", "A type of ship", "A tool"], correct: "B" },
        { id: 45, text: "What was the main purpose of clipper ships?", options: ["To bring tea from China", "To carry passengers", "Military purposes", "Fishing"], correct: "A" },
        { id: 46, text: "What assignment does the professor give?", options: ["Read a chapter", "Some written homework", "Prepare a presentation", "Take a quiz"], correct: "B" },
        { id: 47, text: "Who might get stage fright?", options: ["Athletes", "Writers", "Students", "Doctors"], correct: "B" },
        { id: 48, text: "What physical symptom might someone with stage fright have?", options: ["Headache", "He or she would have shaky knees", "Stomachache", "Dizziness"], correct: "B" },
        { id: 49, text: "How can people overcome stage fright?", options: ["Avoid performing", "By focusing on what needs to be done", "Take medicine", "Practice less"], correct: "B" },
        { id: 50, text: "When should students arrive?", options: ["At five o'clock", "At six o'clock", "At seven o'clock", "At eight o'clock"], correct: "B" }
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