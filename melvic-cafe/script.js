 const form = document.querySelector('.contact-form');
const messageDiv = document.getElementById('form-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

 
  messageDiv.innerHTML = '<div class="loading-message">⏳ Sending your message...</div>';

  const data = new FormData(form);
  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      messageDiv.innerHTML = '<div class="success-message">✅ Thank you! Your message has been sent.</div>';
      form.reset();
    } else {
      messageDiv.innerHTML = '<div class="error-message">❌ Oops! Something went wrong. Please try again.</div>';
    }
  } catch (error) {
    messageDiv.innerHTML = '<div class="error-message">❌ Network error. Please check your connection.</div>';
  }

 setTimeout(() => {
    const msgBox = messageDiv.firstElementChild;
    if (msgBox) {
      msgBox.classList.add('fade-out');
     
      setTimeout(() => {
        messageDiv.innerHTML = '';
      }, 1000);
    }
  }, 5000);

});
