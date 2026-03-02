// ============================================
// reopenai.net — Interactive Chat Script
// ============================================

// Copy email to clipboard
function copyEmail() {
  navigator.clipboard.writeText('loading800@gmail.com').then(() => {
    const badge = document.getElementById('emailBadge');
    const hint = document.getElementById('copyHint');
    badge.classList.add('copied');
    hint.textContent = 'Copied! ✓';
    setTimeout(() => {
      badge.classList.remove('copied');
      hint.textContent = 'Click to copy';
    }, 2000);
  });
}

const CONTACTS = [
  {
    id: 'elon',
    name: 'Elon Musk',
    initials: 'EM',
    color: 'linear-gradient(135deg, #1DA1F2, #0d8bd9)',
    preview: 'funding secured.',
    time: '2:08 PM',
    unread: true,
    messages: [
      { type: 'date', text: 'Today' },
      { type: 'sent', text: 'Just grabbed reopenai.net 🚀', time: '1:42 PM' },
      { type: 'received', text: 'wait you actually bought it?', time: '1:43 PM' },
      { type: 'sent', text: 'yep. it was right there. nobody took it.', time: '1:44 PM' },
      { type: 'received', text: 'how much for reopenai.net?', time: '1:45 PM' },
      { type: 'sent', text: 'name your price to loading800@gmail.com 📩', time: '1:46 PM' },
      { type: 'sent', text: '(Doge accepted 🐕)', time: '1:46 PM' },
      { type: 'received', text: 'funding secured.', time: '2:08 PM', reaction: '😂' },
    ],
  },
  {
    id: 'sam',
    name: 'Sam Altman',
    initials: 'SA',
    color: 'linear-gradient(135deg, #10a37f, #1a7f64)',
    preview: 'I can offer you GPT-6 access...',
    time: '12:31 PM',
    unread: true,
    messages: [
      { type: 'date', text: 'Today' },
      { type: 'received', text: 'Hey, we might actually need that domain...', time: '12:22 PM' },
      { type: 'sent', text: 'lol you guys should have thought of that sooner', time: '12:23 PM' },
      { type: 'received', text: "the board didn't approve that purchase in time 😤", time: '12:24 PM' },
      { type: 'sent', text: "Always Open. Email offers to loading800@gmail.com 💌", time: '12:25 PM' },
      { type: 'received', text: 'I can offer you early GPT-6 access instead?', time: '12:30 PM' },
      { type: 'sent', text: "Hmm tempting but I'll need real money too 😅", time: '12:31 PM' },
      { type: 'received', text: 'what if GPT-6 can make you money', time: '12:31 PM', reaction: '🤔' },
    ],
  },
  {
    id: 'tim',
    name: 'Tim Cook',
    initials: 'TC',
    color: 'linear-gradient(135deg, #a2aaad, #555)',
    preview: 'This would be magical.',
    time: '11:05 AM',
    unread: false,
    messages: [
      { type: 'date', text: 'Today' },
      { type: 'received', text: 'We think reopenai.net could be really magical for Apple Intelligence.', time: '10:55 AM' },
      { type: 'sent', text: "the domain that's more Pro than the MacBook Pro?", time: '10:56 AM' },
      { type: 'received', text: "We'd like to make you an offer.", time: '10:58 AM' },
      { type: 'sent', text: 'Sure, we can discuss. Email loading800@gmail.com ✉️', time: '10:59 AM' },
      { type: 'sent', text: 'But I gotta warn you, the starting price is 1 Apple Vision Pro 😎', time: '11:00 AM' },
      { type: 'received', text: 'This would be magical.', time: '11:05 AM', reaction: '👍' },
    ],
  },
  {
    id: 'zuck',
    name: 'Mark Zuckerberg',
    initials: 'MZ',
    color: 'linear-gradient(135deg, #1877F2, #0d65d9)',
    preview: "I'll fight you for it in the octagon.",
    time: '9:47 AM',
    unread: true,
    messages: [
      { type: 'date', text: 'Today' },
      { type: 'received', text: 'Yo, sell me reopenai.net', time: '9:40 AM' },
      { type: 'sent', text: "isn't Meta AI enough for you? 😂", time: '9:41 AM' },
      { type: 'received', text: 'I will literally fight you for it in the octagon 🥊', time: '9:42 AM' },
      { type: 'sent', text: 'how about you just email loading800@gmail.com instead', time: '9:43 AM' },
      { type: 'sent', text: 'less bruises, faster response', time: '9:43 AM' },
      { type: 'received', text: 'fine. but my offer expires when threads gets 2 billion users', time: '9:47 AM', reaction: '😆' },
    ],
  },
  {
    id: 'satya',
    name: 'Satya Nadella',
    initials: 'SN',
    color: 'linear-gradient(135deg, #00a4ef, #737373)',
    preview: "We'll integrate it with Copilot.",
    time: 'Yesterday',
    unread: false,
    messages: [
      { type: 'date', text: 'Yesterday' },
      { type: 'received', text: 'reopenai.net would complement our OpenAI partnership nicely.', time: '4:10 PM' },
      { type: 'sent', text: 'wait, don\'t you already have a partnership with the actual OpenAI?', time: '4:12 PM' },
      { type: 'received', text: 'We like to have backups. loading800@gmail.com?', time: '4:15 PM' },
      { type: 'sent', text: "that's the spirit! yes, email your offer there 🎯", time: '4:16 PM' },
      { type: 'received', text: "We'll integrate it with Copilot.", time: '4:20 PM' },
    ],
  },
  {
    id: 'jensen',
    name: 'Jensen Huang',
    initials: 'JH',
    color: 'linear-gradient(135deg, #76b900, #4a8500)',
    preview: 'I need more GPUs for this deal.',
    time: 'Yesterday',
    unread: false,
    messages: [
      { type: 'date', text: 'Yesterday' },
      { type: 'received', text: '*wears leather jacket* I want reopenai.net.', time: '3:00 PM' },
      { type: 'sent', text: 'Jensen! love the jacket. how many H100s are we talking?', time: '3:02 PM' },
      { type: 'received', text: 'I was thinking more like an autographed leather jacket', time: '3:05 PM' },
      { type: 'sent', text: 'tempting, but email loading800@gmail.com with a real offer 😂', time: '3:06 PM' },
      { type: 'received', text: 'I need more GPUs to process this negotiation.', time: '3:10 PM', reaction: '🔥' },
    ],
  },
];

// ---- State ----
let activeContactId = 'elon';

// ---- Render Contacts ----
function renderContacts() {
  const list = document.getElementById('contactList');
  list.innerHTML = '';

  CONTACTS.forEach((c) => {
    const div = document.createElement('div');
    div.className = `contact-item${c.id === activeContactId ? ' active' : ''}`;
    div.onclick = () => switchChat(c.id);

    div.innerHTML = `
      <div class="avatar" style="background: ${c.color}">
        ${c.initials}
        ${c.unread ? '<div class="unread-dot"></div>' : ''}
      </div>
      <div class="contact-info">
        <div class="contact-name">${c.name}</div>
        <div class="contact-preview">${c.preview}</div>
      </div>
      <div class="contact-meta">
        <span class="contact-time">${c.time}</span>
        <span class="chevron">›</span>
      </div>
    `;
    list.appendChild(div);
  });
}

// ---- Render Chat ----
function renderChat(contactId) {
  const contact = CONTACTS.find((c) => c.id === contactId);
  if (!contact) return;

  // Header
  const avatar = document.getElementById('chatAvatar');
  avatar.style.background = contact.color;
  avatar.textContent = contact.initials;
  document.getElementById('chatHeaderName').textContent = contact.name;

  // Messages
  const container = document.getElementById('chatMessages');
  container.innerHTML = '';

  contact.messages.forEach((msg, i) => {
    if (msg.type === 'date') {
      const sep = document.createElement('div');
      sep.className = 'date-sep';
      sep.textContent = msg.text;
      container.appendChild(sep);
      return;
    }

    const bubble = document.createElement('div');
    bubble.className = `msg ${msg.type}`;
    bubble.style.animationDelay = `${i * 0.06}s`;
    bubble.innerHTML = `
      ${msg.text}
      <div class="msg-time">${msg.time}</div>
      ${msg.reaction ? `<span class="msg-reaction">${msg.reaction}</span>` : ''}
    `;
    container.appendChild(bubble);
  });

  // Scroll to bottom
  setTimeout(() => {
    container.scrollTop = container.scrollHeight;
  }, 100);
}

// ---- Switch Chat ----
function switchChat(contactId) {
  activeContactId = contactId;
  renderContacts();
  renderChat(contactId);
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  renderContacts();
  renderChat(activeContactId);
});
