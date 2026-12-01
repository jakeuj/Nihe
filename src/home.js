import { extras, homeUrl, money, sumPrices, treatments } from './catalog.js';
import { careInquiry, setLineInquiry } from './line-inquiry.js';
import { copyWithStatus, element, shareOrCopy } from './ui.js';

const form = document.querySelector('#care-picker');
const extraFieldset = document.querySelector('#extra-fieldset');
const extraCount = document.querySelector('#extra-count');
const lines = document.querySelector('#selection-lines');
const empty = document.querySelector('#selection-empty');
const total = document.querySelector('#selection-total');
const bookingLink = document.querySelector('#book-selection');
const copyButton = document.querySelector('#copy-selection');
const selectionStatus = document.querySelector('#selection-status');
const shareButton = document.querySelector('#share-home');

function selectedItems() {
  const data = new FormData(form);
  const treatment = treatments.find(item => item.id === data.get('treatment'));
  if (!treatment) return [];

  const extraIds = data.getAll('extra');
  return [treatment, ...extras.filter(item => extraIds.includes(item.id))];
}

function renderSelection() {
  const hasTreatment = Boolean(form.querySelector('input[name="treatment"]:checked'));
  extraFieldset.disabled = !hasTreatment;
  const items = selectedItems();
  extraCount.textContent = items.length > 1 ? `（已選 ${items.length - 1} 項）` : '（選填）';
  lines.replaceChildren(...items.map(item => {
    const row = element('li');
    row.append(element('span', '', item.name), element('span', '', money(item.price)));
    return row;
  }));

  empty.hidden = hasTreatment;
  lines.hidden = !hasTreatment;
  setLineInquiry(bookingLink, hasTreatment ? careInquiry(items) : null);
  copyButton.disabled = !hasTreatment;
  const amount = hasTreatment ? money(sumPrices(items)) : '—';
  if (total.textContent !== amount) total.textContent = amount;
  selectionStatus.textContent = '';
}

form.addEventListener('change', renderSelection);
form.addEventListener('submit', event => event.preventDefault());
copyButton.addEventListener('click', () => {
  const items = selectedItems();
  if (!items.length) return;

  const details = items.map(item => item.name + '　' + money(item.price));
  const text = ['Nihe｜我的護理搭配', ...details, '搭配金額　' + money(sumPrices(items)), homeUrl].join('\n');
  void copyWithStatus(text, selectionStatus, '已複製，可以貼到 LINE 跟 Nihe 聊聊這套搭配。');
});
shareButton.addEventListener('click', () => {
  void shareOrCopy({ title: 'Nihe｜客製化臉部養護', url: homeUrl }, document.querySelector('#share-status'));
});

document.querySelector('#treatment-fieldset').disabled = false;
renderSelection();
document.querySelector('#selection-fallback').hidden = true;
document.querySelector('.summary-panel').hidden = false;
document.querySelector('.extra-disclosure').open = !window.matchMedia('(max-width: 44rem)').matches;
shareButton.hidden = false;
