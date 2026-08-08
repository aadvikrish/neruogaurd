// ========================================
// NEUROGUARD DASHBOARD
// ========================================


// ================================
// SIDEBAR PAGE SWITCHING
// ================================

function showSection(sectionId, clickedButton) {

    // सभी sections को hide करो
    const sections =
        document.querySelectorAll(".page-section");

    sections.forEach(function(section) {
        section.classList.remove("active-section");
    });


    // जिस section पर click किया है उसे show करो
    const selectedSection =
        document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }


    // सभी sidebar buttons से active हटाओ
    const buttons =
        document.querySelectorAll(".nav-item");

    buttons.forEach(function(button) {
        button.classList.remove("active");
    });


    // clicked button को active करो
    if (clickedButton) {
        clickedButton.classList.add("active");
    }
}


// ================================
// DUMMY SENSOR DATA
// ================================

let heartRate = 72;
let spo2 = 98;
let battery = 86;


// ================================
// UPDATE HEALTH DATA
// ================================

function updateHealthData() {

    // Testing के लिए heart rate थोड़ा बदलना
    heartRate =
        Math.floor(68 + Math.random() * 10);


    // Testing SpO2
    spo2 =
        Math.floor(97 + Math.random() * 2);


    // Battery
    if (battery > 1) {
        battery--;
    }


    // Dashboard Heart Rate
    const heart =
        document.getElementById("heartRate");

    if (heart) {
        heart.textContent = heartRate;
    }


    // Health page Heart Rate
    const healthHeart =
        document.getElementById("healthHeartRate");

    if (healthHeart) {
        healthHeart.textContent = heartRate;
    }


    // Dashboard SpO2
    const oxygen =
        document.getElementById("spo2");

    if (oxygen) {
        oxygen.textContent = spo2;
    }


    // Health page SpO2
    const healthOxygen =
        document.getElementById("healthSpo2");

    if (healthOxygen) {
        healthOxygen.textContent = spo2;
    }


    // Battery
    const batteryElement =
        document.getElementById("battery");

    if (batteryElement) {
        batteryElement.textContent =
            battery + "%";
    }


    // Time
    const time =
        document.getElementById("lastUpdated");

    if (time) {
        time.textContent =
            new Date().toLocaleTimeString();
    }
}


// ================================
// SOS BUTTON
// ================================

function sendSOS() {

    const message =
        document.getElementById("emergencyMessage");

    if (message) {

        message.textContent =
            "SOS alert activated! Please check the device.";
    }


    alert("SOS Emergency Alert Activated!");
}


// ================================
// CLEAR ALERTS
// ================================

function clearAlerts() {

    const alerts =
        document.getElementById("alertsList");

    if (!alerts) {
        return;
    }

    alerts.innerHTML = `
        <div class="alert-item">

            <span>✓</span>

            <div>
                <strong>No Recent Alerts</strong>
                <p>System is operating normally.</p>
            </div>

            <time>Now</time>

        </div>
    `;
}


// ================================
// START DASHBOARD
// ================================

updateHealthData();


// हर 5 seconds में dummy data update
setInterval(function() {

    updateHealthData();

}, 5000);