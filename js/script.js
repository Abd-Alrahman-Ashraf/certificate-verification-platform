 let certificates = JSON.parse(localStorage.getItem("certificates")) || [];

 document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = "CERT-" + Math.floor(Math.random() * 10000);
    if (form.id === "issueForm") {
      const student = document.getElementById("studentName").value;
      const title = document.getElementById("certificateTitle").value;
      certificates.push({ id, student, title });
      localStorage.setItem("certificates", JSON.stringify(certificates));
      alert(`Certificate issued! ID: ${id}`);
      form.reset();
    }
    if (form.id === "verifyForm") {
      const searchId = document.getElementById("certificateId").value;
      const cert = certificates.find((c) => c.id === searchId);
      document.getElementById("verificationResult").innerText = cert
        ? `Valid Certificate for ${cert.student}`
        : "Invalid Certificate";
    }
  });
});

const connectBtn = document.getElementById("connectWallet");
if (connectBtn) {
  connectBtn.addEventListener("click", () => {
    document.getElementById("walletAddress").innerText = "0x1234...abcd";
  });
}
