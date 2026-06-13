// Wait until DOM is fully loaded (prevents null errors)
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("enquiryForm");
    const resultDiv = document.getElementById("result");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Collect form data
        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            vehicle: document.getElementById("vehicle").value,
            budget: document.getElementById("budget").value,
            message: document.getElementById("message").value
        };

        try {
            // Send data to backend API
            const response = await fetch("http://localhost:3000/enquiry", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const text = await response.text();

            // Show success result
            resultDiv.innerHTML = `
                <h3>✅ ${text}</h3>
                <p><strong>Name:</strong> ${data.name}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Phone:</strong> ${data.phone}</p>
                <p><strong>Vehicle:</strong> ${data.vehicle}</p>
                <p><strong>Budget:</strong> ₹${data.budget}</p>
                <p><strong>Notes:</strong> ${data.message}</p>
            `;

            // Optional: reset form
            form.reset();

        } catch (error) {
            console.error("Error:", error);

            resultDiv.innerHTML = `
                <h3 style="color:red;">❌ Failed to submit enquiry</h3>
            `;
        }
    });

});