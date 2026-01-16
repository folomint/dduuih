let c=0;
let i=setInterval(()=>{
  c++;
  document.getElementById('count').innerText=c;
  if(c>=20) clearInterval(i);
},600);
