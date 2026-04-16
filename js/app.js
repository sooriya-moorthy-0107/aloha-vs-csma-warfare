// UI Elements
const btnExecute = document.getElementById('btn-execute');
const btnPause = document.getElementById('btn-pause');
const btnReboot = document.getElementById('btn-reboot');

const sliderAgents = document.getElementById('slider-net-agents');
const readoutAgents = document.getElementById('readout-agents');

const sliderOverload = document.getElementById('slider-data-overload');
const readoutOverload = document.getElementById('readout-overload');

const valCollisions = document.getElementById('val-collisions');
const valActiveAgents = document.getElementById('val-active-agents');
const valSync = document.getElementById('val-sync');
const syncBar = document.getElementById('sync-bar');
const waveformContainer = document.getElementById('waveform');
const valBandwidth = document.getElementById('val-bandwidth');

// Simulation State
let isRunning = false;
let currentTick = 0;
let collisionCount = 321259;
let activeAgents = 16;
let syncRatio = 80;

// Chart Data Arrays
let ticksArray = [];
let stormArray = [];
let covenantArray = [];

// Simulation Loop reference
let simInterval = null;

// Initialize Waveform
const NUM_WAVE_BARS = 30;
for (let i = 0; i < NUM_WAVE_BARS; i++) {
    const bar = document.createElement('div');
    bar.className = 'waveform-bar';
    bar.style.height = `${Math.random() * 80 + 10}%`;
    waveformContainer.appendChild(bar);
}
const waveBars = document.querySelectorAll('.waveform-bar');

// Button Listeners
btnExecute.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        simInterval = setInterval(simulationTick, 50); // 20 updates per second
        btnExecute.style.borderColor = '#FF3333';
        btnPause.style.borderColor = '#555';
    }
});

btnPause.addEventListener('click', () => {
    if (isRunning) {
        isRunning = false;
        clearInterval(simInterval);
        btnPause.style.borderColor = '#FF3333';
        btnExecute.style.borderColor = '#555';
    }
});

btnReboot.addEventListener('click', () => {
    isRunning = false;
    clearInterval(simInterval);
    currentTick = 0;
    collisionCount = 0;
    ticksArray = [];
    stormArray = [];
    covenantArray = [];
    
    updateChart(ticksArray, stormArray, covenantArray);
    
    valCollisions.innerText = '0';
    if (valBandwidth) valBandwidth.innerText = '0';
    updateWaveform(true); // reset to minimal

    btnExecute.style.borderColor = '#D22B2B';
    btnPause.style.borderColor = '#D22B2B';
});

// Slider Listeners
sliderAgents.addEventListener('input', (e) => {
    readoutAgents.innerText = e.target.value;
});

sliderOverload.addEventListener('input', (e) => {
    readoutOverload.innerText = e.target.value;
});

// Core Simulation Logic
function MathUtils() {
    // Helper to generate noisy data
    this.noise = (base, variance) => Math.max(0, Math.min(100, base + (Math.random() * variance * 2 - variance)));
}
const math = new MathUtils();

function simulationTick() {
    currentTick++;
    ticksArray.push(currentTick);

    // Get input modifiers
    const netAgents = parseInt(sliderAgents.value);
    const overload = parseInt(sliderOverload.value);
    
    const stressFactor = (netAgents / 2500) + (overload / 5000); // 0.0 to 2.0
    
    // STORM SIGNAL (Pure ALOHA behavior) - erratic, drops heavy under stress
    let stormBase = 30 - (stressFactor * 10);
    if (stormBase < 5) stormBase = 5;
    const stormVal = math.noise(stormBase, 25 + stressFactor * 10); // Wild variance!
    stormArray.push(stormVal);

    // COVENANT PROTOCOL (CSMA/CD behavior) - stable, higher throughput
    let covBase = 85 - (stressFactor * 15);
    if (covBase < 40) covBase = 40;
    const covVal = math.noise(covBase, 5 + stressFactor * 5); // Smoother
    covenantArray.push(covVal);

    // Clean up arrays if they grow too large
    if (ticksArray.length > 800) {
        ticksArray.shift();
        stormArray.shift();
        covenantArray.shift();
    }

    // Update Live Data Panel
    // Collisions scale exponentially with agents for ALOHA
    const tickCollisions = Math.floor(Math.random() * (netAgents / 50)) + Math.floor(stressFactor * 5);
    collisionCount += tickCollisions;
    valCollisions.innerText = collisionCount.toLocaleString();

    // Active Agents fluctuates around the input limit (scaled down visually)
    activeAgents = Math.floor(netAgents / 50) + Math.floor(Math.random() * 10) - 5;
    if (activeAgents < 0) activeAgents = 0;
    valActiveAgents.innerText = activeAgents;

    // Sync Ratio (approx cov base)
    syncRatio = Math.floor(covBase + (Math.random() * 4 - 2));
    if (syncRatio > 100) syncRatio = 100;
    valSync.innerText = syncRatio;
    syncBar.style.width = `${syncRatio}%`;

    // Bandwidth Value
    const bwVal = Math.floor(40 + (stressFactor * 20) + (Math.random() * 10 - 5));
    if (valBandwidth) valBandwidth.innerText = Math.min(100, Math.max(0, bwVal));

    // Update Chart & Waveform
    updateChart(ticksArray, stormArray, covenantArray);
    updateWaveform();
}

function updateWaveform(reset = false) {
    waveBars.forEach(bar => {
        if (reset) {
            bar.style.height = '10%';
        } else {
            // Random bar height based on general activity but skewed upper
            const val = Math.random() * 80 + 20;
            bar.style.height = `${val}%`;
        }
    });
}
