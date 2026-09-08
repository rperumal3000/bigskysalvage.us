(function(){
  'use strict';
  function tel(v){return 'tel:'+String(v||'').replace(/[^+0-9]/g,'');}
  function link(href,text){var a=document.createElement('a');a.href=href;a.textContent=text;return a;}

  function apply(config){
    var footer=document.querySelector('body>footer');
    if(!footer||!config)return;
    var content=config.storefront_content||{};
    var section=footer.querySelector('.footer-specialists');
    if(!section){
      section=document.createElement('section');
      section.className='footer-specialists';
      var grid=footer.querySelector('.footer-grid');
      if(grid)footer.insertBefore(section,grid);else footer.insertBefore(section,footer.firstChild);
    }

    section.textContent='';
    var h=document.createElement('h2');
    h.textContent='Big Sky Sales-3 Team Contacts';
    section.appendChild(h);

    var main=document.createElement('p');
    main.className='sales3-main-contact';
    main.appendChild(document.createTextNode('Main: '));
    main.appendChild(link(tel(config.toll_free_phone||'+1 (866) 992-7988'),config.toll_free_phone||'+1 (866) 992-7988'));
    main.appendChild(document.createTextNode(' | Fax: '+(content.fax_phone||'+1 (321) 900-4322')+' | Email: '));
    main.appendChild(link('mailto:sales3@bigskysalvage.com','sales3@bigskysalvage.com'));
    section.appendChild(main);

    var contacts=Array.isArray(content.team_contacts)?content.team_contacts:[];
    if(!contacts.length)contacts=[{display_name:'Steve Adams',job_title:'Delivery Manager',extension:'101',phone:'+1 (321) 465-7213',email:'steve@bigskysalvage.com'}];
    contacts.forEach(function(person,index){
      var p=document.createElement('p');
      p.className='sales3-person-contact';
      var name=person.display_name||[person.first_name,person.last_name].filter(Boolean).join(' ')||'Parts Specialist';
      p.appendChild(document.createTextNode((index+1)+'. '+name+' | '+(person.job_title||'Parts Specialist')+(person.extension?' | Ext '+person.extension:'')+' '));
      p.appendChild(document.createElement('br'));
      var phone=person.phone||config.local_yard_phone||'+1 (321) 465-7213';
      p.appendChild(link(tel(phone),phone));
      p.appendChild(document.createTextNode(' | '));
      var email=person.email||(index===0?'steve@bigskysalvage.com':config.public_contact_email);
      p.appendChild(link('mailto:'+email,email));
      section.appendChild(p);
    });
  }

  window.addEventListener('salvagepilot:config',function(e){apply(e.detail);});
  if(window.pilotcoreYardConfig)window.pilotcoreYardConfig.then(apply).catch(function(){});
})();
