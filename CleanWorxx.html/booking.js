window.addEventListener("DOMContentLoaded", () => {

    const savedData = localStorage.getItem("cleanworxQuotation");

    if (savedData) {

        const data = JSON.parse(savedData);

        document.getElementById("b_name").value = data.name || "";
        document.getElementById("b_email").value = data.email || "";
        document.getElementById("b_phone").value = data.phone || "";
        document.getElementById("b_address").value = data.address || "";
        document.getElementById("b_instruction").value = data.instruction || "";
        document.getElementById("b_sqm").value = data.sqm || "";

        if (data.service) {
            document.getElementById("b_service").value = data.service;
        }

        if (data.total) {
            document.getElementById("b_total").innerText =
                "Estimated Total: " + data.total;
        }
    }

});
