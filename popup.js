const input = document.getElementById('filter-words');

//! typing effect
const keywords = [
  'hustle', 'grind', 'grateful to announce', 'humbled',
  'synergy', 'award', 'comment', 'top voice', 'blessed',
  'milestone', 'excited to share', 'open to work'
];

let keywordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const current = keywords[keywordIndex];
  if (isDeleting) { charIndex--; } else { charIndex++; }
  input.placeholder = current.slice(0, charIndex);
  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; type(); }, 1500);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    keywordIndex = (keywordIndex + 1) % keywords.length;
  }
  setTimeout(type, isDeleting ? 60 : 100);
}

type();

//! load saved states when popup opens
chrome.storage.local.get([
  'hideDescription', 'hideImages', 'hideVideos',
  'hidePromoted', 'hideSuggested', 'keywords'
], (data) => {
  document.getElementById('hideDescription').checked = data.hideDescription || false;
  document.getElementById('hideImages').checked = data.hideImages || false;
  document.getElementById('hideVideos').checked = data.hideVideos || false;
  document.getElementById('hidePromoted').checked = data.hidePromoted || false;
  document.getElementById('hideSuggested').checked = data.hideSuggested || false;
  document.getElementById('filter-words').value = data.keywords?.join(', ') || '';
});

//! save states when apply is clicked
document.getElementById('apply').addEventListener('click', () => {
  const rawInput = document.getElementById('filter-words').value;
  const keywordList = rawInput.split(',').map(k => k.trim()).filter(k => k.length > 0);

  chrome.storage.local.set({
    hideDescription: document.getElementById('hideDescription').checked,
    hideImages: document.getElementById('hideImages').checked,
    hideVideos: document.getElementById('hideVideos').checked,
    hidePromoted: document.getElementById('hidePromoted').checked,
    hideSuggested: document.getElementById('hideSuggested').checked,
    keywords: keywordList
  });
});