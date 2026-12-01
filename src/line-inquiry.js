import { money, sumPrices } from './catalog.js';

export function careInquiry(items) {
  const names = items.map(item => item.name).join('＋');
  return `你好，我想詢問${names}的可約時段，搭配金額為 ${money(sumPrices(items))}。`;
}

export function promoInquiry(card) {
  const price = card.price === null ? '' : `，優惠價為 ${money(card.price)}`;
  return `你好，我想詢問「${card.title}」的可約時段，活動至 ${card.until}${price}。`;
}

export function setLineInquiry(link, message) {
  link.hidden = !message;
  if (message) {
    link.href = 'https://line.me/R/oaMessage/%40695nodop/?' + encodeURIComponent(message.toWellFormed());
  } else {
    link.removeAttribute('href');
  }
}
