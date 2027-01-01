(function(){
  'use strict';
  var box=document.getElementById('festivalGreeting');
  if(!box)return;
  // Show New Year greetings for 1–3 January 2027 (India time).
  var now=new Date();
  var start=new Date('2027-01-01T00:00:00+05:30');
  var end=new Date('2027-01-04T00:00:00+05:30');
  if(now>=start && now<end){box.hidden=false;}
})();