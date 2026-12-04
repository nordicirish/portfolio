export function showToast(message: string, type: "success" | "error" = "success"): void {
  const container = document.getElementById("toast-region");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");

  const icon = document.createElement("div");
  icon.className = `toast-icon toast-icon--${type}`;
  icon.setAttribute("aria-hidden", "true");

  const msg = document.createElement("div");
  msg.className = "toast-message";
  msg.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(msg);
  container.appendChild(toast);

  // Auto remove after 4s
  setTimeout(() => {
    toast.classList.add("is-leaving");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}

export function initContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const submitBtn = document.getElementById("contact-submit") as HTMLButtonElement | null;
  if (!form || !submitBtn) return;

  const emailInput = form.querySelector<HTMLInputElement>("#senderEmail");
  const messageInput = form.querySelector<HTMLTextAreaElement>("#message");
  const idleSpan = submitBtn.querySelector<HTMLElement>("[data-submit-idle]");
  const pendingSpan = submitBtn.querySelector<HTMLElement>("[data-submit-pending]");
  const pendingLabel = submitBtn.querySelector<HTMLElement>("[data-submit-pending-label]");

  const msgSuccess = form.getAttribute("data-msg-success") || "Email sent successfully!";
  const msgInvalidEmail = form.getAttribute("data-msg-invalid-email") || "Please enter a valid email address.";
  const msgInvalidMessage = form.getAttribute("data-msg-invalid-message") || "Please enter a message before sending.";
  const msgError = form.getAttribute("data-msg-error") || "Something went wrong. Please try again later.";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const touched = new WeakSet<HTMLElement>();

  function setFieldError(field: HTMLElement, message: string): void {
    field.setAttribute("aria-invalid", "true");
    const errorId = field.getAttribute("data-error");
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    const ids = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    ids.push(errorId);
    field.setAttribute("aria-describedby", ids.join(" "));
  }

  function clearFieldError(field: HTMLElement): void {
    field.setAttribute("aria-invalid", "false");
    const errorId = field.getAttribute("data-error");
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    const ids = (field.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (ids.length > 0) {
      field.setAttribute("aria-describedby", ids.join(" "));
    } else {
      field.removeAttribute("aria-describedby");
    }
  }

  function validateEmailField(): boolean {
    if (!emailInput) return true;
    const value = emailInput.value.trim();
    if (!value || value.length > 500 || !emailRegex.test(value)) {
      setFieldError(emailInput, msgInvalidEmail);
      return false;
    }
    clearFieldError(emailInput);
    return true;
  }

  function validateMessageField(): boolean {
    if (!messageInput) return true;
    const value = messageInput.value.trim();
    if (!value || value.length > 5000) {
      setFieldError(messageInput, msgInvalidMessage);
      return false;
    }
    clearFieldError(messageInput);
    return true;
  }

  function wireFieldValidation(field: HTMLElement | null, validate: () => boolean): void {
    if (!field) return;
    field.addEventListener("input", () => {
      touched.add(field);
      if (field.getAttribute("aria-invalid") === "true") {
        validate();
      }
    });
    field.addEventListener("blur", () => {
      if (touched.has(field)) {
        validate();
      }
    });
  }

  wireFieldValidation(emailInput, validateEmailField);
  wireFieldValidation(messageInput, validateMessageField);

  function setPending(pending: boolean): void {
    submitBtn!.disabled = pending;
    if (pending) {
      submitBtn!.setAttribute("aria-busy", "true");
    } else {
      submitBtn!.removeAttribute("aria-busy");
    }
    if (idleSpan) idleSpan.hidden = pending;
    if (pendingSpan) pendingSpan.hidden = !pending;
    if (pendingLabel) pendingLabel.hidden = !pending;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const senderEmail = (formData.get("senderEmail") as string || "").trim();
    const message = (formData.get("message") as string || "").trim();
    const honeypot = (formData.get("website") as string || "").trim();

    // Honeypot check: silent return for bots
    if (honeypot) {
      form.reset();
      if (emailInput) {
        clearFieldError(emailInput);
        touched.delete(emailInput);
      }
      if (messageInput) {
        clearFieldError(messageInput);
        touched.delete(messageInput);
      }
      showToast(msgSuccess, "success");
      return;
    }

    // Client-side validation: validate both fields, sync inline errors, focus first invalid
    const emailValid = validateEmailField();
    const messageValid = validateMessageField();

    if (!emailValid) {
      if (emailInput) touched.add(emailInput);
      showToast(msgInvalidEmail, "error");
      emailInput?.focus();
      return;
    }

    if (!messageValid) {
      if (messageInput) touched.add(messageInput);
      showToast(msgInvalidMessage, "error");
      messageInput?.focus();
      return;
    }

    setPending(true);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          senderEmail,
          message,
          website: honeypot,
        }),
      });

      let result: any = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (!response.ok || (result && result.error)) {
        let errMessage: string = msgError;
        if (result && typeof result.error === "string" && result.error.trim()) {
          errMessage = result.error;
        } else if (result && result.error && typeof result.error === "object") {
          errMessage = result.error.message || result.error.code || JSON.stringify(result.error);
        } else if (result && typeof result.message === "string" && result.message.trim()) {
          errMessage = result.message;
        } else if (response.statusText) {
          errMessage = `${response.status}: ${response.statusText}`;
        }
        showToast(errMessage, "error");
      } else {
        showToast(msgSuccess, "success");
        form.reset();
        if (emailInput) {
          clearFieldError(emailInput);
          touched.delete(emailInput);
        }
        if (messageInput) {
          clearFieldError(messageInput);
          touched.delete(messageInput);
        }
      }
    } catch (networkErr: any) {
      const errMessage = networkErr?.message || msgError;
      showToast(errMessage, "error");
    } finally {
      setPending(false);
    }
  });
}
