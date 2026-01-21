
// Get reports from localStorage or create empty array
function getReports() {
    return JSON.parse(localStorage.getItem("reports")) || [];
}

// Save reports to localStorage
function saveReports(reports) {
    localStorage.setItem("reports", JSON.stringify(reports));
}

// Citizen submits report
function submitReport() {
    var name = document.getElementById("name").value;
    var issue = document.getElementById("issue").value;
    var desc = document.getElementById("desc").value;

    if (name === "" || issue === "" || desc === "") {
        alert("Please fill all fields");
        return;
    }

    var reports = getReports();
    var trackingId = Date.now(); // unique ID

    reports.push({
        id: trackingId,
        name: name,
        issue: issue,
        desc: desc,
        status: "Reported"
    });

    saveReports(reports);

    document.getElementById("result").innerHTML =
        "✅ Report Submitted<br>" +
        "Tracking ID: <b>" + trackingId + "</b><br>" +
        "Status: <b>Reported</b>";

    document.getElementById("name").value = "";
    document.getElementById("issue").value = "";
    document.getElementById("desc").value = "";
}

// Admin loads reports
function loadReports() {
    var reports = getReports();
    var table = document.getElementById("reportTable");

    reports.forEach(function (r, index) {
        var row = table.insertRow();
        row.insertCell(0).innerText = r.id;
        row.insertCell(1).innerText = r.issue;
        row.insertCell(2).innerText = r.status;

        var actionCell = row.insertCell(3);
        var btn = document.createElement("button");
        btn.innerText = "Mark Resolved";
        btn.onclick = function () {
            r.status = "Resolved";
            reports[index] = r;
            saveReports(reports);
            row.cells[2].innerText = "Resolved";
        };
        actionCell.appendChild(btn);
    });
}
function trackIssue() {
    var id = document.getElementById("trackId").value;
    var reports = getReports();
    var found = false;

    reports.forEach(function (r) {
        if (r.id == id) {
            document.getElementById("output").innerHTML =
                "<b>Issue:</b> " + r.issue + "<br>" +
                "<b>Status:</b> " + r.status;
            found = true;
        }
    });

    if (!found) {
        document.getElementById("output").innerHTML =
            "❌ No issue found with this Tracking ID";
    }
}
