import test from 'node:test';
import assert from 'node:assert/strict';
import { productFromHtml, productProblem, isAvailable } from '../lib/product.mjs';

const page = availability => `<html><head><script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Product', name: 'Rechargeable Bullet Vibrator',
  offers: { '@type': 'Offer', price: '15000', priceCurrency: 'NGN', availability },
})}</script></head></html>`;

test('a product marked InStock counts as in stock', () => {
  const p = productFromHtml(page('https://schema.org/InStock'));
  assert.equal(p.inStock, true);
  assert.equal(productProblem({ price: 15000 }, p), null);
});

test('a product marked LimitedAvailability counts as in stock, so its post is not held', () => {
  const p = productFromHtml(page('https://schema.org/LimitedAvailability'));
  assert.equal(p.inStock, true);
  assert.equal(p.availability, 'LimitedAvailability');
  assert.equal(productProblem({ price: 15000 }, p), null);
});

test('a product marked OutOfStock still holds its post', () => {
  const p = productFromHtml(page('https://schema.org/OutOfStock'));
  assert.equal(p.inStock, false);
  assert.match(productProblem({ price: 15000 }, p), /OutOfStock/);
});

test('a product with no availability still holds its post', () => {
  const p = productFromHtml(page(undefined));
  assert.equal(p.inStock, false);
  assert.ok(productProblem({ price: 15000 }, p));
});

test('an older snapshot entry saved as LimitedAvailability with inStock false is read as in stock', () => {
  const old = { name: 'Rechargeable Bullet Vibrator', price: 15000, inStock: false, availability: 'LimitedAvailability' };
  assert.equal(isAvailable(old), true);
  assert.equal(productProblem({ price: 15000 }, old), null);
});

test('a price change still holds the post when the product is in limited availability', () => {
  const p = productFromHtml(page('https://schema.org/LimitedAvailability'));
  assert.match(productProblem({ price: 12000 }, p), /costs ₦15,000/);
});
