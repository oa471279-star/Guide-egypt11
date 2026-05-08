// ================================================
//  GUIDE EGYPT — script.js
//  All JavaScript behavior for the website.
//  No frameworks. Pure vanilla JS.
//  Each function is clearly commented.
// ================================================


// ─────────────────────────────────────────────
// 1. SECTION NAVIGATION
//    This is the main function that switches
//    between sections when nav buttons are clicked.
// ─────────────────────────────────────────────ش

/**
 * showSection(name)
 * Hides all sections, then shows the one with id "section-{name}".
 * Also updates the active state on the nav buttons.
 *
 * @param {string} name - The section to show (e.g. 'home', 'tours')
 */
function showSection(name) {

  // Step 1: Hide ALL sections by removing the "active" class
  var allSections = document.querySelectorAll('.section');
  allSections.forEach(function(section) {
    section.classList.remove('active');
  });

  // Step 2: Show the requested section by adding "active"
  var targetSection = document.getElementById('section-' + name);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Step 3: Update the nav button highlights
  // Remove "active" from all nav buttons
  var allNavBtns = document.querySelectorAll('.nav-btn');
  allNavBtns.forEach(function(btn) {
    btn.classList.remove('active');
  });

  // Add "active" to the button that matches the section name
  // We match by the button's text content
  var sectionNames = {
    'home':      'Home',
    'tours':     'Tours',
    'guides':    'Guides',
    'about':     'About Us',
    'login':     '',         // no nav button for login
    'dashboard': ''          // no nav button for dashboard
  };

  var targetLabel = sectionNames[name];
  if (targetLabel) {
    allNavBtns.forEach(function(btn) {
      if (btn.textContent.trim() === targetLabel) {
        btn.classList.add('active');
      }
    });
  }

  // Step 4: Scroll to top of page when switching sections
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ─────────────────────────────────────────────
// 2. LOGIN FUNCTION
//    Reads the name from the input field,
//    then takes the user to the dashboard.
// ─────────────────────────────────────────────

/**
 * handleLogin()
 * Called when the user clicks "Enter Dashboard".
 * Validates the name input and navigates to dashboard.
 */
function handleLogin() {

  // Get the value from the name input field
  var nameInput = document.getElementById('login-name');
  var roleInput = document.getElementById('login-role');

  var userName = nameInput.value.trim();
  var userRole = roleInput.value;

  // Validate: name must not be empty
  if (userName === '') {
    showToast('⚠️ Please enter your name to continue.');
    nameInput.focus();
    return; // Stop here if name is empty
  }

  // Format the role label nicely
  var roleLabels = {
    'tourist': 'Tourist Dashboard',
    'guide':   'Guide Dashboard',
    'admin':   'Admin Dashboard'
  };

  // Update the dashboard greeting with the user's name
  var greetingEl = document.getElementById('dash-greeting');
  if (greetingEl) {
    greetingEl.textContent = 'Welcome, ' + userName + '! 👋';
  }

  // Update the role label on the dashboard
  var roleEl = document.getElementById('dash-role-label');
  if (roleEl) {
    roleEl.textContent = roleLabels[userRole] || 'Dashboard';
  }

  // Show success message
  showToast('✅ Logged in successfully! Welcome, ' + userName + '!');

  // Navigate to the dashboard section
  showSection('dashboard');
}


// ─────────────────────────────────────────────
// 3. LOGOUT FUNCTION
//    Clears the login and returns to home.
// ─────────────────────────────────────────────

/**
 * handleLogout()
 * Called when the user clicks "Logout" in the dashboard.
 * Clears the login form and returns to the home section.
 */
function handleLogout() {

  // Clear the login form fields
  var nameInput = document.getElementById('login-name');
  if (nameInput) {
    nameInput.value = '';
  }

  // Show a goodbye message
  showToast('👋 You have been logged out.');

  // Go back to the home section
  showSection('home');
}


// ─────────────────────────────────────────────
// 4. BOOK TOUR FUNCTION
//    Called when "Book Now" is clicked on a tour card.
// ─────────────────────────────────────────────

/**
 * bookTour(tourName)
 * Shows a confirmation toast message when a tour is booked.
 * In a real app, this would open a booking form.
 *
 * @param {string} tourName - The name of the tour being booked
 */
function bookTour(tourName) {
  showToast('🎉 Booking request sent for: ' + tourName);
}


// ─────────────────────────────────────────────
// 5. SHOW DETAILS FUNCTION
//    Called when "Details" is clicked on a tour card.
// ─────────────────────────────────────────────

/**
 * showDetails(tourName)
 * Shows a brief details message.
 * In a real app, this would open a detail page or modal.
 *
 * @param {string} tourName - The name of the tour
 */
function showDetails(tourName) {
  showToast('ℹ️ Viewing details for: ' + tourName);
}


// ─────────────────────────────────────────────
// 6. FILTER TOURS BY SEARCH TEXT
//    Filters the tour cards as the user types
// ─────────────────────────────────────────────

/**
 * filterTours(searchText)
 * Shows only tour cards whose name matches the search text.
 * Called by the search input's oninput event.
 *
 * @param {string} searchText - What the user typed in the search box
 */
function filterTours(searchText) {

  // Get all tour cards
  var allCards = document.querySelectorAll('.tour-card');

  // Convert search text to lowercase for case-insensitive matching
  var search = searchText.toLowerCase();

  // Loop through each card and show/hide based on match
  allCards.forEach(function(card) {

    // Get the tour name text from inside the card
    var tourName = card.querySelector('.tour-name');
    var location = card.querySelector('.tour-location');

    var nameText     = tourName     ? tourName.textContent.toLowerCase()  : '';
    var locationText = location ? location.textContent.toLowerCase() : '';

    // If the tour name or location contains the search text, show the card
    if (nameText.includes(search) || locationText.includes(search)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none'; // Hide cards that don't match
    }
  });
}


// ─────────────────────────────────────────────
// 7. FILTER TOURS BY CITY
//    Filters the tour cards by the selected city
// ─────────────────────────────────────────────

/**
 * filterByCity(city)
 * Shows only tour cards from the selected city.
 * Called by the city dropdown's onchange event.
 *
 * @param {string} city - The selected city (or "" for all)
 */
function filterByCity(city) {

  var allCards = document.querySelectorAll('.tour-card');

  allCards.forEach(function(card) {

    // Get the location text from the card
    var locationEl = card.querySelector('.tour-location');
    var locationText = locationEl ? locationEl.textContent : '';

    // If no city selected (show all), or location matches the city
    if (city === '' || locationText.includes(city)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}


// ─────────────────────────────────────────────
// 8. TOAST NOTIFICATION
//    A small popup message shown at the bottom-right.
//    Used to give feedback on button clicks.
// ─────────────────────────────────────────────

// We use a timeout variable to cancel a previous toast if a new one appears
var toastTimeout = null;

/**
 * showToast(message)
 * Shows a brief notification message at the bottom of the screen.
 * Automatically disappears after 3 seconds.
 *
 * @param {string} message - The text to display in the toast
 */
function showToast(message) {

  // Find the toast element in the HTML
  var toast = document.getElementById('toast');
  var toastMessage = document.getElementById('toast-message');

  if (!toast || !toastMessage) return;

  // Set the message text
  toastMessage.textContent = message;

  // Show the toast by adding the "show" class (CSS handles the animation)
  toast.classList.add('show');

  // If a previous toast timer is running, cancel it
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }

  // Hide the toast after 3 seconds
  toastTimeout = setTimeout(function() {
    toast.classList.remove('show');
  }, 3000);
}


// ─────────────────────────────────────────────
// 9. PAGE INITIALIZATION
//    Runs when the page first loads.
// ─────────────────────────────────────────────

/**
 * init()
 * Called automatically when the page loads.
 * Sets the initial state of the website.
 */
function init() {
  // Show the home section when page first loads
  showSection('home');
}

// Run init() as soon as the HTML is fully loaded
document.addEventListener('DOMContentLoaded', init);
// ─── REGISTER PAGE ───

function switchType(type) {
  var tabTourist  = document.getElementById('tab-tourist');
  var tabGuide    = document.getElementById('tab-guide');
  var guideFields = document.getElementById('guide-fields');
  var submitBtn   = document.getElementById('submit-btn');
  if (!tabTourist) return;

  if (type === 'guide') {
    tabTourist.classList.remove('active');
    tabGuide.classList.add('active');
    guideFields.classList.add('visible');
    submitBtn.textContent = 'Create Guide Account →';
  } else {
    tabGuide.classList.remove('active');
    tabTourist.classList.add('active');
    guideFields.classList.remove('visible');
    submitBtn.textContent = 'Create Account →';
  }
}

function previewPhoto(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var circle      = document.getElementById('photo-circle');
    var placeholder = document.getElementById('photo-placeholder');
    var img         = document.getElementById('photo-preview-img');
    img.src = e.target.result;
    img.style.display = 'block';
    placeholder.style.display = 'none';
    circle.classList.add('has-photo');
    var uploadArea = document.getElementById('photo-upload-area');
    uploadArea.querySelector('.upload-text').innerHTML =
      '<strong style="color:var(--gold)">✓ Photo selected</strong><br><small>' + file.name + '</small>';
  };
  reader.readAsDataURL(file);
}

function previewUnion(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var preview = document.getElementById('union-preview');
    var img     = document.getElementById('union-preview-img');
    img.src = e.target.result;
    preview.classList.add('visible');
    var area = document.getElementById('union-upload-area');
    area.querySelector('.upload-text').innerHTML =
      '<strong style="color:var(--gold)">✓ Card uploaded</strong><br><small>' + file.name + '</small>';
    area.querySelector('.upload-icon').textContent = '✅';
  };
  reader.readAsDataURL(file);
}

function checkStrength(val) {
  var bar = document.getElementById('strength-bar');
  if (!bar) return;
  var strength = 0;
  if (val.length >= 8)          strength++;
  if (/[A-Z]/.test(val))        strength++;
  if (/[0-9]/.test(val))        strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;
  var colors = ['','#e74c3c','#f39c12','#2ecc71','#27ae60'];
  var widths  = ['0%','25%','50%','75%','100%'];
  bar.style.width      = widths[strength];
  bar.style.background = colors[strength];
}

function handleRegister(e) {
  e.preventDefault();
  var name     = document.getElementById('reg-name').value.trim();
  var email    = document.getElementById('reg-email').value.trim();
  var password = document.getElementById('reg-password').value;
  var confirm  = document.getElementById('reg-confirm').value;
  var type     = document.getElementById('tab-guide').classList.contains('active') ? 'guide' : 'tourist';

  if (!name)                          { showToast('⚠️ Please enter your full name.');             return; }
  if (!email || !email.includes('@')) { showToast('⚠️ Please enter a valid email address.');      return; }
  if (password.length < 8)            { showToast('⚠️ Password must be at least 8 characters.');  return; }
  if (password !== confirm)           { showToast('⚠️ Passwords do not match.');                   return; }

  if (type === 'guide') {
    var phone = document.getElementById('reg-phone').value.trim();
    var city  = document.getElementById('reg-city').value;
    var langs = document.getElementById('reg-langs').value.trim();
    var exp   = document.getElementById('reg-exp').value;
    var photo = document.getElementById('reg-photo').files.length;
    var union = document.getElementById('reg-union').files.length;
    if (!phone) { showToast('⚠️ Please enter your phone number.');          return; }
    if (!city)  { showToast('⚠️ Please select your city.');                 return; }
    if (!langs) { showToast('⚠️ Please enter languages you speak.');        return; }
    if (!exp)   { showToast('⚠️ Please select your years of experience.');  return; }
    if (!photo) { showToast('⚠️ Please upload your profile photo.');        return; }
    if (!union) { showToast('⚠️ Please upload your Union Card ID.');        return; }
    showToast('🎉 Guide account created! Welcome, ' + name + '!');
  } else {
    showToast('✅ Account created! Welcome, ' + name + '!');
  }
}