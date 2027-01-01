(function(){
  'use strict';
  var box=document.getElementById('festivalGreeting');
  if(!box)return;
  // Dates are interpreted in India Standard Time. Sikh dates follow the SGPC Nanakshahi calendar.
  var now=new Date();
  var y=now.getFullYear();
  var key=String(y)+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
  var events={
    '2027-01-01':{en:'🎉 Happy New Year 2027! 🎉',pa:'ਇੰਡੋਜੌਬਅਲਰਟ ਵੱਲੋਂ ਆਪ ਸਭ ਨੂੰ ਨਵੇਂ ਸਾਲ 2027 ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ! ਵਾਹਿਗੁਰੂ ਕਰੇ ਇਹ ਸਾਲ ਖੁਸ਼ੀਆਂ ਤੇ ਕਾਮਯਾਬੀ ਲੈ ਕੇ ਆਵੇ।',hi:'इंडोजॉबअलर्ट की ओर से नववर्ष 2027 की हार्दिक शुभकामनाएँ! यह साल खुशियाँ और सफलता लेकर आए।'},
    '2027-01-02':{en:'🎉 Happy New Year 2027! 🎉',pa:'ਇੰਡੋਜੌਬਅਲਰਟ ਵੱਲੋਂ ਨਵੇਂ ਸਾਲ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ!',hi:'इंडोजॉबअलर्ट की ओर से नववर्ष की हार्दिक शुभकामनाएँ!'},
    '2027-01-03':{en:'🎉 Happy New Year 2027! 🎉',pa:'ਇੰਡੋਜੌਬਅਲਰਟ ਵੱਲੋਂ ਨਵੇਂ ਸਾਲ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ!',hi:'इंडोजॉबअलर्ट की ओर से नववर्ष की हार्दिक शुभकामनाएँ!'},
    '2027-01-13':{en:'🔥 Happy Lohri! | Maghi remembrance at Sri Muktsar Sahib',pa:'ਲੋਹੜੀ ਅਤੇ ਮਾਘੀ ਦੇ ਪਵਿੱਤਰ ਮੌਕੇ ਦੀਆਂ ਵਧਾਈਆਂ। ਚਾਲੀ ਮੁਕਤਿਆਂ ਦੀ ਸ਼ਹਾਦਤ ਨੂੰ ਕੋਟਿ-ਕੋਟਿ ਪ੍ਰਣਾਮ।',hi:'लोहड़ी और माघी के पावन अवसर पर हार्दिक शुभकामनाएँ। चाली मुक्तों की शहादत को कोटि-कोटि नमन।'},
    '2027-01-14':{en:'Parkash Gurpurab of Sri Guru Gobind Singh Ji',pa:'ਸ੍ਰੀ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਪ੍ਰਕਾਸ਼ ਗੁਰਪੁਰਬ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ। ਗੁਰੂ ਸਾਹਿਬ ਦੀ ਬਖ਼ਸ਼ੀ ਸੋਚ ਅਤੇ ਸਿਦਕ ਸਾਨੂੰ ਸਦਾ ਸੱਚ ਦੇ ਰਾਹ ਉੱਤੇ ਚਲਾਏ।',hi:'श्री गुरु गोबिंद सिंह जी के प्रकाश गुरुपर्व की हार्दिक बधाई। गुरु साहिब की शिक्षाएँ हमें सदैव सत्य और सेवा के मार्ग पर चलने की प्रेरणा दें।'},
    '2027-01-19':{en:'Remembering the Chabian Morcha',pa:'ਚਾਬੀਆਂ ਦੇ ਮੋਰਚੇ ਦੇ ਇਤਿਹਾਸਕ ਸੰਘਰਸ਼ ਨੂੰ ਸਤਿਕਾਰ ਸਹਿਤ ਯਾਦ ਕਰਦੇ ਹਾਂ।',hi:'चाबियाँ मोर्चा के ऐतिहासिक संघर्ष को सादर स्मरण।'},
    '2027-01-26':{en:'Birth anniversary of Baba Deep Singh Ji',pa:'ਅਮਰ ਸ਼ਹੀਦ ਬਾਬਾ ਦੀਪ ਸਿੰਘ ਜੀ ਦੇ ਜਨਮ ਦਿਹਾੜੇ ਮੌਕੇ ਉਨ੍ਹਾਂ ਦੀ ਲਾਸਾਨੀ ਕੁਰਬਾਨੀ ਅਤੇ ਸੂਰਬੀਰਤਾ ਨੂੰ ਕੋਟਿ-ਕੋਟਿ ਪ੍ਰਣਾਮ।',hi:'अमर शहीद बाबा दीप सिंह जी के जन्म दिवस पर उनकी अद्वितीय शहादत और वीरता को कोटि-कोटि नमन।'},
    '2027-02-08':{en:'Remembering the Vadda Ghallughara',pa:'ਵੱਡੇ ਘੱਲੂਘਾਰੇ ਦੇ ਸ਼ਹੀਦਾਂ ਨੂੰ ਸਤਿਕਾਰ ਸਹਿਤ ਯਾਦ ਕਰਦਿਆਂ ਕੋਟਿ-ਕੋਟਿ ਪ੍ਰਣਾਮ।',hi:'वड्डा घल्लूघारा के शहीदों को सादर स्मरण करते हुए कोटि-कोटि नमन।'},
    '2027-02-11':{en:'Birth anniversary of Sahibzada Baba Ajit Singh Ji',pa:'ਸਾਹਿਬਜ਼ਾਦਾ ਬਾਬਾ ਅਜੀਤ ਸਿੰਘ ਜੀ ਦੇ ਜਨਮ ਦਿਹਾੜੇ ਮੌਕੇ ਉਨ੍ਹਾਂ ਦੀ ਬਹਾਦਰੀ ਅਤੇ ਸਿਦਕ ਨੂੰ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਣਾਮ।',hi:'साहिबज़ादा बाबा अजीत सिंह जी के जन्म दिवस पर उनकी वीरता और अटूट विश्वास को सादर नमन।'},
    '2027-02-18':{en:'Parkash Gurpurab of Sri Guru Har Rai Sahib Ji',pa:'ਸ੍ਰੀ ਗੁਰੂ ਹਰਿਰਾਇ ਸਾਹਿਬ ਜੀ ਦੇ ਪ੍ਰਕਾਸ਼ ਗੁਰਪੁਰਬ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ।',hi:'श्री गुरु हरिराय साहिब जी के प्रकाश गुरुपर्व की हार्दिक शुभकामनाएँ।'},
    '2027-02-20':{en:'Remembering Saka Nankana Sahib and Jaito Morcha',pa:'ਸਾਕਾ ਸ੍ਰੀ ਨਨਕਾਣਾ ਸਾਹਿਬ ਅਤੇ ਜੈਤੋ ਦੇ ਮੋਰਚੇ ਦੇ ਸ਼ਹੀਦਾਂ ਤੇ ਸੂਰਮਿਆਂ ਨੂੰ ਸਤਿਕਾਰ ਸਹਿਤ ਪ੍ਰਣਾਮ।',hi:'साका श्री ननकाना साहिब और जैतो मोर्चा के शहीदों व संघर्षशील वीरों को सादर नमन।'}
  };
  // Lohri and Maghi are shown every year; their usual Gregorian dates are Jan 13 and Jan 14.
  if((now.getMonth()===0 && now.getDate()===13) && !events[key]){
    events[key]={en:'🔥 Happy Lohri!',pa:'ਲੋਹੜੀ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ! ਤੁਹਾਡੇ ਘਰ ਖੁਸ਼ੀਆਂ ਅਤੇ ਖੇੜੇ ਬਣੇ ਰਹਿਣ।',hi:'लोहड़ी की हार्दिक शुभकामनाएँ! आपके घर में खुशियाँ और समृद्धि बनी रहे।'};
  }
  if((now.getMonth()===0 && now.getDate()===14) && !events[key]){
    events[key]={en:'Happy Maghi!',pa:'ਮਾਘੀ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ। ਚਾਲੀ ਮੁਕਤਿਆਂ ਦੀ ਸ਼ਹਾਦਤ ਨੂੰ ਕੋਟਿ-ਕੋਟਿ ਪ੍ਰਣਾਮ।',hi:'माघी की हार्दिक शुभकामनाएँ। चाली मुक्तों की शहादत को कोटि-कोटि नमन।'};
  }
  var e=events[key];
  if(!e)return;
  var copy=box.querySelector('.festival-copy');
  if(!copy)return;
  copy.innerHTML='';
  [['festival-en','en'],['festival-pa','pa'],['festival-hi','hi']].forEach(function(pair){
    var p=document.createElement('p');
    p.className=pair[0];
    p.lang=pair[1]==='pa'?'pa':pair[1];
    p.textContent=e[pair[1]];
    copy.appendChild(p);
  });
  box.hidden=false;
})();