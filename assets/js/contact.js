// Contact form: builds a pre-filled email and opens the visitor's email app.
// No server, no third-party service. The address is assembled here so it is
// not sitting in the page as plain text for spam bots.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var address = form.dataset.u + '@' + form.dataset.d;

  // Show the address in the contact list
  document.querySelectorAll('.js-email').forEach(function (a) {
    a.textContent = address;
    a.href = 'mailto:' + address;
  });

  var message = document.getElementById('cf-message');
  var count = document.getElementById('cf-count');
  var status = document.getElementById('cf-status');

  message.addEventListener('input', function () {
    count.textContent = message.value.length + ' / ' + message.maxLength;
  });

  function fieldError(input, text) {
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    showStatus('<p>' + text + '</p>');
  }

  function showStatus(html) {
    status.innerHTML = html;
    status.classList.add('show');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });

    var f = form.elements;
    var name = f['name'].value.trim();
    var email = f['email'].value.trim();
    var topic = f['topic'].value;
    var body = message.value.trim();

    if (!name) return fieldError(f['name'], 'Please add your name.');
    if (!email || !f['email'].checkValidity()) return fieldError(f['email'], 'Please add a valid email address so I can reply.');
    if (!body) return fieldError(message, 'Please write a message.');

    var subject = topic + ' from ' + name;
    var text = body + '\n\n—\n' + name + '\n' + email + '\n(Sent via the contact form on my website)';

    var url = 'mailto:' + address +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(text);

    window.location.href = url;

    showStatus(
      '<p><strong>Your email app should now be open</strong> with the message filled in. Just press send.</p>' +
      '<p>Nothing opened? Email me directly at <a href="mailto:' + address + '">' + address + '</a>' +
      '<button type="button" class="copy-btn" id="cf-copy">Copy message</button></p>'
    );

    var copy = document.getElementById('cf-copy');
    copy.addEventListener('click', function () {
      var full = 'To: ' + address + '\nSubject: ' + subject + '\n\n' + text;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(full).then(function () { copy.textContent = 'Copied ✓'; });
      }
    });
  });
})();
