import { extras, money, storedValue, treatments } from '../src/catalog.js';

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function itemOption(item, isMain) {
  const kind = isMain ? 'treatment' : 'extra';
  const id = kind + '-' + escapeHtml(item.id);
  const descriptions = isMain ? `${id}-duration ${id}-description` : `${id}-description`;
  const duration = item.minutes ? item.minutes + ' 分鐘' : '時間待確認';
  return `<label class="${kind}-option" for="${id}">
    <input class="choice-input" id="${id}" type="${isMain ? 'radio' : 'checkbox'}" name="${kind}" value="${escapeHtml(item.id)}"
      aria-labelledby="${id}-name ${id}-price" aria-describedby="${descriptions}">
    <span class="option-info">
      <strong class="option-name" id="${id}-name">${escapeHtml(item.name)}</strong>
      <span class="option-description" id="${id}-description">${escapeHtml(item.description)}</span>
    </span>
    ${isMain ? `<span class="duration" id="${id}-duration">${escapeHtml(duration)}</span>` : ''}
    <span class="option-price" id="${id}-price">${money(item.price)}</span>
  </label>`;
}

export function catalogHtml() {
  const fragments = {
    treatments: treatments.map(item => itemOption(item, true)).join('\n'),
    extras: extras.map(item => itemOption(item, false)).join('\n'),
    plans: storedValue.map(plan => `<tr><td>${money(plan.amount)}</td><td>${money(plan.bonus)}</td><td>${escapeHtml(plan.months)} 個月</td></tr>`).join('\n'),
  };
  return {
    name: 'nihe-catalog-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(/<!-- catalog:(treatments|extras|plans) -->/g, (_, key) => fragments[key]);
      },
    },
  };
}
