/* ============================================
   ABOUT — Profile display (System Preferences style)
   ============================================ */

export const aboutApp = {
  getWindowConfig() {
    return { title: 'About — Robel Amare', width: 420, height: 520, minWidth: 360, minHeight: 400 };
  },

  render() {
    return `<div class="about-app">
      <img src="./assets/images/logo.png" alt="Robel Amare" class="about-app-logo"/>
      <h2 class="about-app-name">Robel Amare</h2>
      <div class="about-app-role">Software Developer · System Designer</div>

      <div class="about-app-quote">
        "The goal is to turn data into information, and information into insight."
      </div>

      <div class="about-app-info">
        <div class="about-app-row">
          <span class="about-app-row-label">Location</span>
          <span class="about-app-row-value">📍 Addis Ababa, Ethiopia</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Focus</span>
          <span class="about-app-row-value">Deep Learning · Computer Vision</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Exploring</span>
          <span class="about-app-row-value">GANs · LLMs · Neural Architecture Search</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Languages</span>
          <span class="about-app-row-value">Python · TypeScript · JavaScript</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Frameworks</span>
          <span class="about-app-row-value">React · Next.js · Flask · TensorFlow</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Tools</span>
          <span class="about-app-row-value">Docker · Git · CI/CD · Linux</span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Email</span>
          <span class="about-app-row-value"><a href="mailto:robelamare33@gmail.com" style="color:var(--accent-primary)">robelamare33@gmail.com</a></span>
        </div>
        <div class="about-app-row">
          <span class="about-app-row-label">Phone</span>
          <span class="about-app-row-value"><a href="tel:+251915699863" style="color:var(--accent-primary)">+251 915 699 863</a></span>
        </div>
      </div>
    </div>`;
  },

  onInit() {},
  onClose() {},
};
