const questions = [
    {
        text: "You're starting a new project. What's your first instinct?",
        options: [
            { text: "Strip everything back to essentials", type: "minimalist" },
            { text: "Mood board explosion — more is more", type: "maximalist" },
            { text: "Raw materials, exposed structure, no polish", type: "brutalist" },
            { text: "Break every convention and see what happens", type: "experimentalist" }
        ]
    },
    {
        text: "Pick a color palette:",
        options: [
            { text: "Black, white, and one accent color", type: "minimalist" },
            { text: "All of them. At once. Clashing encouraged.", type: "maximalist" },
            { text: "Concrete grey, rust, and matte black", type: "brutalist" },
            { text: "Whatever creates the most unexpected reaction", type: "experimentalist" }
        ]
    },
    {
        text: "A client says 'make it pop.' You…",
        options: [
            { text: "Add white space — let the design breathe", type: "minimalist" },
            { text: "Turn everything up to 11", type: "maximalist" },
            { text: "Make the text bigger and heavier", type: "brutalist" },
            { text: "Add an interactive element nobody expected", type: "experimentalist" }
        ]
    },
    {
        text: "Your ideal workspace looks like:",
        options: [
            { text: "Clean desk, one plant, nothing extra", type: "minimalist" },
            { text: "Covered in prints, samples, and inspiration", type: "maximalist" },
            { text: "Concrete floors, industrial shelving, bare bulbs", type: "brutalist" },
            { text: "A mad scientist's lab full of prototypes", type: "experimentalist" }
        ]
    },
    {
        text: "Which font speaks to you?",
        options: [
            { text: "Helvetica — timeless, clean, universal", type: "minimalist" },
            { text: "A decorative serif with all the flourishes", type: "maximalist" },
            { text: "A chunky monospace, unapologetically bold", type: "brutalist" },
            { text: "One I designed myself (or heavily modified)", type: "experimentalist" }
        ]
    },
    {
        text: "How do you handle negative space?",
        options: [
            { text: "It IS the design", type: "minimalist" },
            { text: "Fill it. Every pixel has potential.", type: "maximalist" },
            { text: "Leave it raw and intentional", type: "brutalist" },
            { text: "Distort it, layer it, make it do something new", type: "experimentalist" }
        ]
    },
    {
        text: "Your design hero is someone who:",
        options: [
            { text: "Proved that less really is more", type: "minimalist" },
            { text: "Made every surface a canvas for expression", type: "maximalist" },
            { text: "Refused to compromise on honest materials", type: "brutalist" },
            { text: "Invented entirely new ways to communicate", type: "experimentalist" }
        ]
    },
    {
        text: "You're designing a poster. You start with:",
        options: [
            { text: "A grid and careful type hierarchy", type: "minimalist" },
            { text: "Layering textures, images, and type freely", type: "maximalist" },
            { text: "One massive word that dominates the page", type: "brutalist" },
            { text: "Generative code or an unconventional tool", type: "experimentalist" }
        ]
    },
    {
        text: "What's your biggest design pet peeve?",
        options: [
            { text: "Clutter and unnecessary decoration", type: "minimalist" },
            { text: "Boring, safe, 'corporate' design", type: "maximalist" },
            { text: "Fake textures and dishonest materials", type: "brutalist" },
            { text: "Following trends instead of inventing them", type: "experimentalist" }
        ]
    },
    {
        text: "How should great design make people feel?",
        options: [
            { text: "Calm, focused, and clear", type: "minimalist" },
            { text: "Excited, energized, and delighted", type: "maximalist" },
            { text: "Confronted with raw, honest truth", type: "brutalist" },
            { text: "Surprised and seeing the world differently", type: "experimentalist" }
        ]
    }
];

const results = {
    minimalist: {
        title: "The Minimalist",
        icon: "◯",
        color: "#00ced1",
        description: "You believe in the power of restraint. Every element earns its place, and white space is your secret weapon. You know that simplicity is the ultimate sophistication — not because it's easy, but because it takes discipline to strip away everything that doesn't matter.",
        traits: ["Intentional", "Refined", "Disciplined", "Clear-eyed"]
    },
    maximalist: {
        title: "The Maximalist",
        icon: "✦",
        color: "#e84393",
        description: "More is more, and you own it. You layer, collage, and saturate until every surface tells a story. Your work is rich, expressive, and unapologetically bold. Where others see excess, you see opportunity for joy and meaning.",
        traits: ["Expressive", "Fearless", "Layered", "Joyful"]
    },
    brutalist: {
        title: "The Brutalist",
        icon: "■",
        color: "#ff6b35",
        description: "You don't do polish — you do honesty. Your designs are raw, direct, and structurally exposed. Function dictates form, materials speak for themselves, and you'd rather be confrontational than decorative. Your work has weight.",
        traits: ["Raw", "Honest", "Structural", "Uncompromising"]
    },
    experimentalist: {
        title: "The Experimentalist",
        icon: "◈",
        color: "#f7c948",
        description: "Rules exist so you can break them thoughtfully. You're drawn to the edge of what's possible — new tools, new processes, new ways of seeing. Your work surprises people, including yourself. You don't follow trends, you invent them.",
        traits: ["Inventive", "Boundary-pushing", "Curious", "Visionary"]
    }
};

const traitColors = {
    minimalist: ["#00ced1", "#0fb9b1", "#2bcbba", "#26de81"],
    maximalist: ["#e84393", "#fd79a8", "#a55eea", "#8854d0"],
    brutalist: ["#ff6b35", "#ff793f", "#e17055", "#d35400"],
    experimentalist: ["#f7c948", "#ffd32a", "#ffb142", "#ff9f1a"]
};

let currentQuestion = 0;
let scores = { minimalist: 0, maximalist: 0, brutalist: 0, experimentalist: 0 };

const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const currentQSpan = document.getElementById("current-q");
const progressFill = document.getElementById("progress-fill");

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    screen.classList.add("active");
}

function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadQuestion() {
    const q = questions[currentQuestion];
    questionText.textContent = q.text;
    currentQSpan.textContent = currentQuestion + 1;
    progressFill.style.width = ((currentQuestion) / questions.length) * 100 + "%";

    optionsContainer.innerHTML = "";
    const shuffledOptions = shuffleArray(q.options);
    shuffledOptions.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = option.text;
        btn.addEventListener("click", () => selectOption(option.type, btn));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(type, btn) {
    document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");

    scores[type]++;

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 350);
}

function showResult() {
    progressFill.style.width = "100%";

    const winner = Object.entries(scores).reduce((a, b) => a[1] >= b[1] ? a : b)[0];
    const result = results[winner];
    const colors = traitColors[winner];

    document.getElementById("result-title").textContent = result.title;
    document.getElementById("result-title").style.background =
        `linear-gradient(135deg, ${result.color}, ${colors[1]})`;
    document.getElementById("result-title").style.webkitBackgroundClip = "text";
    document.getElementById("result-title").style.webkitTextFillColor = "transparent";
    document.getElementById("result-title").style.backgroundClip = "text";
    document.getElementById("result-icon").textContent = result.icon;
    document.getElementById("result-icon").style.color = result.color;
    document.getElementById("result-description").textContent = result.description;

    const traitsContainer = document.getElementById("result-traits");
    traitsContainer.innerHTML = "";
    result.traits.forEach((trait, i) => {
        const tag = document.createElement("span");
        tag.className = "trait-tag";
        tag.textContent = trait;
        tag.style.background = colors[i % colors.length];
        traitsContainer.appendChild(tag);
    });

    showScreen(resultScreen);
}

function resetQuiz() {
    currentQuestion = 0;
    scores = { minimalist: 0, maximalist: 0, brutalist: 0, experimentalist: 0 };
    showScreen(startScreen);
}

startBtn.addEventListener("click", () => {
    showScreen(questionScreen);
    loadQuestion();
});

restartBtn.addEventListener("click", resetQuiz);
