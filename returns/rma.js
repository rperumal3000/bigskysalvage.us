(function () {
  'use strict';
  var API = 'https://api.salvagepilot.com';
  var form = document.querySelector('#rma-form');
  var result = document.querySelector('#rma-result');
  var confirmBox = document.querySelector('#rma-confirm');
  var agree = document.querySelector('#rma-agree');
  var confirmButton = document.querySelector('#rma-generate');
  var assessment = null;
  if (!form) return;

  function bool(data, name) { return data.get(name) === 'on'; }
  function payload() {
    var data = new FormData(form);
    return {
      order_number: String(data.get('order_number') || '').trim(),
      order_date: data.get('order_date'), delivery_date: data.get('delivery_date'),
      phone: String(data.get('phone') || '').trim(), email: String(data.get('email') || '').trim(),
      reason_code: data.get('reason_code'), requested_resolution: data.get('requested_resolution') || 'refund',
      part_installed: bool(data, 'part_installed'), installed_by_qualified_professional: bool(data, 'installed_by_qualified_professional'),
      installation_documentation_available: bool(data, 'installation_documentation_available'), required_service_steps_completed: bool(data, 'required_service_steps_completed'),
      altered_or_disassembled: bool(data, 'altered_or_disassembled'), continued_use_after_warning: bool(data, 'continued_use_after_warning'),
      overheating_or_lubrication_issue: bool(data, 'overheating_or_lubrication_issue'), abuse_collision_or_modification: bool(data, 'abuse_collision_or_modification'),
      shipping_damage_visible: bool(data, 'shipping_damage_visible'), damage_reported_within_72_hours: bool(data, 'damage_reported_within_72_hours'),
      carrier_damage_noted: bool(data, 'carrier_damage_noted'), wrong_part_received: bool(data, 'wrong_part_received'),
      diagnostic_report_available: bool(data, 'diagnostic_report_available'), photos_available: bool(data, 'photos_available'),
      keeping_part_packaging_and_records: bool(data, 'keeping_part_packaging_and_records'), issue_description: String(data.get('issue_description') || '').trim()
    };
  }
  function request(path, body) {
    return fetch(API + path, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) })
      .then(function (response) { return response.json().then(function (json) { if (!response.ok) throw new Error(json.detail || 'Unable to process request'); return json; }); });
  }
  function money(value) { return Number(value || 0).toLocaleString('en-US', {style:'currency',currency:'USD'}); }
  function showError(error) { result.className = 'rma-result error'; result.textContent = error.message || 'Unable to process request.'; confirmBox.hidden = true; }

  form.addEventListener('submit', function (event) {
    event.preventDefault(); result.className = 'rma-result'; result.textContent = 'Checking your order and warranty eligibility…'; confirmBox.hidden = true;
    request('/api/public/rma/assess', payload()).then(function (data) {
      assessment = data;
      result.className = 'rma-result ' + (data.eligible_for_rma ? 'success' : 'error');
      result.innerHTML = '<strong>' + (data.eligible_for_rma ? 'RMA eligible' : 'Automatic RMA not approved') + '</strong><p></p><dl><dt>Refund decision</dt><dd></dd><dt>Pre-authorized refund maximum</dt><dd></dd><dt>Restocking fee</dt><dd></dd><dt>Warranty window</dt><dd></dd></dl>';
      result.querySelector('p').textContent = data.decision_reason;
      var dd = result.querySelectorAll('dd'); dd[0].textContent = data.refund_classification; dd[1].textContent = money(data.approved_refund_amount); dd[2].textContent = money(data.restocking_fee_amount); dd[3].textContent = data.warranty_days + ' days from delivery';
      if (data.eligible_for_rma) { confirmBox.hidden = false; document.querySelector('#rma-agreement-text').textContent = data.customer_agreement_text; agree.checked = false; confirmButton.disabled = true; }
    }).catch(showError);
  });
  agree.addEventListener('change', function () { confirmButton.disabled = !agree.checked; });
  confirmButton.addEventListener('click', function () {
    if (!assessment || !agree.checked) return;
    var body = payload(); body.customer_agrees = true; confirmButton.disabled = true; confirmButton.textContent = 'Generating RMA…';
    request('/api/public/rma/confirm', body).then(function (data) {
      confirmBox.hidden = true; result.className = 'rma-result success';
      result.innerHTML = '<strong>Your RMA number is <span class="rma-number"></span></strong><p>Support will call you to confirm return instructions. Do not ship the part until you receive those instructions.</p><p>Pre-authorized refund maximum: <b></b>. Final refund or replacement remains subject to inspection and the controlling written invoice/warranty.</p>';
      result.querySelector('.rma-number').textContent = data.rma_number; result.querySelector('b').textContent = money(data.approved_refund_amount);
    }).catch(function (error) { confirmButton.disabled = false; confirmButton.textContent = 'Agree & Generate RMA'; showError(error); });
  });
})();
