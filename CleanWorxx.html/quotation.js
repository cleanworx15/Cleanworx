const supabaseUrl = "https://cvppvcndydrrjfhoakof.supabase.co";
const supabaseKey = "sb_publishable_OshmkR0ZKRHNCvr6GUyFMQ_JH_pCpd4";

const supabase = supabase.createClient(supabaseUrl, supabaseKey);

// ===============================
// CALCULATE TOTAL
// ===============================

function calculateQuotation() {

    const rate = parseFloat(document.getElementById("q_service").value) || 0;
    const sqm = parseFloat(document.getElementById("q_sqm").value) || 0;

    const folding = parseFloat(document.getElementById("q_folding").value) || 0;
    const steam = parseFloat(document.getElementById("q_steam").value) || 0;
    const mold = parseFloat(document.getElementById("q_mold").value) || 0;

    const gaming = parseFloat(document.getElementById("q_gaming").value) || 0;
    const dining = parseFloat(document.getElementById("q_dining").value) || 0;
    const solo = parseFloat(document.getElementById("q_solo").value) || 0;
    const two = parseFloat(document.getElementById("q_two").value) || 0;
    const three = parseFloat(document.getElementById("q_three").value) || 0;
    const four = parseFloat(document.getElementById("q_four").value) || 0;
    const carpet = parseFloat(document.getElementById("q_carpet").value) || 0;

    let total = 0;

    total += rate * sqm;
    total += folding * 250;
    total += steam * 300;
    total += mold * 600;

    total += gaming * 1000;
    total += dining * 1000;
    total += solo * 1750;
    total += two * 2250;
    total += three * 3050;
    total += four * 3750;
    total += carpet * 300;

    let cleanerText = "";
    if (sqm >= 10 && sqm <= 30) {
        cleanerText = "1 Cleaner Required";
    } else if (sqm >= 31 && sqm <= 50) {
        cleanerText = "2 Cleaners Required";
    }

    document.getElementById("q_cleanerInfo").innerText = cleanerText;

    document.getElementById("q_total").innerText =
        "Total Estimate: ₱" + total.toLocaleString();

    document.getElementById("q_downpayment").innerText =
        "Required 50% Downpayment: ₱" + (total * 0.5).toLocaleString();
}


async function confirmBooking() {

    const name = document.getElementById("q_name").value;
    const email = document.getElementById("q_email").value;
    const phone = document.getElementById("q_phone").value;
    const address = document.getElementById("q_address").value;
    const instruction = document.getElementById("q_instruction").value;
    const totalText = document.getElementById("q_total").innerText;

    if (!name || !email || !phone || !address) {
        alert("Please complete all required fields.");
        return;
    }

    const reference = "CWX-" + Date.now();

    const { error } = await supabase
        .from("bookings")
        .insert([
            {
                reference: reference,
                name: name,
                email: email,
                phone: phone,
                address: address,
                instruction: instruction,
                total: totalText
            }
        ]);

    if (error) {
        alert("Error saving booking.");
        console.error(error);
        return;
    }

    document.getElementById("modalReference").innerText =
        "Reference Number: " + reference;

    document.getElementById("successModal").classList.add("active");

    launchConfetti();
    document.getElementById("quotationForm").reset();
}

function closeModal() {
    document.getElementById("successModal").classList.remove("active");
}

function launchConfetti() {

    const container = document.getElementById("confetti");
    container.innerHTML = "";

    for (let i = 0; i < 40; i++) {

        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.background =
            ["#00c3ff", "#7360F2", "#ffffff"][Math.floor(Math.random() * 3)];

        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        container.appendChild(confetti);
    }
}

async function generatePDF(reference, name, phone, address, totalText, instruction) {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Cleanworx Domestic Services", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    doc.text("Booking Confirmation Receipt", 20, 35);
    doc.text("Reference: " + reference, 20, 45);

    doc.text("Client Name: " + name, 20, 60);
    doc.text("Phone: " + phone, 20, 70);
    doc.text("Address: " + address, 20, 80);

    doc.text(totalText, 20, 95);

    if (instruction) {
        doc.text("Special Instructions:", 20, 110);
        doc.text(instruction, 20, 120);
    }

    doc.text("Thank you for choosing Cleanworx!", 20, 150);

    doc.save("Cleanworx-Booking-" + reference + ".pdf");
}