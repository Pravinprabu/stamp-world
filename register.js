document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const dobInput = document.getElementById("dob");
    const ageInput = document.getElementById("age");

    // Auto calculate age
    dobInput.addEventListener("change", () => {
        const dob = new Date(dobInput.value);
        const today = new Date();

        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        ageInput.value = age;
    });

    // Register form validation
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const age = ageInput.value;
        const dob = dobInput.value;
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const gender = document.querySelector("input[name='gender']:checked");

        if (!name || !age || !dob || !phone || !email || !gender) {
            alert("Please fill all fields");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            alert("Phone number must be 10 digits");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Invalid email address");
            return;
        }

        // Backend registration logic will go here
        alert("Registration successful 🎉");

        form.reset();
    });

});
