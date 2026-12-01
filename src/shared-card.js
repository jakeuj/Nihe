import { renderCard } from './card-view.js';
import { cardTitle, decodeCard, isExpired } from './cards.js';
import { careInquiry, promoInquiry, setLineInquiry } from './line-inquiry.js';
import { element, shareOrCopy } from './ui.js';

const container = document.querySelector('#shared-card');
const bookingLink = document.querySelector('#book-card');
const shareButton = document.querySelector('#share-card');
const shareStatus = document.querySelector('#share-status');
let currentCard;
let expiryTimer;

function readLink() {
  clearTimeout(expiryTimer);
  shareStatus.textContent = '';
  let inquiry = null;
  try {
    currentCard = decodeCard(location.hash);
    renderCard(container, currentCard, 'h1');
    document.title = cardTitle(currentCard) + '｜Nihe';
    shareButton.hidden = false;
    if (currentCard.type === 'care') {
      inquiry = careInquiry(currentCard.items);
    } else if (!isExpired(currentCard.until)) {
      inquiry = promoInquiry(currentCard);
      const lastMoment = Date.parse(currentCard.until + 'T23:59:59.999+08:00');
      // Browser timeouts accept delays up to a signed 32-bit integer.
      expiryTimer = setTimeout(readLink, Math.min(lastMoment + 1 - Date.now(), 2 ** 31 - 1));
    }
  } catch {
    currentCard = null;
    document.title = '分享卡｜Nihe';
    shareButton.hidden = true;
    container.replaceChildren(
      element('h1', 'card-title', '無法開啟這張卡'),
      element('p', 'section-lede', '請向分享者確認完整連結，或回首頁查看所有護理。'),
    );
  }
  setLineInquiry(bookingLink, inquiry);
}

shareButton.addEventListener('click', () => {
  if (!currentCard) return;
  void shareOrCopy({ title: cardTitle(currentCard) + '｜Nihe', url: location.href }, shareStatus);
});
window.addEventListener('hashchange', readLink);
readLink();
