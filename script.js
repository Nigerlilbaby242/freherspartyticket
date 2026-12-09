
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby0aPMK8I96ArlAlVeMVB4k8VeuyoNc3uJkMPChGBRiRzvdhkkJJOCNUCMEZJ3vsAW4/exec";

function generateRegistrationId() {
  const random = crypto.getRandomValues(new Uint8Array(4));

  const code = Array.from(random)
    .map(value => value.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();

  return "NAS-26-" + code;
}

registrationForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const registration = {
    type: "registration",
    registrationId: generateRegistrationId(),
    fullName: document.getElementById("fullname").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value.trim(),
    level: document.getElementById("level").value
  };

  formMessage.textContent = "Submitting your registration...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(registration)
    });

    const whatsappMessage =
      "Hello NASACSS! I have made payment for my Unfiltered ticket.\n\n" +
      "REGISTRATION ID: " + registration.registrationId + "\n" +
      "Name: " + registration.fullName + "\n" +
      "Amount: ₦5,000\n\n" +
      "I have attached my payment receipt.";

    const whatsappLink =
      "https://wa.me/2349033063542?text=" +
      encodeURIComponent(whatsappMessage);

    formMessage.innerHTML = `
      <div style="padding:20px; border:1px solid #D4AF37; border-radius:12px; margin-top:15px;">

        <h3>Registration Successful</h3>

        <p>Your registration number is:</p>

        <h2 style="color:#D4AF37; font-size:26px;">
          ${registration.registrationId}
        </h2>

        <p><strong>Ticket price:</strong> ₦5,000</p>

        <hr>

        <h3>Make Payment</h3>

        <p><strong>Bank:</strong> Palmpay</p>
        <p><strong>Account Name:</strong> Mkpouto James</p>
        <p><strong>Account Number:</strong> 8129576120 </p>
        <p><strong>Amount:</strong> ₦5,000</p>

        <p>
          <strong>Important:</strong> Use your registration number
          as your payment reference.
        </p>

        <a href="${whatsappLink}" target="_blank" rel="noopener"
           style="display:block; text-align:center; background:#16834A; color:white; padding:14px; border-radius:8px; text-decoration:none; margin-top:15px;">
          Send Payment Receipt on WhatsApp
        </a>

        <p style="font-size:12px; margin-top:12px;">
          Your ticket will only be issued after an executive verifies your payment.
          Please keep your registration number.
        </p>

        <p style="font-size:12px;">
          Please confirm that your registration has appeared in the NASACSS Telegram bot before making payment.
        </p>

      </div>
    `;

    registrationForm.reset();

  } catch (error) {
    console.error("Registration error:", error);

    formMessage.textContent =
      "Unable to send registration. Please try again.";
  }
});
