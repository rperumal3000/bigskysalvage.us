(function(){
  'use strict';

  var PAYMENT_TEXT = 'BIG SKY SALVAGE LLC may use participating yards to support payment and fulfillment. Your total may be processed in more than one transaction when it exceeds $3,000.00 or when fulfillment is assigned among participating yards. Your receipt or payment link will identify the merchant and amount for each transaction. BIG SKY SALVAGE LLC is responsible for amounts it directly charges, and each participating yard is responsible for amounts it directly charges, subject to the written quote, invoice, and applicable law. Any service charge will be disclosed before payment and is generally non-refundable once sourcing or service work begins, except when required by law or approved by BIG SKY SALVAGE LLC on a case-by-case basis. By placing an order, you agree to the written quote, invoice, Warranty & Terms, Privacy Policy, Returns, and other applicable terms.';

  var HOME_FAQS = [
    ['What warranty applies to my used part?', 'The written quote or invoice controls the exact warranty for your unit, including the covered part, whether the configured 30-day or 90-day period applies, exclusions, remedies and claim instructions. Review those written terms before installation and keep the invoice plus installation, diagnostic and maintenance records.'],
    ['What should I do if the shipment arrives damaged or incomplete?', 'Inspect the shipment and packaging before signing. Note visible damage or shortages on the carrier receipt when applicable, take photographs, keep the packaging and freight documents, and report visible shipping damage to Big Sky Salvage within 72 hours of delivery. Do not discard or alter the part while the claim is being reviewed.'],
    ['How do returns and RMA requests work?', 'Start the RMA request with your order number, order date, delivery date, phone number and email. Keep the part, packaging, freight records, installation records, diagnostics and photos. Do not ship, alter, disassemble or discard the part before written authorization. Eligibility is checked against the written invoice, warranty window and return rules; an approved RMA must follow the stated seven-business-day return authorization period.'],
    ['What installation records should I keep for a warranty claim?', 'Use a qualified professional and keep the installation invoice. Complete and document required fluids, filters, seals, gaskets, programming or relearn procedures and manufacturer-required service steps. Diagnostic reports, OBD codes and photographs may also be required. Claims can be affected by alteration, disassembly, continued operation after a warning, overheating, lack of lubrication, contamination, incorrect fluids, abuse, collision or modifications.'],
    ['How are freight deliveries handled?', 'Before payment, confirm the delivery address, contact number, receiving capability and quoted shipping terms. Large parts such as engines and transmissions may require commercial freight delivery or special arrangements. Residential service, liftgate service, redelivery or address changes can create additional carrier charges. Transit dates are estimates, not guarantees.'],
    ['Can my order be charged in more than one transaction?', 'Yes. Big Sky Salvage may use participating yards for payment and fulfillment. Orders over $3,000.00, or orders assigned among participating yards, may be processed in more than one transaction. The payment link or receipt identifies the merchant and amount for each charge. Any service charge is disclosed before payment and is generally non-refundable once sourcing or service work begins, except when required by law or specifically approved.'],
    ['How is my personal information used?', 'Information from quote requests, support conversations and orders is used to identify the requested part, verify compatibility, provide quotes and fulfillment, support transactions, improve security and analytics, and meet legal requirements. Information may be shared with participating yards and service providers when needed to support your request or order. Access, correction or deletion requests remain subject to transaction, warranty, fraud-prevention and legal recordkeeping requirements.']
  ];

  var PART_FAQS = {
    'used-engines': [
      ['What information is needed to match a used engine?', 'Provide the VIN when possible, plus engine size, drivetrain, emissions information and production details. Interchange can vary within the same year, make and model, so the written quote identifies the exact engine being offered.'],
      ['What is included with a used engine?', 'Only the assembly and accessories specifically listed on the written quote or invoice are included. Do not assume bolt-on accessories, sensors, wiring, manifolds or other components are included unless stated.'],
      ['What must be done during engine installation?', 'Use a qualified professional and document required fluids, filters, seals, gaskets and manufacturer-required service steps. Keep installation and diagnostic records because they may be required for warranty review.'],
      ['How is an engine shipped and what should I inspect?', 'Engines commonly require freight delivery. Confirm the receiving location and equipment before payment. At delivery, inspect the freight and packaging, note visible damage with the carrier, take photos and report visible shipping damage within 72 hours.'],
      ['What happens if I need an engine warranty claim or return?', 'Keep the engine, packaging, freight documents, installation invoice, diagnostics and photos. Do not disassemble, alter, discard or return the engine without written authorization. The warranty and RMA decision is based on the written quote or invoice and the published return process.']
    ],
    'used-transmissions': [
      ['How is a used transmission matched to my vehicle?', 'Provide the VIN, drivetrain, transmission type or code, production date and any available tag or casting information. Similar vehicles can use different transmission assemblies.'],
      ['Are programming, relearn procedures or fluids included?', 'Programming, relearn procedures, fluids and installation supplies are not assumed to be included. Follow the written quote and manufacturer-required installation steps and keep documentation.'],
      ['What installation records are important for a transmission warranty?', 'Keep the qualified installer invoice and records for correct fluid, filters, seals, cooling-system service, programming or relearn steps and diagnostics. Incorrect fluid, contamination, overheating or continued use after a warning can affect a claim.'],
      ['How should I receive a freight transmission?', 'Confirm the commercial or residential delivery arrangement before payment. Inspect the shipment before signing, note visible damage or shortages, photograph the condition and report visible shipping damage within 72 hours.'],
      ['How do I request an RMA for a transmission?', 'Use the Returns page with your order number, order date, delivery date, phone and email. Keep the transmission and all supporting records. Do not ship or disassemble it until an RMA is approved in writing.']
    ],
    'used-abs-modules': [
      ['Why do you need the ABS module part number?', 'Vehicles with the same year, make and model can use different ABS pumps or control modules. The VIN, visible OEM number and vehicle options help identify the correct unit.'],
      ['Will a used ABS module require programming or calibration?', 'Many ABS modules require coding, programming, calibration or a bleeding procedure after installation. These procedures should be performed and documented by a qualified professional.'],
      ['What exactly is included with the ABS unit?', 'The written quote or invoice controls. A pump, hydraulic unit and electronic control module may be sold together or separately, so verify the described assembly before payment.'],
      ['What should I do if the ABS unit arrives damaged?', 'Keep the packaging, photograph the unit and package, note visible carrier damage when applicable and report visible shipping damage within 72 hours of delivery.'],
      ['What records are needed for an ABS warranty or RMA?', 'Keep the installer invoice, programming or calibration records, diagnostic codes and photos. Do not open, alter or disassemble the module before written claim authorization.']
    ],
    'used-transfer-cases': [
      ['What determines transfer-case compatibility?', 'Drivetrain, transmission, gear ratio, option codes, production date and visible tag or casting numbers may affect interchange. Provide the VIN and any available identification numbers.'],
      ['Is the shift motor or actuator included?', 'Included accessories vary by unit. The written quote or invoice states whether a shift motor, actuator, sensors or other attachments are included.'],
      ['What installation steps matter for warranty coverage?', 'Use a qualified professional, use the correct fluid, inspect related drivetrain components and complete any required programming or relearn procedures. Keep all installation and diagnostic records.'],
      ['How is a transfer case delivered?', 'Larger units may ship by freight. Confirm the delivery address and receiving capability first, inspect the shipment before signing and report visible shipping damage within 72 hours.'],
      ['How do I make a transfer-case warranty claim?', 'Keep the unit, packaging, freight records, installer invoice and diagnostics. Do not disassemble or return it without written authorization; the written quote or invoice controls the warranty terms.']
    ],
    'used-axle-assemblies': [
      ['What information is needed to match an axle assembly?', 'Provide the VIN, front or rear position, drivetrain, gear ratio or tag number and relevant option codes. The correct ratio is especially important on four-wheel-drive and all-wheel-drive vehicles.'],
      ['What is included with the axle assembly?', 'The exact included housing, differential, shafts, brakes, hubs and related components are only those stated on the written quote or invoice.'],
      ['What should be checked during axle installation?', 'A qualified installer should verify ratio, fluid, seals, related suspension and driveline condition and any required electronic calibration. Keep the installation records.'],
      ['What should I do at freight delivery?', 'Inspect the axle and packaging before accepting it, note visible damage or shortages with the carrier, take photographs and report visible shipping damage within 72 hours.'],
      ['What is required for an axle RMA or warranty review?', 'Retain the axle, packaging, freight documents, installer invoice and diagnostics. Do not alter, disassemble or ship the unit before written return authorization.']
    ],
    'used-airbags': [
      ['What information is needed to match an airbag or SRS part?', 'Provide the VIN, exact position, color when relevant, visible OEM part number and restraint-system configuration. Similar vehicles may use different SRS components.'],
      ['Can I install a used airbag myself?', 'SRS components should be inspected and installed by a qualified professional following applicable legal and manufacturer requirements. Programming or calibration may also be required.'],
      ['Are sensors, modules or seat-belt components included?', 'Only items specifically identified on the written quote or invoice are included. Airbags, control modules, sensors and pretensioners may be separate components.'],
      ['What if an SRS component arrives damaged?', 'Do not install a visibly damaged component. Keep the packaging, photograph the shipment, note carrier damage when applicable and report visible shipping damage within 72 hours.'],
      ['What records should I keep for an SRS claim?', 'Keep the written quote, installer documentation, diagnostic or calibration records and photographs. Do not alter or disassemble the component before written authorization.']
    ],
    'used-steering-columns': [
      ['What features affect steering-column compatibility?', 'VIN, tilt or telescoping features, ignition type, column controls, electronic modules and production date can affect interchange. Provide visible part numbers when available.'],
      ['Is the steering wheel or ignition hardware included?', 'Not automatically. The written quote or invoice identifies the exact column assembly and any included wheel, switches, ignition components or modules.'],
      ['Will the steering column need programming or calibration?', 'Electronic steering or security components may require programming, initialization or calibration. Use a qualified professional and keep those records.'],
      ['What should I inspect when the column is delivered?', 'Inspect the column and packaging for bends, broken connectors or visible shipping damage, document any issue with photos and report visible damage within 72 hours.'],
      ['How is a steering-column warranty or return handled?', 'Keep the part, packaging, installation records and diagnostics. Do not alter, disassemble or return it before written RMA authorization; the written quote controls coverage.']
    ],
    'used-driveshafts': [
      ['What information is needed to match a driveshaft?', 'Provide the VIN, front or rear position, drivetrain, wheelbase, transmission and any visible tag or part number. Cab, bed and wheelbase changes can affect shaft length and flange design.'],
      ['Are joints, flanges or yokes included?', 'Only the components identified on the written quote or invoice are included. Verify the exact assembly and attachment points before installation.'],
      ['What should be checked before installing a used driveshaft?', 'A qualified installer should verify length, flange or yoke configuration, related mounts and driveline condition. Keep installation and diagnostic records.'],
      ['What if the driveshaft arrives bent or damaged?', 'Do not install it. Keep the packaging, photograph the unit and freight condition, note carrier damage when applicable and report visible shipping damage within 72 hours.'],
      ['How do I request a driveshaft RMA?', 'Submit the order and delivery information through the Returns page and retain the part, packaging and supporting records. Do not ship or alter the part before written authorization.']
    ]
  };

  function details(section, rows){
    section.querySelectorAll('details').forEach(function(node){node.remove();});
    rows.forEach(function(row){
      var d=document.createElement('details'), s=document.createElement('summary'), p=document.createElement('p');
      s.textContent=row[0]; p.textContent=row[1]; d.appendChild(s); d.appendChild(p); section.appendChild(d);
    });
  }

  function renderHomeFaqs(){
    if(location.pathname.replace(/\/+$/,'') !== '') return;
    var section=document.querySelector('main > .faq:not(.part-specific-faq)');
    if(!section)return;
    var eyebrow=section.querySelector('.eyebrow'); if(eyebrow) eyebrow.textContent='COMMON QUESTIONS';
    var h=section.querySelector('h2'); if(h) h.textContent='Common Questions About Orders, Warranty, Returns & Delivery';
    details(section, HOME_FAQS);
  }

  function renderPartFaqs(){
    var key=location.pathname.replace(/^\//,'').replace(/\/$/,'');
    var rows=PART_FAQS[key]; if(!rows)return;
    var main=document.querySelector('main'); if(!main)return;
    var old=main.querySelector('.part-specific-faq'); if(old) old.remove();
    var section=document.createElement('section'); section.className='faq part-specific-faq';
    var eyebrow=document.createElement('p'); eyebrow.className='eyebrow'; eyebrow.textContent='PART-SPECIFIC QUESTIONS';
    var h=document.createElement('h2'); h.textContent='Frequently Asked Questions';
    section.appendChild(eyebrow); section.appendChild(h); details(section,rows);
    var content=main.querySelector('.content, .part-visual, .hero');
    if(content) content.insertAdjacentElement('afterend',section); else main.appendChild(section);
  }

  function movePaymentTerms(){
    document.querySelectorAll('footer .footer-payment-text').forEach(function(node){node.remove();});
    if(location.pathname.replace(/\/+$/,'') !== '/warranty-terms-and-conditions') return;
    var holder=document.querySelector('[data-policy-sections]'); if(!holder)return;
    var old=holder.querySelector('[data-payment-fulfillment]'); if(old) old.remove();
    var section=document.createElement('section'); section.setAttribute('data-payment-fulfillment','true');
    var h=document.createElement('h2'); h.textContent='Payment & Fulfillment';
    var p=document.createElement('p'); p.textContent=PAYMENT_TEXT;
    section.appendChild(h); section.appendChild(p);
    var first=holder.querySelector('section');
    if(first) first.insertAdjacentElement('afterend',section); else holder.appendChild(section);
  }

  function apply(){renderHomeFaqs();renderPartFaqs();movePaymentTerms();}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){setTimeout(apply,0);},{once:true}); else setTimeout(apply,0);
  window.addEventListener('salvagepilot:config',function(){setTimeout(apply,0);});
})();
