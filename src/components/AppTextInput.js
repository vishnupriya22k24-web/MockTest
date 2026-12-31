export function AppTextInput({
  id,
  label,
  type = 'text',
  name,
  placeholder = '',
  autocomplete,
  required = false,
  action = '',
}) {
  const actionMarkup = action
    ? `<button class="password-toggle" type="button" id="${action}" aria-label="Show password" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5S2.5 12 2.5 12Z" stroke="currentColor" stroke-width="1.8"/>
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.8"/>
        </svg>
      </button>`
    : '';

  return `
    <label class="app-text-input" for="${id}">
      <span>${label}</span>
      <span class="app-input-wrap">
        <input
          id="${id}"
          type="${type}"
          name="${name}"
          placeholder="${placeholder}"
          ${autocomplete ? `autocomplete="${autocomplete}"` : ''}
          ${required ? 'required' : ''}
        />
        ${actionMarkup}
      </span>
    </label>
  `;
}
