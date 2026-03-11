let records = JSON.parse(localStorage.getItem("farmData")) || [];
let currentLang = 'en';

const translations = {
    en: {
        title: "Farmer Expense Tracker",
        sub1: "Detailed Summary",
        sub2: "Season-wise Comparison",
        crop: "Crop", season: "Season", seeds: "Seeds", fert: "Fertilizer", labour: "Labour",
        totalExp: "Total Exp", inc: "Income", pl: "Profit/Loss", action: "Action",
        add: "Add Record", delete: "Delete", net: "Net Profit/Loss",
        phCrop: "Crop Name", phSeeds: "Seeds Cost", phFert: "Fertilizer Cost", phLabour: "Labour Cost", phInc: "Income"
    },
    kn: {
        title: "ರೈತ ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್",
        sub1: "ವಿವರವಾದ ಸಾರಾಂಶ",
        sub2: "ಸೀಸನ್ ವಾರು ಹೋಲಿಕೆ",
        crop: "ಬೆಳೆ", season: "ಸೀಸನ್", seeds: "ಬಿತ್ತನೆ ಬೀಜ", fert: "ಗೊಬ್ಬರ", labour: "ಕೂಲಿ",
        totalExp: "ಒಟ್ಟು ವೆಚ್ಚ", inc: "ಆದಾಯ", pl: "ಲಾಭ/ನಷ್ಟ", action: "ಕ್ರಮ",
        add: "ದಾಖಲಿಸು", delete: "ಅಳಿಸು", net: "ನಿವ್ವಳ ಲಾಭ/ನಷ್ಟ",
        phCrop: "ಬೆಳೆಯ ಹೆಸರು", phSeeds: "ಬೀಜದ ವೆಚ್ಚ", phFert: "ಗೊಬ್ಬರದ ವೆಚ್ಚ", phLabour: "ಕೂಲಿ ವೆಚ್ಚ", phInc: "ಆದಾಯ"
    }
};

function changeLang(lang) {
    currentLang = lang;
    const t = translations[lang];
    document.getElementById("main-title").innerText = t.title;
    document.getElementById("sub-title-1").innerText = t.sub1;
    document.getElementById("sub-title-2").innerText = t.sub2;
    document.getElementById("btn-add").innerText = t.add;
    
    document.getElementById("th-crop").innerText = t.crop;
    document.getElementById("th-season").innerText = t.season;
    document.getElementById("th-seeds").innerText = t.seeds;
    document.getElementById("th-fert").innerText = t.fert;
    document.getElementById("th-labour").innerText = t.labour;
    document.getElementById("th-total-exp").innerText = t.totalExp;
    document.getElementById("th-inc").innerText = t.inc;
    document.getElementById("th-pl").innerText = t.pl;
    document.getElementById("th-action").innerText = t.action;
    
    document.getElementById("crop").placeholder = t.phCrop;
    document.getElementById("seeds").placeholder = t.phSeeds;
    document.getElementById("fertilizer").placeholder = t.phFert;
    document.getElementById("labour").placeholder = t.phLabour;
    document.getElementById("income").placeholder = t.phInc;

    displayData();
}

// DELETE FUNCTION
function deleteRecord(index) {
    records.splice(index, 1);
    localStorage.setItem("farmData", JSON.stringify(records));
    displayData();
}

function displayData() {
    let table = document.getElementById("tableData");
    table.innerHTML = "";
    const t = translations[currentLang];

    records.forEach((r, index) => {
        // MATH: Calculate Total Expense for this crop
        let totalExp = r.seeds + r.fert + r.labour;
        // MATH: Calculate Profit or Loss
        let profit = r.income - totalExp;
        
        let statusClass = profit >= 0 ? "profit-text" : "loss-text";

        table.innerHTML += `
            <tr>
                <td>${r.crop}</td>
                <td>${r.season}</td>
                <td>₹${r.seeds}</td>
                <td>₹${r.fert}</td>
                <td>₹${r.labour}</td>
                <td>₹${totalExp}</td>
                <td>₹${r.income}</td>
                <td class="${statusClass}">₹${profit}</td>
                <td><button class="delete-btn" onclick="deleteRecord(${index})">${t.delete}</button></td>
            </tr>
        `;
    });
    displayComparison();
}

function displayComparison() {
    let compTable = document.getElementById("comparisonData");
    compTable.innerHTML = "";

    const summary = records.reduce((acc, r) => {
        let totalExp = r.seeds + r.fert + r.labour;
        if (!acc[r.season]) acc[r.season] = { exp: 0, inc: 0 };
        acc[r.season].exp += totalExp;
        acc[r.season].inc += r.income;
        return acc;
    }, {});

    Object.keys(summary).forEach(s => {
        let net = summary[s].inc - summary[s].exp;
        let statusClass = net >= 0 ? "profit-text" : "loss-text";
        compTable.innerHTML += `
            <tr>
                <td>${s}</td>
                <td>₹${summary[s].exp}</td>
                <td>₹${summary[s].inc}</td>
                <td class="${statusClass}">₹${net}</td>
            </tr>
        `;
    });
}

document.getElementById("farmForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    // CAPTURING VALUES
    records.push({
        crop: document.getElementById("crop").value,
        season: document.getElementById("season").value,
        seeds: parseInt(document.getElementById("seeds").value) || 0,
        fert: parseInt(document.getElementById("fertilizer").value) || 0,
        labour: parseInt(document.getElementById("labour").value) || 0,
        income: parseInt(document.getElementById("income").value) || 0
    });
    
    localStorage.setItem("farmData", JSON.stringify(records));
    this.reset();
    displayData();
});

// Start in English
changeLang('en');