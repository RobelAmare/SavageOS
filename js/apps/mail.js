/* ============================================
   MAIL — Contact compose window (web3forms)
   ============================================ */

export const mailApp = {
  getWindowConfig() {
    return { title: 'New Message', width: 520, height: 420, minWidth: 380, minHeight: 320 };
  },

  render() {
    return `<div class="mail-compose" id="mail-form">
      <div class="mail-field">
        <span class="mail-field-label">To:</span>
        <span style="color:var(--text-primary);font-weight:500;padding:var(--space-1);">robelamare33@gmail.com</span>
      </div>
      <div class="mail-field">
        <span class="mail-field-label">From:</span>
        <input class="mail-field-input" id="mail-from" name="email" type="email" placeholder="your@email.com" required/>
      </div>
      <div class="mail-field">
        <span class="mail-field-label">Subject:</span>
        <input class="mail-field-input" id="mail-subject" name="subject" type="text" placeholder="What's this about?"/>
      </div>
      <textarea class="mail-body" id="mail-body" name="message" placeholder="Write your message here..."></textarea>
      <div class="mail-toolbar">
        <span id="mail-status" style="font-size:0.78rem;color:var(--text-tertiary);align-self:center;"></span>
        <button class="mail-send" id="mail-send-btn" type="submit">Send Message</button>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const form      = contentEl.querySelector('#mail-form');
    const sendBtn   = contentEl.querySelector('#mail-send-btn');
    const fromInput = contentEl.querySelector('#mail-from');
    const subject   = contentEl.querySelector('#mail-subject');
    const body      = contentEl.querySelector('#mail-body');
    const status    = contentEl.querySelector('#mail-status');

    sendBtn.addEventListener('click', async () => {
      // Basic validation
      if (!fromInput.value.trim()) {
        status.style.color = 'var(--btn-close)';
        status.textContent = '⚠ Please enter your email.';
        fromInput.focus();
        return;
      }
      if (!body.value.trim()) {
        status.style.color = 'var(--btn-close)';
        status.textContent = '⚠ Message cannot be empty.';
        body.focus();
        return;
      }

      const originalText = sendBtn.textContent;
      sendBtn.textContent = 'Sending...';
      sendBtn.disabled = true;
      status.textContent = '';

      const formData = new FormData();
      formData.append('access_key', '00755055-49cd-4026-ad37-ac692638568c');
      formData.append('email', fromInput.value.trim());
      formData.append('subject', subject.value.trim() || 'Message from SavageOS');
      formData.append('message', body.value.trim());
      formData.append('from_name', 'SavageOS Visitor');

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
        const data = await response.json();

        if (response.ok) {
          status.style.color = 'var(--btn-maximize)';
          status.textContent = '✓ Message sent!';
          fromInput.value = '';
          subject.value = '';
          body.value = '';
        } else {
          status.style.color = 'var(--btn-close)';
          status.textContent = '✕ ' + (data.message || 'Send failed.');
        }
      } catch (err) {
        status.style.color = 'var(--btn-close)';
        status.textContent = '✕ Network error. Try again.';
      } finally {
        sendBtn.textContent = originalText;
        sendBtn.disabled = false;
      }
    });
  },

  onClose() {},
};
