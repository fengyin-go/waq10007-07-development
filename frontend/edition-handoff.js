import { renderBulletin } from './bulletin.js';

const key = 'journal-desk:bulletin-handoffs';

export function readHandoffs() {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeHandoffs(handoffs) {
  localStorage.setItem(key, JSON.stringify(handoffs));
}

export function submitHandoff(edition, draft) {
  const title = edition.trim();
  if (!title) throw new Error('请填写交接刊次。');

  const fragment = document.createElement('article');
  renderBulletin(fragment, draft);
  if (!fragment.textContent.trim()) throw new Error('没有可交接的公开正文。');

  const handoffs = readHandoffs();
  const item = { id: crypto.randomUUID(), title, body: fragment.innerHTML, receivedAt: null };
  writeHandoffs([...handoffs, item]);
  return item;
}

export function receiveHandoff(id) {
  const handoffs = readHandoffs();
  const item = handoffs.find(handoff => handoff.id === id);
  if (!item) throw new Error('找不到所选交接单。');
  if (item.receivedAt) return item;

  item.receivedAt = new Date().toISOString();
  writeHandoffs(handoffs);
  return item;
}
