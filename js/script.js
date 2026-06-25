const getElement = (selector) => document.querySelector(selector);

const bindForm = (selector, callback) => {
  const form = getElement(selector);
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    try {
      callback(event, form);
    } catch (error) {
      console.error(`Error submitting form '${selector}':`, error);
    }
  });
};

const handleContactSubmit = (event, form) => {
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  alert('Message sent successfully! We will be in touch soon.');
  form.reset();
};

const handleSubscribeSubmit = (event, form) => {
  const emailInput = form.querySelector('input[type="email"]');
  const email = emailInput?.value.trim();

  if (!email) {
    emailInput?.reportValidity();
    return;
  }

  try {
    alert(`Thanks! ${email} has been added to our newsletter.`);
    form.reset();
  } catch (error) {
    console.error('Subscription handler failed:', error);
  }
};

const initFilterControls = () => {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.grid-item');

  if (!buttons.length || !items.length) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.dataset.filter;
      items.forEach((item) => {
        const shouldShow = filter === '*' || item.matches(filter);
        item.style.display = shouldShow ? '' : 'none';
      });
    });
  });
};

function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement || typeof google === 'undefined' || !google.maps) {
    return;
  }

  try {
    const office = { lat: 18.5355, lng: 73.8851 };
    const map = new google.maps.Map(mapElement, {
      zoom: 15,
      center: office,
    });
    new google.maps.Marker({ position: office, map });
  } catch (error) {
    console.error('Google Maps initialization failed:', error);
  }
}

window.initMap = initMap;

const init = () => {
  bindForm('#contactForm', handleContactSubmit);
  bindForm('#subscribeForm', handleSubscribeSubmit);
  initFilterControls();
};

document.addEventListener('DOMContentLoaded', init);
