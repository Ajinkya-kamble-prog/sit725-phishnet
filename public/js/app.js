const levelColour = { low: 'green', medium: 'orange', high: 'red' };

const escapeText = (txt) => $('<div>').text(txt).html();

const renderReports = (reportArr) => {
  const $list = $('#reportList').empty();
  if (!reportArr.length) {
    $list.append('<p class="col s12">No reports yet.</p>');
    return;
  }
  reportArr.forEach((rep) => {
    const when = new Date(rep.reportedAt).toLocaleString();
    $list.append(`
      <div class="col s12 m6 l4">
        <div class="card report-card">
          <div class="card-content">
            <span class="new badge ${levelColour[rep.threatLevel]}" data-badge-caption="">${rep.threatLevel.toUpperCase()}</span>
            <span class="card-title">${escapeText(rep.emailSubject)}</span>
            <p><i class="material-icons tiny">link</i> ${escapeText(rep.suspiciousUrl)}</p>
            <p><i class="material-icons tiny">person</i> ${escapeText(rep.reporterEmail)}</p>
            <p><i class="material-icons tiny">schedule</i> ${when}</p>
          </div>
          <div class="card-action">Status: <strong>${rep.status}</strong></div>
        </div>
      </div>`);
  });
};

const loadReports = () => {
  $.get('/api/reports', (resp) => {
    if (resp.statusCode === 200) renderReports(resp.data);
  });
};

const handleSubmit = (evt) => {
  evt.preventDefault();
  const payload = {
    reporterEmail: $('#reporterEmail').val(),
    emailSubject: $('#emailSubject').val(),
    suspiciousUrl: $('#suspiciousUrl').val(),
    threatLevel: $('#threatLevel').val()
  };
  $.ajax({
    url: '/api/reports',
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify(payload),
    success: () => {
      M.toast({ html: 'Report submitted - thank you!' });
      $('#reportForm')[0].reset();
      loadReports();
    },
    error: (xhr) => M.toast({ html: xhr.responseJSON?.message || 'Submission failed' })
  });
};

$(document).ready(() => {
  $('select').formSelect();
  $('#reportForm').on('submit', handleSubmit);
  loadReports();
});
