/**
 * Contact form: inline validation and sending through Web3Forms with fetch.
 * Without this script the form still posts to Web3Forms natively.
 */

type Field = HTMLInputElement | HTMLTextAreaElement;

const MESSAGES: Record<string, { valueMissing: string; typeMismatch?: string }> = {
  name: { valueMissing: 'Please enter your name.' },
  email: { valueMissing: 'Please enter your email.', typeMismatch: 'Please enter a valid email address.' },
  message: { valueMissing: 'Please write a message.' },
};

const LABEL = 'Send message';
const SENDING = 'Sending…';
const SENT = "Thanks, your message was sent. I'll reply by email soon.";

function errorFor(field: Field): string {
  const messages = MESSAGES[field.name];
  if (!messages) return '';
  if (field.validity.valueMissing || !field.value.trim()) return messages.valueMissing;
  if (field.validity.typeMismatch) return messages.typeMismatch ?? '';
  return '';
}

function init(form: HTMLFormElement) {
  form.noValidate = true; // inline messages replace the browser bubbles
  const status = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!status || !button) return;
  const labels = form.querySelectorAll<HTMLElement>('[data-label]');
  const fields = [...form.querySelectorAll<Field>('input[required], textarea[required]')];
  const failed = `Something went wrong and the message was not sent. Please try again, or email me at ${form.dataset.email}.`;
  let sending = false;

  const check = (field: Field) => {
    const message = errorFor(field);
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
    if (slot) slot.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  };

  // Once a field shows an error, it is re-checked while the visitor types.
  for (const field of fields) {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) check(field);
    });
  }

  const setStatus = (text: string, state: '' | 'ok' | 'error') => {
    status.textContent = text;
    status.dataset.state = state;
  };

  const setSending = (on: boolean) => {
    sending = on;
    button.disabled = on;
    labels.forEach((label) => (label.textContent = on ? SENDING : LABEL));
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    const valid = fields.map(check);
    const firstInvalid = fields[valid.indexOf(false)];
    if (firstInvalid) {
      setStatus('', '');
      firstInvalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (!data.access_key) {
      // No key in this environment (PUBLIC_WEB3FORMS_KEY not set).
      setStatus(failed, 'error');
      return;
    }

    setSending(true);
    setStatus('', '');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !json?.success) throw new Error(`Web3Forms: ${response.status}`);
      form.reset();
      setStatus(SENT, 'ok');
    } catch {
      setStatus(failed, 'error');
    } finally {
      setSending(false);
    }
  });
}

document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach(init);
