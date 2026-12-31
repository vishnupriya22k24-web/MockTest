export function AppButton({
  id,
  text,
  type = 'button',
  variant = 'primary',
  icon = '',
}) {
  return `
    <button
      class="app-button app-button--${variant}"
      type="${type}"
      ${id ? `id="${id}"` : ''}
    >
      <span>${text}</span>
      ${icon}
    </button>
  `;
}
