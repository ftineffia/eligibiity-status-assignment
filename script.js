document.getElementById("eligibility-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const ic = document.getElementById("ic-number").value.trim();
    const result = document.getElementById("result");
    const verifyBtn = document.getElementById("verify-btn");

    // Check IC length & numeric
    if (ic.length !== 12 || !/^\d+$/.test(ic)) {
        result.textContent = "Invalid IC number! Must be 12 digits.";
        result.style.color = "orange";
        verifyBtn.style.display = "none";
        return;
    }

    // Check first 2 digits
    const firstTwo = parseInt(ic.slice(0, 2), 10);
    if (firstTwo > 9) {
        result.textContent = "Not Eligible";
        result.style.color = "red";
        verifyBtn.style.display = "none";
        return;
    }

    // If passes rules → eligible
    result.textContent = "Eligible";
    result.style.color = "green";
    verifyBtn.style.display = "inline-block"; // show button
});

// License verification database (ONLY for license)
const verifyBtn = document.getElementById("verify-btn");
verifyBtn.addEventListener("click", function() {
    const ic = document.getElementById("ic-number").value.trim();

    // Database only contains ICs that actually have license
    const licenseDatabase = {
        "090909090909": true,
        "080808080808": true
    };

    if (licenseDatabase[ic]) {
        alert("License Verified. You are eligible!");
    } else {
        alert("No driving liscence. You are NOT eligible.");
    }
});
