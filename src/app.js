import theme from './theme/theme.js';
import { AppTextInput } from './components/AppTextInput.js';
import { AppButton } from './components/AppButton.js';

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
          <button class="signup-button" type="button" id="signup-button">
            Sign up
          </button>
        </div>
      </section>

      <section class="illustration-card" aria-label="LittleCoders robot illustration">
        <span class="code-chip chip-one" aria-hidden="true">&lt;/&gt;</span>
        ${robotIllustration()}
        <span class="code-chip chip-two" aria-hidden="true">✓</span>
      </section>

    </main>
  `;
}

function authScreen(type) {
  const isLogin = type === 'login';
  if (isLogin) {
    return loginScreen();
  }

  const title = 'Join LittleCoders!';
  const intro = 'Create an account and start learning through play.';
  const action = 'Create account';
  const switchText = 'Already have an account?';
  const switchAction = 'Log in';
  const switchRoute = 'login';

  return `
    <main class="auth-page">
      <button class="back-button" type="button" id="back-button" aria-label="Back to welcome screen">
        ← Back
      </button>
      <section class="auth-card" aria-labelledby="auth-title">
        <p class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M14 4l-4 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          LittleCoders
        </p>
        <h1 id="auth-title">${title}</h1>
        <p class="auth-intro">${intro}</p>
        <form class="auth-form" id="auth-form">
          ${isLogin ? '' : `
            <label>
              Your name
              <input type="text" name="name" autocomplete="name" placeholder="Coder name" required />
            </label>
          `}
          <label>
            Email
            <input type="email" name="email" autocomplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" name="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}" placeholder="At least 6 characters" minlength="6" required />
          </label>
          <button class="login-button auth-submit" type="submit">${action}</button>
        </form>
        <p class="auth-switch">
          ${switchText}
          <button type="button" id="switch-button" data-route="${switchRoute}">${switchAction}</button>
        </p>
      </section>
    </main>
  `;
}

function loginScreen() {
  return `
    <main class="login-page">
      <button class="back-button" type="button" id="back-button" aria-label="Back to welcome screen">
        ← Back
      </button>

      <section class="login-card" aria-labelledby="login-title">
        <div class="login-brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M14 4l-4 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span>LittleCoders</span>
        </div>

        <h1 id="login-title">Welcome back!</h1>
        <p class="login-intro">Log in and continue your coding adventure.</p>

        <form class="login-form" id="login-form">
          ${AppTextInput({
            id: 'login-identity',
            label: 'Email or username',
            name: 'identity',
            placeholder: 'Enter email or username',
            autocomplete: 'username',
            required: true,
          })}

          ${AppTextInput({
            id: 'login-password',
            label: 'Password',
            type: 'password',
            name: 'password',
            placeholder: 'Enter your password',
            autocomplete: 'current-password',
            required: true,
            action: 'password-toggle',
          })}

          <a class="forgot-link" href="#forgot-password">Forgot password?</a>

          ${AppButton({
            id: 'login-submit',
            text: 'Log in',
            type: 'submit',
            variant: 'primary',
          })}
        </form>

        <p class="login-register">
          New here?
          <button type="button" id="register-button" data-route="signup">Register</button>
        </p>
      </section>
    </main>
  `;
}

function getRoute() {
  const route = window.location.hash.slice(1);
  return route === 'login' || route === 'signup' || route === 'forgot-password'
    ? route
    : 'welcome';
}

function navigate(route) {
  window.location.hash = route === 'welcome' ? '' : route;
}

function mountRoute() {
  const root = document.getElementById('root');
  if (!root) {
    return;
  }

  const route = getRoute();

  if (route === 'welcome') {
    root.innerHTML = App();
  } else if (route === 'forgot-password') {
    root.innerHTML = `
      <main class="login-page">
        <button class="back-button" type="button" id="back-button" aria-label="Back to login">
          ← Back
        </button>
        <section class="login-card" aria-labelledby="forgot-title">
          <h1 id="forgot-title">Reset your password</h1>
          <p class="login-intro">Enter your email and we’ll help you get back to coding.</p>
          <form class="login-form" id="forgot-form">
            ${AppTextInput({
              id: 'forgot-email',
              label: 'Email',
              type: 'email',
              name: 'email',
              placeholder: 'you@example.com',
              autocomplete: 'email',
              required: true,
            })}
            ${AppButton({
              text: 'Send reset link',
              type: 'submit',
              variant: 'primary',
            })}
          </form>
        </section>
      </main>
    `;
  } else {
    root.innerHTML = authScreen(route);
  }

  const loginButton = document.getElementById('login-button');
  const signupButton = document.getElementById('signup-button');
  const backButton = document.getElementById('back-button');
  const switchButton = document.getElementById('switch-button');
  const registerButton = document.getElementById('register-button');
  const authForm = document.getElementById('auth-form');
  const loginForm = document.getElementById('login-form');
  const forgotForm = document.getElementById('forgot-form');
  const passwordInput = document.getElementById('login-password');
  const passwordToggle = document.getElementById('password-toggle');

  loginButton?.addEventListener('click', () => navigate('login'));
  signupButton?.addEventListener('click', () => navigate('signup'));
  backButton?.addEventListener('click', () =>
    navigate(route === 'forgot-password' ? 'login' : 'welcome'),
  );
  switchButton?.addEventListener('click', () => navigate(switchButton.dataset.route));
  registerButton?.addEventListener('click', () => navigate(registerButton.dataset.route));
  authForm?.addEventListener('submit', (event) => {
    event.preventDefault();
  });
  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
  });
  forgotForm?.addEventListener('submit', (event) => {
    event.preventDefault();
  });
  passwordToggle?.addEventListener('click', () => {
    if (!passwordInput) {
      return;
    }
    const shouldShow = passwordInput.type === 'password';
    passwordInput.type = shouldShow ? 'text' : 'password';
    passwordToggle.setAttribute('aria-pressed', String(shouldShow));
    passwordToggle.setAttribute(
      'aria-label',
      shouldShow ? 'Hide password' : 'Show password',
    );
  });
}

function mountApp() {
  mountRoute();
  window.addEventListener('hashchange', mountRoute);
}

if (typeof document !== 'undefined') {
  mountApp();
}
