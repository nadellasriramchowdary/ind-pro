/* ==========================================================================
   THE FOUR SPHERES OF THE EARTH - INTERACTIVE ACTIONS (JS)
   Clean, interactive logic for young learners.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. NAVIGATION & MOBILE DRAWER LOGIC
       ========================================== */
    const menuToggle = document.getElementById('menu-toggle-btn');
    const navbarLinks = document.getElementById('navbar-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Toggle menu drawer on mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navbarLinks.classList.toggle('open');
            // Animate hamburger to X
            menuToggle.classList.toggle('active');
        });
    }

    // Close menu drawer when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarLinks.classList.remove('open');
            menuToggle.classList.remove('active');
        });
    });

    // Scroll active link highlight indicator
    window.addEventListener('scroll', () => {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 200; // Offset for top floating nav

        sections.forEach(sec => {
            const secTop = sec.offsetTop;
            const secHeight = sec.clientHeight;
            if (scrollPosition >= secTop && scrollPosition < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    /* ==========================================
       2. LITHOSPHERE INTERACTION (LANDFORMS)
       ========================================== */
    const lithoItems = document.querySelectorAll('#lithosphere .interactive-item');
    const lithoBoards = document.querySelectorAll('#litho-board .detail-content');

    lithoItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active status from all list cards
            lithoItems.forEach(i => i.classList.remove('active'));
            // Highlight current clicked item
            item.classList.add('active');

            // Hide all detail panels
            lithoBoards.forEach(board => {
                board.classList.remove('active');
                board.style.display = 'none';
            });

            // Target the appropriate details panel
            const targetId = `litho-${item.getAttribute('data-target')}`;
            const targetBoard = document.getElementById(targetId);
            
            if (targetBoard) {
                targetBoard.style.display = 'block';
                // Trigger transition animation
                setTimeout(() => {
                    targetBoard.classList.add('active');
                }, 20);
            }
        });
    });


    /* ==========================================
       3. HYDROSPHERE INTERACTION (WATER CYCLE)
       ========================================== */
    const cycleNodes = document.querySelectorAll('.cycle-node');
    const cycleTitle = document.getElementById('cycle-title');
    const cycleText = document.getElementById('cycle-text');
    const hydroCards = document.querySelectorAll('.hydro-card');

    // Water cycle descriptions
    const cycleDescriptions = {
        evaporation: {
            title: "1. Evaporation (Water turns to vapor) ☀️",
            text: "When the sun warms up water in rivers, lakes, or oceans, the water turns into invisible gas called water vapor. It rises high up into the sky!"
        },
        condensation: {
            title: "2. Condensation (Clouds are born!) ☁️",
            text: "High in the air, the vapor gets cold and turns back into tiny liquid water drops. These drops group together to create big, fluffy clouds!"
        },
        precipitation: {
            title: "3. Precipitation (Rain or snow falls) 🌧️",
            text: "When the clouds get too full and heavy with water drops, they fall back down to the ground as rain, drizzle, hail, or snow!"
        },
        collection: {
            title: "4. Collection (Water aggregates) 🌊",
            text: "The fallen rain/snow gathers on land, flows into rivers, and runs back into lakes and oceans. The sun will warm it up, and the cycle starts again!"
        }
    };

    // Cycle nodes click events
    cycleNodes.forEach(node => {
        node.addEventListener('click', () => {
            cycleNodes.forEach(n => n.classList.remove('active'));
            node.classList.add('active');

            const term = node.getAttribute('data-term');
            if (cycleDescriptions[term]) {
                cycleTitle.textContent = cycleDescriptions[term].title;
                cycleText.textContent = cycleDescriptions[term].text;
            }
        });
    });

    // Hydrosphere Cards click events
    const hydroCardDetails = {
        ocean: {
            title: "Oceans & Seas 🌊",
            text: "Oceans cover most of the Earth! They contain salt water, which means we can't drink it directly. Oceans are home to whales, sharks, and coral reefs."
        },
        glacier: {
            title: "Glaciers & Ice Sheets 🏔️",
            text: "Almost 70% of all Earth's fresh water is locked away as solid ice in massive glaciers in places like Antarctica and Greenland!"
        },
        rain: {
            title: "Rain, Rivers, & Lakes 💧",
            text: "Rivers and lakes hold fresh water that animals drink. Rain keeps plants growing and refills these freshwater systems continuously!"
        },
        ground: {
            title: "Groundwater 🕳️",
            text: "A huge amount of fresh water sits hidden inside sandy and rocky layers underneath the ground. We dig wells to pump this water up for drinking!"
        }
    };

    hydroCards.forEach(card => {
        card.addEventListener('click', () => {
            const hydroType = card.getAttribute('data-hydro');
            if (hydroCardDetails[hydroType]) {
                cycleTitle.textContent = hydroCardDetails[hydroType].title;
                cycleText.textContent = hydroCardDetails[hydroType].text;
                
                // Highlight connected water cycle step if matching
                cycleNodes.forEach(n => n.classList.remove('active'));
                if (hydroType === 'rain') {
                    document.getElementById('node-precipitation').classList.add('active');
                } else if (hydroType === 'ocean') {
                    document.getElementById('node-collection').classList.add('active');
                }
            }
        });
    });


    /* ==========================================
       4. ATMOSPHERE INTERACTION (LAYERS)
       ========================================== */
    const atmoBars = document.querySelectorAll('.atmo-layer-bar');
    const atmoBoards = document.querySelectorAll('#atmo-board .detail-content');

    atmoBars.forEach(bar => {
        bar.addEventListener('click', () => {
            // Remove active class
            atmoBars.forEach(b => b.classList.remove('active'));
            bar.classList.add('active');

            // Hide descriptions
            atmoBoards.forEach(board => {
                board.classList.remove('active');
                board.style.display = 'none';
            });

            // Show current active description
            const layer = bar.getAttribute('data-layer');
            const targetDesc = document.getElementById(`atmo-desc-${layer}`);
            if (targetDesc) {
                targetDesc.style.display = 'block';
                setTimeout(() => {
                    targetDesc.classList.add('active');
                }, 20);
            }
        });
    });


    /* ==========================================
       5. BIOSPHERE INTERACTION (TABS)
       ========================================== */
    const bioTabs = document.querySelectorAll('.bio-tab-btn');
    const bioPanels = document.querySelectorAll('.bio-tab-panel');

    bioTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Uncheck active tabs
            bioTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Fade panels out
            bioPanels.forEach(panel => {
                panel.classList.remove('active');
            });

            // Select panel and slide in
            const targetTab = tab.getAttribute('data-bio-tab');
            const targetPanel = document.getElementById(`panel-${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });


    /* ==========================================
       6. INTERACTIVE EARTH SIMULATION
       ========================================== */
    const simPaths = document.querySelectorAll('.sim-layer-path');
    const simViews = document.querySelectorAll('.sim-detail-view');

    simPaths.forEach(path => {
        path.addEventListener('click', () => {
            // Remove selected border from all paths
            simPaths.forEach(p => p.classList.remove('selected'));
            
            // Highlight all segments sharing the same sphere category (e.g. Lithosphere has Core and Crust)
            const targetSphere = path.getAttribute('data-sphere');
            simPaths.forEach(p => {
                if (p.getAttribute('data-sphere') === targetSphere) {
                    p.classList.add('selected');
                }
            });

            // Hide current text layouts
            simViews.forEach(v => v.classList.remove('active'));

            // Show clicked sphere descriptions
            const targetView = document.getElementById(`sim-view-${targetSphere}`);
            if (targetView) {
                targetView.classList.add('active');
            }
        });
    });


    /* ==========================================
       7. QUIZ ENGINE
       ========================================== */
    const quizQuestions = [
        {
            question: "Which sphere contains all the solid rocks, mountains, and soil on Earth?",
            options: ["Lithosphere", "Hydrosphere", "Atmosphere", "Biosphere"],
            correct: 0
        },
        {
            question: "About what percentage of Earth is covered in water?",
            options: ["Around 30%", "Around 50%", "Around 70%", "Around 95%"],
            correct: 2
        },
        {
            question: "In which atmospheric layer does weather (like clouds and rain) happen?",
            options: ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"],
            correct: 0
        },
        {
            question: "What does the Greek word 'Bio' in Biosphere mean?",
            options: ["Air", "Water", "Earth", "Life"],
            correct: 3
        },
        {
            question: "Which sphere blocks dangerous space rays and gives us air to breathe?",
            options: ["Lithosphere", "Hydrosphere", "Atmosphere", "Biosphere"],
            correct: 2
        }
    ];

    let currentQuestionIndex = 0;
    let quizScore = 0;

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const quizCounter = document.getElementById('quiz-counter');
    const quizProgress = document.getElementById('quiz-progress');
    const quizScreenQuestion = document.getElementById('quiz-screen-question');
    const quizScreenScore = document.getElementById('quiz-screen-score');
    
    const scoreEmoji = document.getElementById('score-emoji');
    const scoreHeadline = document.getElementById('score-headline');
    const scoreMessage = document.getElementById('score-message');
    const scoreDisplay = document.getElementById('score-display');
    
    const restartQuizBtn = document.getElementById('restart-quiz-btn');

    function loadQuestion() {
        const currentQuestion = quizQuestions[currentQuestionIndex];
        
        // Counter & progress bar
        quizCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        const progressPercentage = (currentQuestionIndex / quizQuestions.length) * 100;
        quizProgress.style.width = `${progressPercentage}%`;

        // Render question
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';

        // Render multiple options
        currentQuestion.options.forEach((opt, index) => {
            const button = document.createElement('button');
            button.classList.add('option-btn');
            button.innerHTML = `<span>${opt}</span>`;
            button.addEventListener('click', () => selectOption(index, button));
            optionsContainer.appendChild(button);
        });
    }

    function selectOption(selectedIndex, clickedBtn) {
        const currentQuestion = quizQuestions[currentQuestionIndex];
        const correctIndex = currentQuestion.correct;
        const buttons = optionsContainer.querySelectorAll('.option-btn');

        // Turn off clicks on options
        buttons.forEach(btn => btn.disabled = true);

        if (selectedIndex === correctIndex) {
            // Correct choice
            clickedBtn.classList.add('correct');
            clickedBtn.innerHTML += ' <span>✅</span>';
            quizScore++;
        } else {
            // Incorrect choice
            clickedBtn.classList.add('incorrect');
            clickedBtn.innerHTML += ' <span>❌</span>';
            
            // Highlight the correct option
            buttons[correctIndex].classList.add('correct');
            buttons[correctIndex].innerHTML += ' <span>⭐</span>';
        }

        // Add 'Next Question' button helper delay
        const nextActionBtn = document.createElement('button');
        nextActionBtn.classList.add('btn', 'btn-primary');
        nextActionBtn.style.marginTop = '20px';
        nextActionBtn.style.width = '100%';
        
        if (currentQuestionIndex < quizQuestions.length - 1) {
            nextActionBtn.textContent = 'Next Question ➡️';
            nextActionBtn.addEventListener('click', () => {
                currentQuestionIndex++;
                loadQuestion();
            });
        } else {
            nextActionBtn.textContent = 'See Results 📊';
            nextActionBtn.classList.replace('btn-primary', 'btn-bio');
            nextActionBtn.addEventListener('click', showScoreboard);
        }
        
        optionsContainer.appendChild(nextActionBtn);
    }

    function showScoreboard() {
        // Complete progress bar fill
        quizProgress.style.width = '100%';
        
        // Toggle active display states
        quizScreenQuestion.style.display = 'none';
        quizScreenScore.style.display = 'block';
        setTimeout(() => {
            quizScreenScore.style.opacity = '1';
            quizScreenScore.style.transform = 'scale(1)';
        }, 50);

        scoreDisplay.textContent = quizScore;

        // Custom emoji rewards
        if (quizScore === 5) {
            scoreEmoji.textContent = '🏆';
            scoreHeadline.textContent = 'Master Earth Explorer!';
            scoreMessage.textContent = 'Perfect score! You know all about the Lithosphere, Hydrosphere, Atmosphere, and Biosphere!';
        } else if (quizScore >= 3) {
            scoreEmoji.textContent = '🌟';
            scoreHeadline.textContent = 'Awesome Job!';
            scoreMessage.textContent = `You scored ${quizScore} out of 5! You are really close to becoming a top scientist!`;
        } else {
            scoreEmoji.textContent = '🌱';
            scoreHeadline.textContent = 'Keep Growing!';
            scoreMessage.textContent = `You scored ${quizScore} out of 5. Read through the sections again to level up your knowledge!`;
        }
    }

    function resetQuiz() {
        currentQuestionIndex = 0;
        quizScore = 0;
        quizScreenScore.style.display = 'none';
        quizScreenScore.style.opacity = '0';
        quizScreenScore.style.transform = 'scale(0.95)';
        quizScreenQuestion.style.display = 'block';
        loadQuestion();
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener('click', resetQuiz);
    }

    // Initialize Quiz
    loadQuestion();


    /* ==========================================
       8. CERTIFICATE GENERATOR LOGIC
       ========================================== */
    const generateBtn = document.getElementById('generate-cert-btn');
    const pledgeInput = document.getElementById('pledge-name-input');
    const certModal = document.getElementById('certificate-modal');
    const certNameDisplay = document.getElementById('certificate-name-display');
    const closeCertBtn = document.getElementById('close-cert-btn');

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const userName = pledgeInput.value.trim();
            
            if (userName === '') {
                alert('Please type your name before signing the pledge! 😊');
                pledgeInput.focus();
                return;
            }

            // Display name on certificate
            certNameDisplay.textContent = userName;
            
            // Show modal popup
            certModal.classList.add('show');
        });
    }

    if (closeCertBtn) {
        closeCertBtn.addEventListener('click', () => {
            certModal.classList.remove('show');
            pledgeInput.value = ''; // Clean input
        });
    }

    // Close certificate modal when clicking background shadow
    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                certModal.classList.remove('show');
                pledgeInput.value = '';
            }
        });
    }

});
