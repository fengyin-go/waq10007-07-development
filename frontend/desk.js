import { renderBulletin } from './bulletin.js';
import { submitHandoff } from './edition-handoff.js';
const draft = document.querySelector('#draft');
const article = document.querySelector('#published');
draft.value = localStorage.getItem('field-bulletin') ?? '<p>北岭步道开放</p>';
renderBulletin(article, draft.value);
document.querySelector('#save').addEventListener('click', () => {
  localStorage.setItem('field-bulletin', draft.value);
  renderBulletin(article, draft.value);
});

const edition = document.querySelector('#handoff-edition');
const result = document.querySelector('#handoff-result');
document.querySelector('#send-handoff').addEventListener('click', () => {
  try {
    const sent = submitHandoff(edition.value, article.innerHTML);
    result.textContent = `已送交 ${sent.title}，交接号 ${sent.id}`;
  } catch (error) {
    result.textContent = error.message;
  }
});
