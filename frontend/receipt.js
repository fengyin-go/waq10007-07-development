import { renderBulletin } from './bulletin.js';
import { readHandoffs, receiveHandoff } from './edition-handoff.js';

const chooser = document.querySelector('#edition');
const status = document.querySelector('#receipt-status');
const preview = document.querySelector('#receipt-preview');
const receive = document.querySelector('#receive');

for (const handoff of readHandoffs()) {
  chooser.add(new Option(handoff.title, handoff.id));
}

function showHandoff(item) {
  renderBulletin(preview, item?.body ?? '');
  if (!item) {
    status.textContent = '请选择待签领纸样。';
  } else if (item.receivedAt) {
    status.textContent = `已签领 ${item.title}，回执号 ${item.id}`;
  } else {
    status.textContent = `待签领 ${item.title}`;
  }
  receive.disabled = !item || Boolean(item.receivedAt);
}

chooser.addEventListener('change', () => {
  showHandoff(readHandoffs().find(item => item.id === chooser.value));
});
receive.addEventListener('click', () => {
  try {
    showHandoff(receiveHandoff(chooser.value));
  } catch (error) {
    status.textContent = error.message;
  }
});
showHandoff(null);
