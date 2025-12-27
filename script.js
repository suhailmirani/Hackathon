// Data storage
let score = { A: 0, B: 0, C: 0 };
let totalVotes = 0;

function addVote(party) {
    const cnic = document.getElementById('cnic_box').value;
    const age = document.getElementById('age_box').value;
    const errorEl = document.getElementById('error_out');

    // Basic Validation
    if (!cnic || !age) {
        errorEl.innerText = "Please enter CNIC and Age";
        return;
    }

    if (parseInt(age) < 18) {
        errorEl.innerText = "Not Eligible (18+ only)";
        return;
    }

    // Process Vote
    score[party]++;
    totalVotes++;
    errorEl.innerText = ""; // clear errors
    
    alert("Vote recorded for Party " + party);

    // Clean inputs for next voter
    document.getElementById('cnic_box').value = "";
    document.getElementById('age_box').value = "";
}

function showResults() {
    const area = document.getElementById('result_area');
    const text = document.getElementById('stats_text');

    if (totalVotes === 0) {
        alert("No votes have been cast yet!");
        return;
    }

    // Switch display from 'none' to 'block'
    area.style.display = "block";

    // Build the result HTML manually
    text.innerHTML = `
        <p><strong>Party A:</strong> ${score.A} votes</p>
        <p><strong>Party B:</strong> ${score.B} votes</p>
        <p><strong>Party C:</strong> ${score.C} votes</p>
        <p style="border-top: 1px solid #eee; padding-top: 5px;">
            Total: ${totalVotes}
        </p>
    `;
}