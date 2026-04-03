/**
 * Episodic Memory Task
 * Logic for Encoding and Testing (Where -> What -> When)
 */

document.addEventListener('DOMContentLoaded', () => {
    const app = {
        state: {
            phase: 'start', // start, encoding, testing, result
            currentSubPhase: 0,
            trials: [],
            currentQuestionIndex: 0,
            responses: [],
            score: 0,
            totalQuestions: 0,
            selectedOption: 1,
            opt2WhatSelected: [],
            opt2MatchStep: 0
        },

        configs: {
            ep5: {
                environments: [
                    { id: '1_hall', name: '현장 복도', bg: 'assets/ep8/where/1_hall.png', objIds: ['1_hall_police_re'], removeBg: 'assets/ep8/where/1_hall.png' },
                    { id: '2_parkingLot', name: '건물 주차장', bg: 'assets/ep8/where/2_parkingLot.png', objIds: ['2_parkingLot_Manhole', '2_parkingLot_Car', '2_parkingLot_Sign'], removeBg: 'assets/ep8/where/2_parkingLot.png' },
                    { id: '2_car', name: '주차된 차 안', bg: 'assets/ep8/where/2_parkingLot_Car.png', objIds: ['2_car_booster', '2_car_remoteController'], removeBg: 'assets/ep8/where/2_parkingLot_Car.png' },
                    { id: '3_breeding_entrance', name: '사육실 건물 입구', bg: 'assets/ep8/where/3_turker_breedingRoom.png', objIds: ['3_turkerBreedingRoomFloor'], removeBg: 'assets/ep8/where/3_turker_breedingRoom.png' },
                    { id: '4_chemistry', name: '실험실 건물 - 화학실', bg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', objIds: ['4_money'], removeBg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png' },
                    { id: '5_dogRoom', name: '실험실 건물 - Dog Room', bg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png', objIds: ['5_dog'], removeBg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png' },
                    { id: '7_bossRoom', name: '본관 - 사장실', bg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png', objIds: ['7_gun', '7_amulet'], removeBg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png' }
                ],
                backgroundOptions: [
                    { id: '1_hall', img: 'assets/ep8/where/1_hall.png', isVisited: true },
                    { id: '2_parkingLot', img: 'assets/ep8/where/2_parkingLot.png', isVisited: true },
                    { id: '8_inside', img: 'assets/ep8/where/8_turker_breedingRoom_distractor.png', isVisited: false },
                    { id: '4_chemistry', img: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', isVisited: true }
                ],
                objects: [
                    { id: '1_hall_police_re', name: '경찰 로봇', img: 'assets/ep8/what/3d_object/remove_bg/1_hall_police_re.png', isCorrect: true },
                    { id: '2_parkingLot_Manhole', name: '맨홀', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Manhole.png', isCorrect: true },
                    { id: '2_parkingLot_Car', name: '사이버 자동차', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Car.png', isCorrect: true },
                    { id: '2_car_remoteController', name: '리모컨', img: 'assets/ep8/what/3d_object/remove_bg/2_car_remoteController.png', isCorrect: true },
                    { id: '3_turkerBreedingRoomFloor', name: '층수 표지판', img: 'assets/ep8/what/3d_object/remove_bg/3_turkerBreedingRoomFloor.png', isCorrect: true },
                    { id: '4_money', name: '돈뭉치', img: 'assets/ep8/what/3d_object/remove_bg/4_turker_experimentalRoom_1_chemistry_money.png', isCorrect: true },
                    { id: '5_dog', name: '로봇 개', img: 'assets/ep8/what/3d_object/remove_bg/5_turker_experimentalRoom_2_dogRoom_dog.png', isCorrect: true },
                    { id: '7_gun', name: '권총', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_gun.png', isCorrect: true },
                    { id: '2_car_booster', name: '부스터 버튼', img: 'assets/ep8/what/3d_object/remove_bg/2_car_booster.png', isCorrect: true },
                    { id: '7_amulet', name: '부적', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_amulet.png', isCorrect: true },
                    { id: '2_parkingLot_Sign', name: '주차 표지판', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Sign.png', isCorrect: true },
                    { id: 'id_card_distractor', name: '출입증', img: 'assets/ep8/what/3d_object/remove_bg/id_card_distractor.png', isCorrect: false }
                ],
                questionFlow: ['where', 'what', 'when']
            },
            ep8: {
                environments: [
                    { id: 't1', name: '전갈 장소', bg: 'assets/training/1_scorpion_training_re.png', objId: 'scorpion', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/1_scorpion_remove_re.jpg' },
                    { id: 't2', name: '나뭇가지 장소', bg: 'assets/training/2_branch_training.png', objId: 'branch', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/2_branch_remove_re.jpg' },
                    { id: 't3', name: '나침반 장소', bg: 'assets/training/3_compass_training.png', objId: 'compass', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/3_compass_remove_re.jpg' },
                    { id: 't4', name: '뱀 장소', bg: 'assets/training/4_snake_training.png', objId: 'snake', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/4_snake_remove_re.jpg' },
                    { id: 't5', name: '우물 장소', bg: 'assets/training/5_well_training_re.png', objId: 'well', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/5_well_remove_re.jpg' },
                    { id: 't6', name: '선인장 장소', bg: 'assets/training/6_cactus_training.png', objId: 'cactus', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/6_cactus_remove_re.jpg' },
                    { id: 't7', name: '항아리 장소', bg: 'assets/training/7_vase_training.png', objId: 'vase', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/7_vase_remove_re.jpg' }
                ],
                backgroundOptions: [
                    { id: 'bg1', img: 'assets/backgrounds/1_bg.png', isVisited: true },
                    { id: 'bg2', img: 'assets/backgrounds/2_bg.png', isVisited: true },
                    { id: 'bg3', img: 'assets/backgrounds/3_bg.png', isVisited: true },
                    { id: 'bg4', img: 'assets/backgrounds/4_bg.png', isVisited: false }
                ],
                objects: [
                    { id: 'scorpion', name: '전갈', img: 'assets/objects/remove_bg/scorpion.png', isCorrect: true },
                    { id: 'branch', name: '나뭇가지', img: 'assets/objects/remove_bg/branch.png', isCorrect: true },
                    { id: 'compass', name: '나침반', img: 'assets/objects/remove_bg/compass.png', isCorrect: true },
                    { id: 'snake', name: '뱀', img: 'assets/objects/remove_bg/snake.png', isCorrect: true },
                    { id: 'well', name: '우물', img: 'assets/objects/remove_bg/well.png', isCorrect: true },
                    { id: 'cactus', name: '선인장', img: 'assets/objects/remove_bg/cactus.png', isCorrect: true },
                    { id: 'vase', name: '항아리', img: 'assets/objects/remove_bg/vase.png', isCorrect: true },
                    { id: 'backpack', name: '배낭', img: 'assets/objects/remove_bg/backpack.png', isCorrect: false },
                    { id: 'binoculars', name: '망원경', img: 'assets/objects/remove_bg/binoculars.png', isCorrect: false },
                    { id: 'map', name: '지도', img: 'assets/objects/remove_bg/map.png', isCorrect: false }
                ],
                questionFlow: ['where', 'what', 'when']
            }
        },
        config: {},

        init() {
            this.screenContainer = document.getElementById('screen-container');
            this.nextBtn = document.getElementById('next-btn');
            this.progressBar = document.getElementById('progress-bar');
            this.taskTitle = document.getElementById('task-title');

            this.nextBtn.addEventListener('click', () => this.handleNext());
            this.renderStartScreen();
        },

        renderStartScreen() {
            this.state.phase = 'start';
            this.screenContainer.innerHTML = `
                <div class="start-screen fade-in">
                    <h1 class="start-title">에피소드 기억 훈련</h1>
                    <p class="instruction-text">방문하는 장소와 그곳에 있는 물건들을 잘 기억해 보세요.</p>
                    <button id="start-btn" class="primary-btn">시작하기</button>
                </div>
            `;
            document.getElementById('start-btn').addEventListener('click', () => {
                this.renderEpisodeSelect();
            });
        },

        renderEpisodeSelect() {
            this.state.phase = 'episode-selection';
            this.updateProgress(25);
            this.taskTitle.innerText = "에피소드 선택";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text" style="font-size: 2rem; margin-bottom: 40px;">플레이할 에피소드를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card episode-card" id="ep-5">
                            <div class="episode-icon">5</div>
                            <h3>에피소드 5</h3>
                            <p>새로운 장소와 물건들</p>
                        </div>
                        <div class="option-card episode-card" id="ep-8">
                            <div class="episode-icon">8</div>
                            <h3>에피소드 8</h3>
                            <p>기본 훈련 (전갈, 선인장 등)</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('ep-5').addEventListener('click', () => {
                this.setupTask('ep5');
                this.renderOptionSelect();
            });

            document.getElementById('ep-8').addEventListener('click', () => {
                this.setupTask('ep8');
                this.renderOptionSelect();
            });
        },

        setupTask(episodeKey) {
            this.config = this.configs[episodeKey];
            // Task is now fixed based on the selected episode
            this.state.trials = this.config.environments.map((env, index) => {
                const targetObjs = env.objIds 
                    ? this.config.objects.filter(o => env.objIds.includes(o.id))
                    : [this.config.objects.find(o => o.id === env.objId)];
                
                return {
                    env: env,
                    obj: targetObjs[0], // Primary object
                    objs: targetObjs,   // All discovered objects
                    visitOrder: index + 1
                };
            });
            
            this.state.totalQuestions = this.config.questionFlow.length;
            this.state.score = 0;
            this.state.currentQuestionIndex = 0;
            this.state.q1Attempts = 0; 
            this.state.q2Attempts = 0; 
            this.state.q2Selected = [];
            this.state.q2MatchStep = 0;
            this.state.q2MatchStepAttempts = 0;
            this.state.opt2MatchStep = 0;
            this.state.opt2WhatAttempts = 0;
            this.state.opt2WhereStepAttempts = 0;
            this.state.opt2WhereSelected = [];
            this.state.whenStep = 0;
            this.state.whenAttempts = 0; // Track attempts for Question 3
            this.state.correctWhenIds = [];
            this.state.q2MatchOrder = [];
            this.state.opt2MatchOrder = [];
        },

        updateProgress(percent) {
            this.progressBar.style.width = `${percent}%`;
        },

        // --- CUSTOM MODAL SYSTEM ---
        showCustomModal(config) {
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay fade-in';
            
            const isWide = (config.img || (config.images && config.images.length > 0));
            
            let imageContent = '';
            if (config.img) {
                imageContent = `<img src="${config.img}" class="modal-img" style="${config.img.includes('training') ? 'height: 400px;' : ''}">`;
            } else if (config.images && config.images.length > 0) {
                imageContent = `
                    <div class="modal-img-grid">
                        ${config.images.map(img => `
                            <div class="modal-grid-item">
                                <img src="${img.path}">
                                <span>${img.name}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            }

            overlay.innerHTML = `
                <div class="modal-content" style="${isWide ? 'max-width: 800px;' : 'max-width: 500px;'}">
                    <h2 class="modal-title">${config.title}</h2>
                    ${imageContent}
                    <button class="modal-btn">${config.btnText}</button>
                </div>
            `;
            document.body.appendChild(overlay);

            overlay.querySelector('.modal-btn').addEventListener('click', () => {
                overlay.remove();
                if (config.callback) config.callback();
            });
        },

        // --- ENCODING PHASE ---
        startEncoding() {
            this.state.phase = 'encoding';
            this.state.currentSubPhase = 0;
            this.showEncodingStep();
        },

        showEncodingStep() {
            const trial = this.state.trials[this.state.currentSubPhase];
            if (!trial) {
                this.renderOptionSelect();
                return;
            }

            this.updateProgress((this.state.currentSubPhase / this.state.trials.length) * 50);
            this.taskTitle.innerText = `${trial.visitOrder}번째 장소: ${trial.env.name}`;

            this.screenContainer.innerHTML = `
                <div class="encoding-screen fade-in">
                    <div class="place-display" style="
                        width: 900px; height: 500px; 
                        background-image: url('${trial.env.bg}');
                        background-size: cover;
                        background-position: center;
                        border-radius: 24px;
                        box-shadow: 0 15px 35px rgba(0,0,0,0.4);
                        position: relative;
                        overflow: hidden;
                        border: 2px solid rgba(255,255,255,0.1);
                    ">
                        <!-- Object Discovery Overlay -->
                        <div class="object-discovery-container slide-up">
                            ${trial.objs.map(obj => `
                                <div class="object-discovery-card-mini">
                                    <div class="obj-thumbnail-mini">
                                        <img src="${obj.img}" alt="${obj.name}">
                                    </div>
                                    <div class="obj-info-mini">
                                        <span class="label">발견</span>
                                        <h3 class="obj-name-mini">${obj.name}</h3>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            this.nextBtn.classList.remove('hidden');
            this.nextBtn.innerText = this.state.currentSubPhase === this.state.trials.length - 1 ? "방문 완료" : "다음 장소로";
        },

        renderOptionSelect() {
            this.state.phase = 'option-selection';
            this.updateProgress(50);
            this.taskTitle.innerText = "훈련 설정";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text">질문 순서를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card" id="opt-1">
                            <h3>옵션 1</h3>
                            <p>장소 ➜ 사물 ➜ 시간</p>
                        </div>
                        <div class="option-card" id="opt-2">
                            <h3>옵션 2</h3>
                            <p>사물 ➜ 장소 ➜ 시간</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('opt-1').addEventListener('click', () => {
                this.state.selectedOption = 1;
                this.config.questionFlow = ['where', 'what', 'when'];
                // Create shuffled order for Q2
                this.state.q2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                this.startTesting();
            });

            document.getElementById('opt-2').addEventListener('click', () => {
                this.state.selectedOption = 2;
                this.config.questionFlow = ['what', 'where', 'when'];
                // Create shuffled order for Opt 2 Q2
                this.state.opt2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                this.startTesting();
            });
        },

        getEnvPosition(id) {
            // Simplified since we now have separate background files
            return 'center';
        },

        // --- TESTING PHASE ---
        startTesting() {
            this.state.phase = 'testing';
            this.state.currentQuestionIndex = 0;
            this.showQuestion();
        },

        showQuestion() {
            const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
            this.updateProgress(50 + (this.state.currentQuestionIndex / this.state.totalQuestions) * 50);
            
            if (this.state.selectedOption === 2) {
                if (questionType === 'what') this.renderOpt2What();
                else if (questionType === 'where') this.renderOpt2Where();
                else if (questionType === 'when') this.renderWhenQuestion();
                return;
            }

            if (questionType === 'where') this.renderWhereQuestion();
            else if (questionType === 'what') this.renderWhatQuestion();
            else if (questionType === 'when') this.renderWhenQuestion();
            else this.showResults();
        },

        // --- OPTION 2 SPECIFIC QUESTIONS ---
        renderOpt2What() {
            this.taskTitle.innerText = "질문 1: 사물 기억 (전체 발견)";
            this.state.opt2WhatSelected = [];

            // Shuffle ALL objects in this episode including distractors
            const shuffledObjects = [...this.config.objects].sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">오늘 수사 현장에서 보았던 물건을 모두 고르세요</h2>
                    <div class="objects-container" style="margin-top: 20px;">
                        ${shuffledObjects.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhatSelected.includes(id)) {
                        this.state.opt2WhatSelected = this.state.opt2WhatSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhatSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhatSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhatAnswer() {
            // Only Correct items should be selected
            const correctIds = this.config.objects.filter(o => o.isCorrect).map(o => o.id);
            const isCorrect = this.state.opt2WhatSelected.length === correctIds.length && 
                              this.state.opt2WhatSelected.every(id => correctIds.includes(id));
            if (isCorrect) {
                this.state.score++;
                this.showCustomModal({
                    title: "모두 정확하게 찾으셨어요!",
                    btnText: "다음 질문으로",
                    callback: () => {
                        this.state.currentQuestionIndex++;
                        this.showQuestion();
                    }
                });
            } else {
                this.state.opt2WhatAttempts++;
                if (this.state.opt2WhatAttempts < 5) {
                    this.showCustomModal({
                        title: "아직 찾지 못한 물건이 있어요",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure popup with all 7 correct objects
                    this.showCustomModal({
                        title: "오늘 발견한 물건들은 다음과 같아요",
                        images: this.config.objects.filter(obj => obj.isCorrect).map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: "확인",
                        callback: () => {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    });
                }
            }
        },

        renderOpt2Where() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.opt2WhereSelected = [];
            
            const bgPath = trial.env.removeBg;
            
            this.taskTitle.innerText = `질문 2: 장소-사물 매칭 (${step + 1}/7)`;

            // Filter for correct objects only and shuffle
            const correctObjects = this.config.objects.filter(obj => obj.isCorrect);
            const shuffledOptions = [...correctObjects].sort(() => Math.random() - 0.5);
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">해당 장소에 있었던 물체는 무엇인가요?</h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container single-row">
                        ${shuffledOptions.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhereSelected.includes(id)) {
                        this.state.opt2WhereSelected = this.state.opt2WhereSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhereSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhereSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhereAnswer() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            
            // Handle multiple objects (same logic as Ep5 Opt 1 Q2)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            const isCorrect = this.state.opt2WhereSelected.length === correctIds.length && 
                              correctIds.every(id => this.state.opt2WhereSelected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.opt2WhereStepAttempts = 0;
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: step < 6 ? "다음 장소로" : "다음 질문으로",
                    callback: () => {
                        if (step < 6) {
                            this.state.opt2MatchStep++;
                            this.renderOpt2Where();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.opt2WhereStepAttempts++;
                if (this.state.opt2WhereStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show training image
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        img: trial.env.bg,
                        btnText: step < 6 ? "다음 장소로" : "확인",
                        callback: () => {
                            this.state.opt2WhereStepAttempts = 0;
                            if (step < 6) {
                                this.state.opt2MatchStep++;
                                this.renderOpt2Where();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderWhereQuestion() {
            this.taskTitle.innerText = "질문 1: 장소 기억";
            const options = this.config.backgroundOptions;
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">이 중에서 오늘 가지 않은 곳은 어디일까요?</h2>
                    <div class="place-strip">
                        ${options.map(bg => `
                            <div class="place-card" data-id="${bg.id}" style="
                                background-image: url('${bg.img}');
                            "></div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.screenContainer.querySelectorAll('.place-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const selectedBg = options.find(o => o.id === selectedId);
                    const isCorrect = !selectedBg.isVisited;
                    
                    if (isCorrect) {
                        this.state.score++;
                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 질문으로",
                            callback: () => {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        });
                    } else {
                        this.state.q1Attempts++;
                        // Directly show modal without 'X' feedback as requested
                        if (this.state.q1Attempts < 5) {
                            // Retry popup
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도",
                                callback: () => { /* Just close and allow retry */ }
                            });
                        } else {
                            // Final failure popup
                            const correctOption = options.find(o => !o.isVisited);
                            this.showCustomModal({
                                title: "오늘은 다음 장소에 방문하지 않았어요",
                                img: correctOption.img,
                                btnText: "확인",
                                callback: () => {
                                    // Move to next question after failing 5 times
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        }
                    }
                });
            });
        },

        renderWhatQuestion() {
            const step = this.state.q2MatchStep;
            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.q2Selected = [];
            this.taskTitle.innerText = `질문 2: 사물 기억 (${step + 1}/7)`;
            
            const bgPath = trial.env.removeBg;

            // Only show correct objects for matching (exclude distractors like ID card)
            const correctObjects = this.config.objects.filter(obj => obj.isCorrect);
            const shuffledOptions = [...correctObjects].sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">해당 장소에 있었던 물체는 무엇인가요?</h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container">
                        ${shuffledOptions.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.q2Selected.includes(id)) {
                        this.state.q2Selected = this.state.q2Selected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.q2Selected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.q2Selected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkWhatMatchAnswer() {
            const step = this.state.q2MatchStep;
            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];

            // Define correct IDs from truth (objIds or old objId)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            // Check if exactly all correct items are selected (ignoring order)
            const isCorrect = this.state.q2Selected.length === correctIds.length && 
                              correctIds.every(id => this.state.q2Selected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.q2MatchStepAttempts = 0;
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: step < 6 ? "다음 장소로" : "다음 질문으로",
                    callback: () => {
                        if (step < 6) {
                            this.state.q2MatchStep++;
                            this.renderWhatQuestion();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.q2MatchStepAttempts++;
                if (this.state.q2MatchStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show training image
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        img: trial.env.bg,
                        btnText: step < 6 ? "다음 장소로" : "확인",
                        callback: () => {
                            this.state.q2MatchStepAttempts = 0;
                            if (step < 6) {
                                this.state.q2MatchStep++;
                                this.renderWhatQuestion();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderWhenQuestion() {
            const ordinals = ["첫 번째", "두 번째", "세 번째", "네 번째", "다섯 번째", "여섯 번째", "일곱 번째"];
            const currentOrdinal = ordinals[this.state.whenStep];
            
            this.taskTitle.innerText = `질문 3: 시간 기억 (${this.state.whenStep + 1}/7)`;
            
            // Filter out already correctly selected locations
            const availableTrials = this.state.trials.filter(t => !this.state.correctWhenIds.includes(t.env.id));
            const shuffledOptions = [...availableTrials].sort(() => Math.random() - 0.5);

            // Generate History HTML
            const historyHtml = this.state.correctWhenIds.map((id, index) => {
                const trial = this.state.trials.find(t => t.env.id === id);
                return `
                    <div class="history-item">
                        <div class="history-card" style="background-image: url('${trial.env.bg}');"></div>
                        <span class="history-label">${ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    ${this.state.correctWhenIds.length > 0 ? `
                        <div class="history-strip">
                            ${historyHtml}
                        </div>
                    ` : ''}
                    <h2 class="question-text">${currentOrdinal} 방문했던 장소는 어디인가요?</h2>
                    <p class="instruction-text">아래 장소 중 순서에 맞는 곳을 선택하세요.</p>
                    <div class="place-strip">
                        ${shuffledOptions.map(t => `
                            <div class="place-card" data-id="${t.env.id}" style="
                                background-image: url('${t.env.bg}');
                            "></div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            const cards = this.screenContainer.querySelectorAll('.place-card');
            cards.forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const correctId = this.state.trials[this.state.whenStep].env.id;

                    if (selectedId === correctId) {
                        this.state.score++; 
                        this.state.correctWhenIds.push(selectedId);
                        this.state.whenStep++;
                        this.state.whenAttempts = 0; // Reset for next step

                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 순서 고르기",
                            callback: () => {
                                if (this.state.whenStep < 7) {
                                    this.renderWhenQuestion();
                                } else {
                                    this.showResults();
                                }
                            }
                        });
                    } else {
                        this.state.whenAttempts++;
                        // Directly show modal without 'X' feedback for consistency with Q1/Q2
                        if (this.state.whenAttempts < 5) {
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도",
                                callback: () => { /* Ready for retry */ }
                            });
                        } else {
                            // 5 failed attempts - reveal answer
                            const correctCard = Array.from(cards).find(c => c.dataset.id === correctId);
                            if (correctCard) correctCard.classList.add('correct-highlight');

                            this.showCustomModal({
                                title: "이번 순서의 정답은 여기였어요",
                                img: this.state.trials[this.state.whenStep].env.bg,
                                btnText: "확인",
                                callback: () => {
                                    this.state.correctWhenIds.push(correctId);
                                    this.state.whenStep++;
                                    this.state.whenAttempts = 0; // Reset

                                    if (this.state.whenStep < 7) {
                                        this.renderWhenQuestion();
                                    } else {
                                        this.showResults();
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },

        handleAnswer(isCorrect) {
            if (isCorrect) {
                this.state.score++;
                this.showFeedback(true);
            } else {
                this.showFeedback(false);
            }
        },

        showFeedback(isCorrect, callback) {
            const feedbackOverlay = document.createElement('div');
            feedbackOverlay.className = `feedback-overlay fade-in ${isCorrect ? 'correct' : 'incorrect'}`;
            feedbackOverlay.innerHTML = isCorrect ? '<span>✓</span>' : '<span>✗</span>';
            document.body.appendChild(feedbackOverlay);

            setTimeout(() => {
                feedbackOverlay.remove();
                if (callback) {
                    callback();
                } else {
                    this.state.currentQuestionIndex++;
                    if (this.state.currentQuestionIndex < this.state.totalQuestions) {
                        this.showQuestion();
                    } else {
                        this.showResults();
                    }
                }
            }, 1000);
        },

        showResults() {
            this.updateProgress(100);
            this.taskTitle.innerText = "훈련 완료";
            this.screenContainer.innerHTML = `
                <div class="start-screen fade-in">
                    <h1 class="start-title" style="font-size: 2.5rem; margin-bottom: 40px; color: white; -webkit-text-fill-color: white; background: none;">오늘 하루를 다 기억해냈다!</h1>
                    <div style="font-size: 1.2rem; color: var(--text-dim); margin-bottom: 50px;">
                        축하합니다! 모든 에피소드 기억 훈련 단계를 성공적으로 마쳤습니다.
                    </div>
                    <button id="end-btn" class="primary-btn">훈련 종료</button>
                </div>
            `;
            document.getElementById('end-btn').addEventListener('click', () => {
                alert("훈련이 종료되었습니다. 수고하셨습니다!");
                location.reload(); // Reset for next session or could be redirected
            });
        },

        handleNext() {
            if (this.state.phase === 'encoding') {
                this.state.currentSubPhase++;
                this.showEncodingStep();
            } else if (this.state.phase === 'testing') {
                const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
                if (questionType === 'what') {
                    if (this.state.selectedOption === 1) {
                        this.checkWhatMatchAnswer();
                    } else if (this.state.selectedOption === 2) {
                        this.checkOpt2WhatAnswer();
                    }
                } else if (questionType === 'where' && this.state.selectedOption === 2) {
                    this.checkOpt2WhereAnswer();
                }
            }
        }
    };

    // Add CSS for feedback overlay dynamically
    const style = document.createElement('style');
    style.textContent = `
        .feedback-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            display: flex; justify-content: center; align-items: center;
            z-index: 1000; font-size: 10rem; pointer-events: none;
        }
        .feedback-overlay.correct { color: var(--success-color); background: rgba(16, 185, 129, 0.1); }
        .feedback-overlay.incorrect { color: var(--error-color); background: rgba(239, 68, 68, 0.1); }
    `;
    document.head.appendChild(style);

    app.init();
});
