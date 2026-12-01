import assert from 'node:assert/strict';
import { test } from 'node:test';
import { careInquiry, promoInquiry } from '../src/line-inquiry.js';

test('a care inquiry uses the item names and prices from the supplied quote', () => {
  const items = [{ name: '舊版保濕', price: 880 }, { name: '加強舒壓', price: 120 }];
  assert.equal(careInquiry(items), '你好，我想詢問舊版保濕＋加強舒壓的可約時段，搭配金額為 NT$ 1,000。');
});

test('a promotion inquiry distinguishes free admission from an unspecified price', () => {
  const promo = { title: '秋冬保濕', until: '2028-02-29', price: null };
  assert.equal(promoInquiry(promo), '你好，我想詢問「秋冬保濕」的可約時段，活動至 2028-02-29。');
  assert.match(promoInquiry({ ...promo, price: 0 }), /優惠價為 NT\$ 0。$/);
});
