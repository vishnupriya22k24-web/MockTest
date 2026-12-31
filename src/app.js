import theme from './theme/theme.js';

function robotIllustration() {
  return `
    <div class="robot" aria-label="Friendly purple coding robot" role="img">
      <div class="antenna"></div>
      <div class="ear ear-left"></div>
      <div class="ear ear-right"></div>
      <div class="robot-head">
        <div class="face">
          <span class="eye eye-left"></span>
          <span class="eye eye-right"></span>
          <span class="smile"></span>
        </div>
      </div>
      <div class="arm arm-left"></div>
      <div class="arm arm-right"></div>
      <div class="robot-body">
        <div class="robot-panel"></div>
      </div>
    </div>
  `;
}

export function App() {
  return `
    <main class="welcome-page" style="
      --lc-primary:${theme.colors.primary.main};
      --lc-secondary:${theme.colors.secondary.main};
      --lc-success:${theme.colors.success.main};
      --lc-warning:${theme.colors.warning.main};
      --lc-error:${theme.colors.error.main};
    ">
      <section class="welcome-content" aria-labelledby="welcome-title">
        <p class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M14 4l-4 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          LittleCoders
        </p>

        <h1 class="tagline" id="welcome-title">
          Learn coding
          <span class="tagline-accent">through play!</span>
        </h1>

        <p class="intro">
          Turn big ideas into tiny adventures. Solve colourful puzzles,
          build clever projects and discover how programming brings
          imagination to life.
        </p>

        <div class="welcome-actions">
          <button class="login-button" type="button" id="login-button">
            Log in
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      <section class="illustration-card" aria-label="LittleCoders robot illustration">
        <span class="code-chip chip-one" aria-hidden="true">&lt;/&gt;</span>
        ${robotIllustration()}
        <span class="code-chip chip-two" aria-hidden="true">✓</span>
      </section>

      <div class="login-toast" id="login-toast" role="status" aria-live="polite">
        Ready for your next coding adventure!
      </div>
    </main>
  `;
}

function mountApp() {
  const root = document.getElementById('root');
  if (!root) {
    return;
  }

  root.innerHTML = App();

  const loginButton = document.getElementById('login-button');
  const toast = document.getElementById('login-toast');
  let toastTimer;

  loginButton?.addEventListener('click', () => {
    toast?.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast?.classList.remove('visible');
    }, 2800);

    window.dispatchEvent(new CustomEvent('littlecoders:login'));
  });
}

if (typeof document !== 'undefined') {
  mountApp();
}
