// =========================================
// COASTWATCH - MAIN JAVASCRIPT
// =========================================

console.log("COASTWATCH prototype loaded successfully.");


// =========================================
// REPORT FORM - SAVE REPORT
// =========================================
// ==========================================
// GET USER GPS LOCATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const getLocationButton =
        document.getElementById("getLocationButton");

    const locationStatus =
        document.getElementById("locationStatus");

    const latitudeInput =
        document.getElementById("latitude");

    const longitudeInput =
        document.getElementById("longitude");


    if (getLocationButton) {

        getLocationButton.addEventListener("click", function () {

            // Check browser support
            if (!navigator.geolocation) {

                locationStatus.textContent =
                    "❌ GPS is not supported by this browser.";

                return;
            }


            locationStatus.textContent =
                "📍 Getting your location...";

            getLocationButton.disabled = true;

            getLocationButton.textContent =
                "Getting Location...";


            navigator.geolocation.getCurrentPosition(

                function (position) {

                    const latitude =
                        position.coords.latitude;

                    const longitude =
                        position.coords.longitude;


                    // SAVE GPS VALUES
                    latitudeInput.value = latitude;
                    longitudeInput.value = longitude;
                    document.getElementById("location").value =
    `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;


                    // Show result
                    locationStatus.textContent =
                        `✅ Location detected: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;


                    getLocationButton.textContent =
                        "✓ Location Detected";

                    getLocationButton.disabled = false;


                    console.log(
                        "GPS Latitude:",
                        latitude
                    );

                    console.log(
                        "GPS Longitude:",
                        longitude
                    );

                },


                function (error) {

                    console.error(
                        "GPS Error:",
                        error
                    );


                    getLocationButton.disabled = false;

                    getLocationButton.textContent =
                        "📍 Use My Location";


                    if (error.code === 1) {

                        locationStatus.textContent =
                            "❌ Location permission denied. Please allow location access.";

                    } else if (error.code === 2) {

                        locationStatus.textContent =
                            "❌ Location unavailable. Please try again.";

                    } else if (error.code === 3) {

                        locationStatus.textContent =
                            "❌ Location request timed out. Please try again.";

                    } else {

                        locationStatus.textContent =
                            "❌ Unable to get your location.";

                    }

                },

                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0
                }

            );

        });

    }

});

// =========================================
// REPORT FORM - SAVE REPORT
// =========================================

const reportForm = document.getElementById("reportForm");

if (reportForm) {

    reportForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const reporterName =
            document.getElementById("reporterName").value;

        const problemType =
            document.getElementById("problemType").value;

        const location =
            document.getElementById("location").value;

        const description =
            document.getElementById("description").value;

        const photoInput =
            document.getElementById("photo");

        let photoName = "";

        if (photoInput.files.length > 0) {
            photoName = photoInput.files[0].name;
        }

        const latitude =
            document.getElementById("latitude").value;

        const longitude =
            document.getElementById("longitude").value;

        // CREATE REPORT
        const report = {

            id: Date.now(),

            reporterName: reporterName,

            problemType: problemType,

            location: location,

            description: description,

            photoName: photoName,

            latitude: latitude,

            longitude: longitude,

            status: "Reported",

            date: new Date().toLocaleString()

        };

        // GET EXISTING REPORTS FIRST
        let reports =
            JSON.parse(localStorage.getItem("coastwatchReports")) || [];

        // ADD NEW REPORT
        reports.push(report);

        // SAVE REPORTS
        localStorage.setItem(
            "coastwatchReports",
            JSON.stringify(reports)
        );

        // SHOW SUCCESS MESSAGE
        reportForm.style.display = "none";

        const successMessage =
            document.getElementById("successMessage");

        if (successMessage) {
            successMessage.style.display = "block";
        }

    });

}



// =========================================
// DISPLAY REPORTS
// =========================================

const reportsList =
    document.getElementById("reportsList");

const reportCount =
    document.getElementById("reportCount");

const emptyReports =
    document.getElementById("emptyReports");


if (reportsList) {

    const reports =
        JSON.parse(localStorage.getItem("coastwatchReports")) || [];


    // Show total number of reports
    if (reportCount) {
        reportCount.textContent = reports.length;
    }


    // If there are no reports
    if (reports.length === 0) {

        reportsList.innerHTML = "";

        if (emptyReports) {
            emptyReports.style.display = "block";
        }

    }

    // If reports exist
    else {

        if (emptyReports) {
            emptyReports.style.display = "none";
        }


        reportsList.innerHTML = "";


        reports.forEach(function (report) {

            const reportCard =
                document.createElement("div");

            reportCard.className = "report-card";


            reportCard.innerHTML = `

                <div class="report-card-top">

                    <span class="report-type">
                        ${report.problemType}
                    </span>

                    <span class="report-status">
                        ● ${report.status}
                    </span>

                </div>


                <h3>
                    ${report.problemType}
                </h3>


                <p class="report-location">
                    📍 ${report.location}
                </p>


                <p class="report-description">
                    ${report.description}
                </p>


                <div class="report-card-bottom">

                    <span>
                        👤 ${report.reporterName}
                    </span>

                    <span>
                        🕒 ${report.date}
                    </span>

                </div>

            `;


            reportsList.appendChild(reportCard);

        });

    }

}
// ==========================================
// COASTWATCH DASHBOARD DATA
// ==========================================

function loadDashboard() {

    const reports =
        JSON.parse(localStorage.getItem("coastwatchReports")) || [];

    // -----------------------------
    // BASIC COUNTS
    // -----------------------------

    const totalReports = reports.length;

    const activeReports = reports.filter(
        report =>
            report.status === "Reported" ||
            report.status === "Under Review"
    ).length;

    const resolvedReports = reports.filter(
        report => report.status === "Resolved"
    ).length;
const locations = new Set();

reports.forEach((report) => {

    if (report.latitude && report.longitude) {
        locations.add(
            `${report.latitude},${report.longitude}`
        );
    } else if (report.location) {
        locations.add(report.location.trim());
    }

});
    // -----------------------------
    // UPDATE DASHBOARD NUMBERS
    // -----------------------------

    const totalElement =
        document.getElementById("totalReports");

    const activeElement =
        document.getElementById("activeReports");

    const resolvedElement =
        document.getElementById("resolvedReports");

   const locationsElement =
    document.getElementById("locationReports");
    
    if (totalElement) {
        totalElement.textContent = totalReports;
    }

    if (activeElement) {
        activeElement.textContent = activeReports;
    }

    if (resolvedElement) {
        resolvedElement.textContent = resolvedReports;
    }

    if (locationsElement) {
        locationsElement.textContent = locations.size;
    }

    // -----------------------------
    // PROBLEM COUNTS
    // -----------------------------

    const problemCounts = {
        "Plastic Pollution": 0,
        "Illegal Dumping": 0,
        "Mangrove Damage": 0,
        "Coastal Erosion": 0,
        "Water Condition": 0
    };

    reports.forEach(report => {

        if (problemCounts[report.problemType] !== undefined) {
            problemCounts[report.problemType]++;
        }

    });

    // Update problem numbers if elements exist
    const plastic =
        document.getElementById("plasticCount");

    const dumping =
        document.getElementById("dumpingCount");

    const mangrove =
        document.getElementById("mangroveCount");

    const erosion =
        document.getElementById("erosionCount");

    const water =
        document.getElementById("waterCount");

    if (plastic)
        plastic.textContent = problemCounts["Plastic Pollution"];

    if (dumping)
        dumping.textContent = problemCounts["Illegal Dumping"];

    if (mangrove)
        mangrove.textContent = problemCounts["Mangrove Damage"];

    if (erosion)
        erosion.textContent = problemCounts["Coastal Erosion"];

    if (water)
        water.textContent = problemCounts["Water Condition"];

    // -----------------------------
    // STATUS COUNTS
    // -----------------------------

    const reportedCount =
    reports.filter(report =>
        String(report.status || "Reported").toLowerCase() === "reported"
    ).length;

const reviewCount =
    reports.filter(report =>
        String(report.status || "").toLowerCase() === "under review"
    ).length;

const resolvedCount =
    reports.filter(report =>
        String(report.status || "").toLowerCase() === "resolved"
    ).length;

    const reportedElement =
        document.getElementById("reportedCount");

    const reviewElement =
        document.getElementById("reviewCount");

    const resolvedStatusElement =
        document.getElementById("resolvedCount");

    if (reportedElement)
        reportedElement.textContent = reportedCount;

    if (reviewElement)
        reviewElement.textContent = reviewCount;

    if (resolvedStatusElement)
        resolvedStatusElement.textContent = resolvedCount;

    // -----------------------------
    // RECENT REPORTS
    // -----------------------------

    const recentContainer =
        document.getElementById("dashboardReports");

    if (!recentContainer) return;

    if (reports.length === 0) {

        recentContainer.innerHTML = `
            <div class="dashboard-empty">
                <p>No reports submitted yet.</p>
                <a href="report.html">
                    Submit the First Report
                </a>
            </div>
        `;

        return;
    }

    const recentReports =
        reports.slice(-5).reverse();

    recentContainer.innerHTML =
        recentReports.map(report => `

            <div class="dashboard-report-card">

                <div>
                    <h3>${report.problemType}</h3>

                    <p>
                        📍 ${report.location}
                    </p>

                    <small>
                        ${report.date}
                    </small>
                </div>

                <span class="report-status">
                    ${report.status}
                </span>

            </div>

        `).join("");
}


// Run dashboard when page loads
document.addEventListener(
    "DOMContentLoaded",
    loadDashboard
);
// ==========================================
// REPORTS PAGE
// ==========================================

function loadReportsPage() {

    const reports =
        JSON.parse(localStorage.getItem("coastwatchReports")) || [];

    const container =
        document.getElementById("reportsContainer");

    if (!container) return;

    // No reports
    if (reports.length === 0) {

        container.innerHTML = `
            <div class="reports-empty">

                <div class="empty-icon">
                    🌊
                </div>

                <h3>
                    No reports yet
                </h3>

                <p>
                    Community reports will appear here
                    after they are submitted.
                </p>

                <a
                    href="report.html"
                    class="empty-button"
                >
                    Submit a Coastal Report
                </a>

            </div>
        `;

        return;
    }


    // Show reports
    container.innerHTML = reports
        .slice()
        .reverse()
        .map(report => {

            let statusClass = "reported";

            if (report.status === "Under Review") {
                statusClass = "review";
            }

            if (report.status === "Resolved") {
                statusClass = "resolved";
            }


            return `

                <div class="report-card">

                    <div class="report-card-main">

                        <div class="report-card-top">

                            <h3>
                                ${report.problemType || "Coastal Problem"}
                            </h3>

                            <span class="report-status ${statusClass}">
                                ${report.status || "Reported"}
                            </span>

                        </div>


                        <p class="report-location">
                            📍 ${report.location || "Location not provided"}
                        </p>


                        <p class="report-description">
                            ${report.description || "No description provided."}
                        </p>


                        <div class="report-meta">

                            <span>
                                👤 ${report.reporterName || "Anonymous"}
                            </span>

                            <span>
                                📅 ${report.date || "No date"}
                            </span>

                        </div>

                    <button
    class="view-report-button"
    onclick="viewReport(${report.id})"
>
    View Details →
</button>


                    <div class="report-card-photo">

                        ${
                            report.photoName
                            ?
                            `<div class="report-no-photo">
                                📷 ${report.photoName}
                            </div>`
                            :
                            `<div class="report-no-photo">
                                📷 No photo uploaded
                            </div>`
                        }

                    </div>

                </div>

            `;

        })
        .join("");
}


// Run Reports page
document.addEventListener(
    "DOMContentLoaded",
    loadReportsPage
);
// ==========================================
// VIEW REPORT DETAILS
// ==========================================

function viewReport(reportId) {

    const reports =
        JSON.parse(localStorage.getItem("coastwatchReports")) || [];

    const report =
        reports.find(item => item.id == reportId);

    if (!report) {
        alert("Report not found.");
        return;
    }

    document.getElementById("modalProblemType").textContent =
        report.problemType || "Coastal Problem";

    document.getElementById("modalStatus").textContent =
        report.status || "Reported";

    document.getElementById("modalLocation").textContent =
        report.location || "Location not provided";

    document.getElementById("modalReporter").textContent =
        report.reporterName || "Anonymous";

    document.getElementById("modalDate").textContent =
        report.date || "No date";

    document.getElementById("modalDescription").textContent =
        report.description || "No description provided.";

    document.getElementById("modalPhoto").textContent =
        report.photoName || "No photo uploaded.";

    if (report.latitude && report.longitude) {

        document.getElementById("modalCoordinates").textContent =
            `${report.latitude}, ${report.longitude}`;

    } else {

        document.getElementById("modalCoordinates").textContent =
            "No GPS coordinates available.";

    }

    document.getElementById("reportModal").classList.add("show");
}


// Close modal
const closeReportModal =
    document.getElementById("closeReportModal");

if (closeReportModal) {

    closeReportModal.addEventListener(
        "click",
        function () {

            document
                .getElementById("reportModal")
                .classList.remove("show");

        }
    );

}


// Close when clicking outside
const reportModal =
    document.getElementById("reportModal");

if (reportModal) {

    reportModal.addEventListener(
        "click",
        function (event) {

            if (event.target === reportModal) {

                reportModal.classList.remove("show");

            }

        }
    );

}