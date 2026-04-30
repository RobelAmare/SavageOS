/* ============================================
   MAIL — Contact compose window
   ============================================ */

export const mailApp = {
  getWindowConfig() {
    return { title: 'New Message', width: 520, height: 400, minWidth: 380, minHeight: 300 };
  },

  render() {
    return `<div class="mail-compose">
      <div class="mail-field">
        <span class="mail-field-label">To:</span>
        <span style="color:var(--text-primary);font-weight:500;padding:var(--space-1);">robelamare33@gmail.com</span>
      </div>
      <div class="mail-field">
        <span class="mail-field-label">Subject:</span>
        <input class="mail-field-input" id="mail-subject" type="text" placeholder="What's this about?"/>
      </div>
      <textarea class="mail-body" id="mail-body" placeholder="Write your message here..."></textarea>
      <div class="mail-toolbar">
        <button class="mail-send" id="mail-send-btn">Send Message</button>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const sendBtn = contentEl.querySelector('#mail-send-btn');
    const subject = contentEl.querySelector('#mail-subject');
    const body = contentEl.querySelector('#mail-body');

    sendBtn.addEventListener('click', () => {
      const subjectVal = encodeURIComponent(subject.value || 'Hello from SavageOS');
      const bodyVal = encodeURIComponent(body.value || '');
      window.open(`mailto:robelamare33@gmail.com?subject=${subjectVal}&body=${bodyVal}`, '_self');
    });
  },

  onClose() {},
};
