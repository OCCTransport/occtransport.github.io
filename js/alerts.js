const ALERT = {
  active: false,
  text: 'Thanksgiving Break: ITC-Campus Shuttle (ICS) service only on Wednesday, 11/25 (8 AM to 5:30 PM). No service Thursday 11/26 through Sunday 11/29. Regular service resumes Monday, 11/30.',
  link: { href: 'routeschedule.html', label: 'View schedules' }
};

(function () {
  var bar = document.querySelector('.alert-bar');
  if (!bar) return;

  if (!ALERT.active) {
    bar.style.display = 'none';
    return;
  }

  // Derive path prefix from script src so links work at any directory depth
  var src = (document.currentScript || {}).src || '';
  var prefix = src.replace(/js\/alerts\.js.*$/, '');

  var linkHtml = ALERT.link
    ? ' <a href="' + prefix + ALERT.link.href + '">' + ALERT.link.label + '</a>'
    : '';

  bar.innerHTML =
    '<div class="alert-bar-inner">' +
      '<svg aria-hidden="true" focusable="false" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">' +
        '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.008v.008H12v-.008z"/>' +
      '</svg>' +
      '<p><strong>Service alert:</strong> ' + ALERT.text + linkHtml + '</p>' +
    '</div>';
})();
