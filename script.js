const svg = document.getElementById("sunflower-art");
const replayButton = document.getElementById("replay");

const NS = "http://www.w3.org/2000/svg";

function createSVG(tag, attributes = {}) {
  const element = document.createElementNS(NS, tag);

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });

  return element;
}

// Gradient definitions
function addGradients() {
  const defs = createSVG("defs");

  const petalGradient = createSVG("linearGradient", {
    id: "petalGradient",
    x1: "0%",
    y1: "0%",
    x2: "100%",
    y2: "100%",
  });

  [
    ["0%", "#FFF2A0"],
    ["50%", "#FFC928"],
    ["100%", "#D98208"],
  ].forEach(([offset, color]) => {
    petalGradient.appendChild(
      createSVG("stop", {
        offset,
        "stop-color": color,
      }),
    );
  });

  const centerGradient = createSVG("radialGradient", {
    id: "centerGradient",
  });

  [
    ["0%", "#A66A2B"],
    ["100%", "#321708"],
  ].forEach(([offset, color]) => {
    centerGradient.appendChild(
      createSVG("stop", {
        offset,
        "stop-color": color,
      }),
    );
  });

  defs.appendChild(petalGradient);
  defs.appendChild(centerGradient);
  svg.appendChild(defs);
}

// Create a sunflower
function createFlower(x, y, size, delay) {
  const group = createSVG("g", {
    transform: `translate(${x} ${y}) scale(${size})`,
  });

  // Stem
  const stem = createSVG("path", {
    d: "M0 0 Q-15 100 5 230",
    fill: "none",
    stroke: "#527C28",
    "stroke-width": 12,
    "stroke-linecap": "round",
    class: "stem",
  });

  group.appendChild(stem);

  // Leaves
  [-1, 1].forEach((direction, index) => {
    const leaf = createSVG("path", {
      d: `M0 ${110 + index * 55}
                Q${direction * 75} ${65 + index * 55}
                ${direction * 100} ${125 + index * 55}
                Q${direction * 35} ${160 + index * 55}
                0 ${110 + index * 55}`,
      fill: "#527C28",
      stroke: "#89A846",
      "stroke-width": 2,
      class: "leaf",
    });

    group.appendChild(leaf);
  });

  // Petals

  // Create 24 petals around the flower center
  for (let i = 0; i < 24; i++) {
    const angle = (i * 360) / 24;

    const petal = createSVG("ellipse", {
      cx: 0,
      cy: -65,
      rx: 15,
      ry: 55,
      fill: "url(#petalGradient)",
      stroke: "#C57B12",
      "stroke-width": 1.5,
      transform: `rotate(${angle} 0 0)`,
      class: "petal",
      style: `animation-delay: ${delay + i * 0.035}s`,
    });

    group.appendChild(petal);
  }

  // Flower center
  const center = createSVG("circle", {
    cx: 0,
    cy: 0,
    r: 42,
    fill: "url(#centerGradient)",
    stroke: "#D69A37",
    "stroke-width": 3,
    class: "center",
  });

  group.appendChild(center);

  // Seed details
  for (let i = 0; i < 55; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * 35;

    const seed = createSVG("circle", {
      cx: Math.cos(angle) * radius,
      cy: Math.sin(angle) * radius,
      r: 1.8,
      fill: "#E4AE52",
      opacity: 0.8,
    });

    group.appendChild(seed);
  }

  svg.appendChild(group);
}


function createParticles() {
  for (let i = 0; i < 45; i++) {
    const particle = createSVG("circle", {
      cx: Math.random() * 900,
      cy: Math.random() * 650,
      r: Math.random() * 2.5 + 1,
      fill: "#FFD76A",
      class: "sparkle",
      style: `animation-delay: ${Math.random() * 4}s`,
    });

    svg.appendChild(particle);
  }
}

// Build artwork
function buildArtwork() {
  svg.innerHTML = "";
  addGradients();

  // x, y, size, animation delay
  createFlower(450, 220, 1.25, 0);
  createFlower(230, 310, 0.85, 0.5);
  createFlower(680, 320, 0.85, 0.8);
  createParticles();
}

// Replay animation
replayButton.addEventListener("click", buildArtwork);

buildArtwork();

// Welcome voice message
const welcomeButton = document.getElementById("welcome-voice");

const welcomeMessage =
    "Hello! Welcome to a little world of sunshine. " +
    "May your days be filled with happiness, laughter, " +
    "and beautiful moments. Happy New Year!";

function playWelcomeMessage() {
    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(welcomeMessage);

    message.lang = "en-IN";
    message.rate = 0.85;
    message.pitch = 1.15;
    message.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find(voice =>
        /female|samantha|victoria|zira/i.test(voice.name)
    );

    if (femaleVoice) {
        message.voice = femaleVoice;
    }

    window.speechSynthesis.speak(message);
}

// Play when the visitor clicks
welcomeButton.addEventListener("click", playWelcomeMessage);

// Try playing automatically when the website opens
window.addEventListener("load", () => {
    setTimeout(playWelcomeMessage, 1200);
});