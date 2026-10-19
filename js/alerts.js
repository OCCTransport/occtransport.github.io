const ALERT = {
  active: false,
  text: 'Fall Break: ITC-Campus Shuttle (ICS) service only, Mon 10/12 to Fri 10/16. No service 10/10, 10/11, 10/17 &amp; 10/18. Regular service resumes Monday, 10/19.',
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
