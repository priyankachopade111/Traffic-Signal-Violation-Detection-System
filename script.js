// 1. Login Function
function doLogin() {
    let user = document.getElementById('username').value.trim();
    let pass = document.getElementById('pass').value.trim();
    if (user === "Traffic signal" && pass === "PRN") {
        document.getElementById('login-overlay').style.display = 'none';
        generateInitialData();
        startSignal();
        startSimulation();
    } else {
        alert("Chukicha Username/Password!");
    }
}

// 2. Initial Data Generation
function generateInitialData() {
    let vehicleRows = "";
    let challanRows = "";
    const names = ["Rahul Patil", "Amit Shinde", "Sneha Deshmukh", "Priya Pawar", "Vijay More", "Anjali Joshi"];
    for (let i = 0; i < 30; i++) {
        let name = names[i % names.length];
        vehicleRows += "<tr><td>" + name + "</td><td>MH-12-XX-" + (1000 + i) + "</td><td>Car</td></tr>";
        challanRows += "<tr><td>MH-12-XX-" + (1000 + i) + "</td><td>Red Light Jump</td><td class='text-danger'>$150</td></tr>";
    }
    document.getElementById('vehicle-rows').innerHTML = vehicleRows;
    document.getElementById('challan-data').innerHTML = challanRows;
}

// 3. Signal Logic
let sigInterval;
function startSignal() {
    const r = document.getElementById('red'), y = document.getElementById('yellow'), g = document.getElementById('green'), st = document.getElementById('status-text');
    let i = 0;
    if(sigInterval) clearInterval(sigInterval);
    sigInterval = setInterval(() => {
        if(!r) return;
        r.className = 'light'; y.className = 'light'; g.className = 'light';
        if (i % 3 === 0) { r.classList.add('red-on'); st.innerText = "STOP"; st.style.color = "#ff3131"; }
        else if (i % 3 === 1) { y.classList.add('yellow-on'); st.innerText = "WAIT"; st.style.color = "#ffcc00"; }
        else { g.classList.add('green-on'); st.innerText = "GO"; st.style.color = "#39ff14"; }
        i++;
    }, 2000);
}

// 4. Navigation & Sections (Yaat Settings cha fix aahe)
function openMenu() {
    document.getElementById('signal-view').style.display = 'none';
    document.getElementById('info-card').style.display = 'block';
    document.getElementById('main-menu').style.display = 'block';
    document.getElementById('corner-nav').style.display = 'flex';
    document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
}

function showSection(type) {
    openMenu();
    document.getElementById('main-menu').style.display = 'none';
    if(type === 'video') document.getElementById('live-view').style.display = 'block';
    if(type === 'sos') document.getElementById('sos-view').style.display = 'block';
    if(type === 'settings') document.getElementById('settings-view').style.display = 'block';
}

function openPage(id) {
    document.getElementById('main-menu').style.display = 'none';
    document.querySelectorAll('.page-view').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function goHome() {
    document.getElementById('info-card').style.display = 'none';
    document.getElementById('signal-view').style.display = 'block';
}

// 5. Emergency Green Wave
function triggerEmergency(type) {
    alert("ALERT: " + type + " Priority Access Granted!");
    activateGreenWave();
}

function activateGreenWave() {
    clearInterval(sigInterval);
    sigInterval = null; 
    goHome(); // Emergency dabalavar Dashboard (Signal) var ghaun jail
    const r = document.getElementById('red'), y = document.getElementById('yellow'), g = document.getElementById('green'), st = document.getElementById('status-text');
    r.className = 'light'; y.className = 'light'; g.className = 'light green-on'; 
    st.innerText = "EMERGENCY PASS";
    st.style.color = "#39ff14";
}

// 6. Simulation
function startSimulation() {
    if(window.simStarted) return;
    window.simStarted = true;
    setInterval(() => {
        const vehs = ["MH-12-RT-4455", "DL-04-AB-1020", "KA-01-XX-9988"];
        let r = Math.floor(Math.random()*3);
        let row = "<tr><td><b class='text-danger'>" + vehs[r] + "</b></td><td>Red Light Jump</td><td>$150</td></tr>";
        document.getElementById('challan-data').insertAdjacentHTML('afterbegin', row);
        let countViol = document.getElementById('count-violation');
        if(countViol) countViol.innerText = parseInt(countViol.innerText) + 1;
    }, 8000);
}