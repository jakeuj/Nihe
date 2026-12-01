import { renderCard } from './card-view.js';
import { createCardLink, decodeCard, maxPrice, shareMessage } from './cards.js';
import { extras, homeUrl, treatments } from './catalog.js';
import { setupDraftBackup } from './draft-backup.js';
import { readDrafts, saveDrafts } from './drafts.js';
import { copyWithStatus, element } from './ui.js';

const forms = {
  care: document.querySelector('#care-form'),
  promo: document.querySelector('#promo-form'),
};
const careFields = forms.care.elements;
const promoFields = forms.promo.elements;
const treatmentSelect = careFields.namedItem('treatment');
const draftStatus = document.querySelector('#draft-status');
const livePreview = document.querySelector('#live-preview');
const editorStatus = document.querySelector('#editor-status');
const shareStatus = document.querySelector('#card-share-status');
const shareResults = document.querySelector('#share-results');
const copyLink = document.querySelector('#copy-card-link');
const qrResult = document.querySelector('#card-qr-result');
const qrStatus = document.querySelector('#card-qr-status');
const retryQr = document.querySelector('#retry-card-qr');
const openCard = document.querySelector('#open-card');
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const destination = new URL(import.meta.env.BASE_URL + 'card/', location.origin);

let mode = 'care';
let shareVersion = 0;
let shared;

function reportStorageUnavailable() {
  draftStatus.textContent = '此瀏覽器目前無法保存草稿。離開前可用「草稿備份」複製備份連結。';
}

function savedInput(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function readDraftForm(type) {
  const values = Object.fromEntries(new FormData(forms[type]));
  if (type === 'care') {
    values.extras = Object.fromEntries(extraFields.map(({ item, input, price }) => [
      item.id, { checked: input.checked, price: price.value },
    ]));
  }
  return values;
}

function saveDraft(type) {
  try {
    saveDrafts(localStorage, { [type]: readDraftForm(type) });
  } catch {
    reportStorageUnavailable();
  }
}

function extraRow(item) {
  const row = element('div', 'editor-extra');
  const label = element('label', 'check-label');
  const input = element('input');
  input.type = 'checkbox';
  label.append(input, element('span', '', item.name));

  const priceLabel = element('label', 'extra-price-label');
  const price = element('input');
  price.type = 'number';
  price.inputMode = 'numeric';
  price.min = '0';
  price.max = String(maxPrice);
  price.step = '1';
  price.required = true;
  price.setAttribute('aria-label', item.name + '價格（NT$）');
  priceLabel.append(element('span', '', 'NT$'), price);
  row.append(label, priceLabel);
  return { item, row, input, price };
}

for (const item of treatments) {
  const option = element('option', '', item.name);
  option.value = item.id;
  treatmentSelect.append(option);
}
const extraFields = extras.map(extraRow);
document.querySelector('#editor-extras').append(...extraFields.map(field => field.row));

const promoTextFields = [promoFields.namedItem('title'), promoFields.namedItem('details')];

function validatePromoText(field, revealError) {
  const error = document.getElementById(field.id + '-error');
  const missing = !field.value.trim();
  field.setCustomValidity(missing ? error.textContent : '');
  error.hidden = !(revealError && missing);
  if (error.hidden) {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  } else {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
  }
}

for (const field of promoTextFields) {
  field.addEventListener('invalid', () => validatePromoText(field, true));
  field.addEventListener('input', () => validatePromoText(field, field.hasAttribute('aria-invalid')));
}

function applyDraft(type, draft) {
  if (type === 'care') {
    const treatment = treatments.find(item => item.id === draft.treatment) ?? treatments[0];
    treatmentSelect.value = treatment.id;
    careFields.namedItem('price').value = savedInput(draft.price, String(treatment.price));
    careFields.namedItem('note').value = savedInput(draft.note);
    for (const { item, input, price } of extraFields) {
      const addon = draft.extras?.[item.id];
      input.checked = addon?.checked === true;
      price.disabled = !input.checked;
      price.value = savedInput(addon?.price, String(item.price));
    }
    return;
  }
  for (const field of ['title', 'details', 'price', 'until']) {
    promoFields.namedItem(field).value = savedInput(draft[field]);
  }
  for (const field of promoTextFields) validatePromoText(field, false);
}

let savedDrafts = { care: {}, promo: {} };
try {
  savedDrafts = readDrafts(localStorage);
} catch {
  reportStorageUnavailable();
}
for (const type of Object.keys(forms)) {
  applyDraft(type, savedDrafts[type]);
}
function draftCard() {
  if (mode === 'care') {
    const treatment = treatments.find(item => item.id === treatmentSelect.value);
    const addons = extraFields.filter(field => field.input.checked).map(({ item, price }) => ({
      name: item.name,
      price: price.valueAsNumber,
    }));
    return {
      v: 1,
      type: 'care',
      items: [{ name: treatment.name, price: careFields.namedItem('price').valueAsNumber }, ...addons],
      note: careFields.namedItem('note').value.trim(),
    };
  }

  const price = promoFields.namedItem('price');
  return {
    v: 1,
    type: 'promo',
    title: promoFields.namedItem('title').value.trim(),
    details: promoFields.namedItem('details').value.trim(),
    price: price.value === '' ? null : price.valueAsNumber,
    until: promoFields.namedItem('until').value,
  };
}

function refreshPreview() {
  shareVersion += 1;
  shared = null;
  shareResults.hidden = true;
  editorStatus.textContent = '';
  shareStatus.textContent = '';

  if (forms[mode].matches(':invalid')) {
    livePreview.replaceChildren(
      element('p', 'card-brand', 'Nihe'),
      element('p', 'section-lede', '填妥欄位後，即可查看卡片。'),
    );
    return;
  }
  renderCard(livePreview, draftCard());
}

async function prepareQr(url, request) {
  qrResult.hidden = true;
  retryQr.hidden = true;
  qrStatus.textContent = '正在準備 QR Code。';
  try {
    const { default: QRCode } = await import('qrcode');
    if (request !== shareVersion) return;
    const canvas = await QRCode.toCanvas(url, { errorCorrectionLevel: 'M', margin: 4, scale: 12 });
    if (request !== shareVersion) return;
    // Keep the full-resolution bitmap for download and let CSS size the preview.
    canvas.style.removeProperty('width');
    canvas.style.removeProperty('height');
    canvas.id = 'card-qr';
    canvas.setAttribute('aria-label', '這張分享卡的 QR Code');
    canvas.setAttribute('role', 'img');
    document.querySelector('#card-qr').replaceWith(canvas);
    shared.canvas = canvas;
    qrResult.hidden = false;
    qrStatus.textContent = '';
  } catch {
    if (request !== shareVersion) return;
    qrStatus.textContent = 'QR Code 未能產生，仍可複製連結。';
    retryQr.hidden = false;
  }
}

for (const [type, form] of Object.entries(forms)) {
  form.addEventListener('input', event => {
    if (event.target === treatmentSelect) {
      const treatment = treatments.find(item => item.id === treatmentSelect.value);
      careFields.namedItem('price').value = String(treatment.price);
    }
    if (type === 'care') {
      for (const { input, price } of extraFields) price.disabled = !input.checked;
    }
    saveDraft(type);
    refreshPreview();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    saveDraft(type);
    const request = ++shareVersion;
    const card = draftCard();
    editorStatus.textContent = '';
    shareStatus.textContent = '';
    try {
      const url = createCardLink(card, destination);
      const snapshot = decodeCard(new URL(url).hash);
      shared = { url, snapshot, canvas: null };
      openCard.href = url;
      shareResults.hidden = false;
      copyLink.focus();
      void prepareQr(url, request);
      editorStatus.textContent = '分享卡已產生。';
    } catch (error) {

      shared = null;
      shareResults.hidden = true;
      editorStatus.textContent = error.message || '未能產生分享卡。';
    }
  });
}

function selectMode(type) {
  mode = type;
  for (const candidate of modeButtons) {
    candidate.setAttribute('aria-pressed', String(candidate.dataset.mode === mode));
  }
  for (const [key, form] of Object.entries(forms)) form.hidden = key !== mode;
  refreshPreview();
}

for (const button of modeButtons) {
  button.addEventListener('click', () => {
    if (mode !== button.dataset.mode) selectMode(button.dataset.mode);
  });
}

retryQr.addEventListener('click', () => {
  if (!shared) return;
  copyLink.focus();
  void prepareQr(shared.url, ++shareVersion);
});

copyLink.addEventListener('click', () => {
  const card = shared;
  if (card) void copyWithStatus(card.url, shareStatus, '已複製分享連結。', () => card === shared);
});
document.querySelector('#copy-card-message').addEventListener('click', () => {
  const card = shared;
  if (card) void copyWithStatus(shareMessage(card.snapshot, card.url), shareStatus, '已複製分享文案。', () => card === shared);
});
document.querySelector('#download-card-qr').addEventListener('click', () => {
  if (!shared?.canvas) return;
  const link = element('a');
  link.href = shared.canvas.toDataURL('image/png');
  link.download = 'Nihe-分享卡-QR.png';
  link.click();
});

const promotionUrls = {
  line: 'https://line.me/R/ti/p/@695nodop',
  home: homeUrl,
};

for (const button of document.querySelectorAll('[data-promotion-copy]')) {
  const status = button.closest('.promotion-copy').querySelector('.status');
  const message = document.getElementById(button.dataset.promotionMessage);
  const url = promotionUrls[button.dataset.promotionCopy];
  const clipboardText = message ? message.textContent.trim() + '\n' + url : url;
  const confirmation = message ? '已複製文案與店卡連結。' : '已複製連結。';

  button.addEventListener('click', () => {
    status.textContent = '';
    void copyWithStatus(clipboardText, status, confirmation);
  });
  button.hidden = false;
}

refreshPreview();
document.querySelector('[data-enhanced]').hidden = false;

setupDraftBackup({
  destination: new URL(import.meta.env.BASE_URL + 'studio/', location.origin),
  getDrafts: () => ({ care: readDraftForm('care'), promo: readDraftForm('promo') }),
  restoreDrafts(updates) {
    try {
      saveDrafts(localStorage, updates);
    } catch {
      reportStorageUnavailable();
      throw new Error('此瀏覽器目前無法保存草稿。請保留備份連結，稍後再試。');
    }
    const types = Object.keys(updates);
    for (const type of types) applyDraft(type, updates[type]);
    selectMode(types.includes(mode) ? mode : types[0]);
  },
});
