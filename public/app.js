(function () {
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  $('#year').textContent = new Date().getFullYear();

  // WhatsApp quick link builder
  function buildWhatsAppLink({ name, intent }) {
    const base = 'https://wa.me/15551234567';
    const msg = `Hello! My name is ${name || '___'}. I am a ${intent || 'friend'} and would like to learn more.`;
    return `${base}?text=${encodeURIComponent(msg)}`;
  }

  // Contact form submission
  const contactForm = $('#contactForm');
  const contactSuccess = $('#contactSuccess');
  const contactError = $('#contactError');
  const whatsappButton = $('#whatsapp-button');

  function updateWhatsAppLinkFromForm() {
    const name = $('#name').value.trim();
    const intent = $('#intent').value || 'friend';
    const href = buildWhatsAppLink({ name, intent });
    whatsappButton.href = href;
    const waHeader = $('#whatsapp-link');
    if (waHeader) waHeader.href = href;
  }

  ['name', 'intent'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateWhatsAppLinkFromForm);
    if (el) el.addEventListener('input', updateWhatsAppLinkFromForm);
  });
  updateWhatsAppLinkFromForm();

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    contactSuccess.hidden = true;
    contactError.hidden = true;

    const payload = {
      name: $('#name').value.trim(),
      email: $('#email').value.trim(),
      phone: $('#phone').value.trim(),
      intent: $('#intent').value,
      message: $('#message').value.trim(),
    };

    if (!payload.name || !payload.email || !payload.intent || !payload.message) {
      contactError.textContent = 'Please complete all required fields.';
      contactError.hidden = false;
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error('Request failed');
      contactSuccess.hidden = false;
      contactForm.reset();
      updateWhatsAppLinkFromForm();
    } catch (err) {
      contactError.hidden = false;
    }
  });

  // Newsletter signup
  const newsletterForm = $('#newsletterForm');
  const newsletterSuccess = $('#newsletterSuccess');
  const newsletterError = $('#newsletterError');

  newsletterForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    newsletterSuccess.hidden = true;
    newsletterError.hidden = true;

    const email = $('#newsletterEmail').value.trim();
    const consent = $('#newsletterConsent').checked;

    if (!email || !consent) {
      newsletterError.textContent = 'Please provide an email and consent to subscribe.';
      newsletterError.hidden = false;
      return;
    }

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error('Request failed');
      newsletterSuccess.hidden = false;
      newsletterForm.reset();
    } catch (err) {
      newsletterError.hidden = false;
    }
  });

  // US Tile Grid Map
  const usTileMap = $('#usTileMap');
  if (usTileMap) {
    const tiles = [
      // A rough 12x8 grid layout of US states (tile grid map)
      // row 1
      ['WA','MT','ND','MN','MI','','','','','','',''],
      // row 2
      ['OR','ID','SD','WI','','','','','','','VT','ME'],
      // row 3
      ['CA','NV','WY','IA','IL','IN','MI','','NY','VT','NH','ME'],
      // row 4
      ['CA','UT','CO','NE','MO','KY','WV','VA','PA','NJ','CT','RI'],
      // row 5
      ['AZ','NM','KS','OK','AR','TN','NC','SC','MD','DE','',''],
      // row 6
      ['','TX','TX','LA','MS','AL','GA','FL','DC','','',''],
      // row 7 (AK, HI as separate tiles)
      ['AK','','','','','','','HI','','','',''],
    ];

    const allStates = [
      'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC'
    ];

    const inactiveStates = new Set(['OH','NY','PA']);
    const activeStates = new Set(allStates.filter(s => !inactiveStates.has(s)));

    tiles.forEach((row) => {
      row.forEach((state) => {
        const div = document.createElement('div');
        div.className = 'tile ' + (activeStates.has(state) ? 'active' : 'inactive');
        if (!state) {
          div.className = 'tile';
          div.style.visibility = 'hidden';
          usTileMap.appendChild(div);
          return;
        }
        div.dataset.state = state;
        div.textContent = state;
        div.title = (activeStates.has(state) ? 'Active' : 'Inactive') + ` – ${state}`;
        usTileMap.appendChild(div);
      });
    });
  }
})();
