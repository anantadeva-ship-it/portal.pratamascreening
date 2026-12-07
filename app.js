(() => {
  const config = window.PAYMENT_CONFIG || { methods: [], destinationUrl: "https://anantadeva-ship-it.github.io/pratamascreeningv2/" };
  const methods = config.methods || [];
  const methodList = document.getElementById("method-list");
  const form = document.getElementById("sender-form");
  const error = document.getElementById("form-error");
  const result = document.getElementById("payment-result");
  let selectedId = methods[0]?.id;

  const selectedMethod = () => methods.find(method => method.id === selectedId);
  const configured = method => Boolean(method?.accountNumber?.trim() && method?.accountName?.trim());

  function renderMethods() {
    methodList.innerHTML = "";
    methods.forEach(method => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `method-option ${method.id === selectedId ? "selected" : ""}`;
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", String(method.id === selectedId));
      button.innerHTML = `<span class="method-mark ${method.tone}">${escapeHTML(method.mark)}</span><span class="method-name">${escapeHTML(method.name)}</span><span class="radio-dot"></span>`;
      button.addEventListener("click", () => {
        selectedId = method.id;
        renderMethods();
        renderPaymentDetail();
        result.hidden = true;
        document.getElementById("access-step").hidden = true;
        document.getElementById("paid-button").hidden = false;
      });
      methodList.append(button);
    });
  }

  function renderPaymentDetail() {
    const method = selectedMethod();
    if (!method) return;
    document.getElementById("detail-name").textContent = method.name;
    const ready = configured(method);
    const availability = document.getElementById("availability");
    availability.classList.toggle("ready", ready);
    availability.innerHTML = `<i></i> ${ready ? "Data penerima tersedia" : "Menunggu konfigurasi"}`;
    const qr = document.getElementById("qr-area");
    if (method.qrImage?.trim()) {
      const image = document.createElement("img");
      image.src = method.qrImage;
      image.alt = `QRIS resmi ${method.name}`;
      image.className = "qr-image";
      qr.replaceChildren(image);
    } else {
      qr.innerHTML = `<div class="qr-placeholder"><span class="qr-corners">▦</span><b>QRIS belum tersedia</b><small>Administrator dapat menambahkan gambar QRIS resmi di config.js</small></div>`;
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    error.textContent = "";
    const emailInput = document.getElementById("email");
    const nameInput = document.getElementById("sender-name");
    const email = emailInput.value.trim();
    const name = nameInput.value.trim();
    if (!email || !name) {
      error.textContent = "Email dan nama pengirim wajib diisi.";
      (!email ? emailInput : nameInput).focus();
      return;
    }
    if (!emailInput.validity.valid) {
      error.textContent = "Masukkan alamat email dengan format yang valid.";
      emailInput.focus();
      return;
    }
    const method = selectedMethod();
    if (!configured(method)) {
      error.textContent = "Informasi rekening metode ini belum tersedia. Silakan hubungi administrator sebelum melakukan pembayaran.";
      return;
    }
    document.getElementById("result-method").textContent = method.name;
    document.getElementById("result-account").textContent = method.accountNumber;
    document.getElementById("result-holder").textContent = method.accountName;
    document.getElementById("result-sender").textContent = name;
    document.getElementById("result-email").textContent = email;
    document.getElementById("continue-link").href = config.destinationUrl;
    document.getElementById("access-step").hidden = true;
    document.getElementById("paid-button").hidden = false;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("paid-button").addEventListener("click", event => {
    document.getElementById("access-step").hidden = false;
    event.currentTarget.hidden = true;
    document.getElementById("toast-code").textContent = document.getElementById("access-code").textContent.trim();
    const toast = document.getElementById("code-toast");
    toast.hidden = false;
    window.setTimeout(() => { toast.hidden = true; }, 7000);
    document.getElementById("access-step").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("copy-button").addEventListener("click", async event => {
    const value = document.getElementById("result-account").textContent;
    try {
      await navigator.clipboard.writeText(value);
      event.currentTarget.textContent = "TERSALIN";
      window.setTimeout(() => { event.currentTarget.textContent = "SALIN"; }, 1600);
    } catch {
      const selection = document.createElement("textarea");
      selection.value = value;
      selection.style.position = "fixed";
      selection.style.opacity = "0";
      document.body.append(selection);
      selection.select();
      document.execCommand("copy");
      selection.remove();
      event.currentTarget.textContent = "TERSALIN";
      window.setTimeout(() => { event.currentTarget.textContent = "SALIN"; }, 1600);
    }
  });

  document.getElementById("copy-code").addEventListener("click", async event => {
    const button = event.currentTarget;
    const value = document.getElementById("access-code").textContent.trim();
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const selection = document.createElement("textarea");
      selection.value = value;
      selection.style.position = "fixed";
      selection.style.opacity = "0";
      document.body.append(selection);
      selection.select();
      document.execCommand("copy");
      selection.remove();
    }
    button.textContent = "TERSALIN";
    window.setTimeout(() => { button.textContent = "SALIN KODE"; }, 1600);
  });

  renderMethods();
  renderPaymentDetail();
})();
