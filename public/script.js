// Navbar mobile toggle
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('open');
}

// Table booking function
async function bookTable() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const guests  = document.getElementById('guests').value.trim();
  const date    = document.getElementById('date').value;
  const time    = document.getElementById('time').value;
  const message = document.getElementById('message').value.trim();
  const msgBox  = document.getElementById('form-message');

  // Basic validation
  if (!name || !email || !phone || !guests || !date || !time) {
    msgBox.className = 'error';
    msgBox.textContent = '⚠️ Sab zaroori fields fill karein!';
    return;
  }

  const bookingData = { name, email, phone, guests, date, time, message };

  try {
    const response = await fetch('/api/reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });

    const result = await response.json();

    if (result.success) {
      msgBox.className = 'success';
      msgBox.textContent = '✅ Table book ho gaya! Hum aapka intezaar karein gay.';
      // Form clear karo
      ['name','email','phone','guests','date','time','message'].forEach(id => {
        document.getElementById(id).value = '';
      });
    } else {
      msgBox.className = 'error';
      msgBox.textContent = '❌ ' + result.message;
    }
  } catch (err) {
    msgBox.className = 'error';
    msgBox.textContent = '❌ Server se connection nahi hua. Server chalu hai?';
  }
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // Mobile menu band karo
    document.querySelector('.nav-links').classList.remove('open');
  });
});