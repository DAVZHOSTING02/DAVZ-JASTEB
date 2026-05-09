async function load(){

const req=await fetch('/orders');

const data=await req.json();

orders.innerHTML='';

data.reverse().forEach(x=>{

orders.innerHTML+=`

<div class="box">

<h3>🛒 ${x.layanan}</h3>

<p>👤 Buyer : ${x.buyer}</p>

<p>📧 Gmail Ress : ${x.gmail}</p>

<p>💰 Harga : Rp.${x.harga}</p>

<p>📌 Status : ${x.status}</p>

<p>🕒 ${x.time}</p>

<button class="done"
onclick="update(${x.id},'done')">
DONE
</button>

<button class="cancel"
onclick="update(${x.id},'cancel')">
CANCEL
</button>

</div>

`;

});

}

async function update(id,status){

await fetch('/update',{

method:'POST',

headers:{
'Content-Type':'application/json'
},

body:JSON.stringify({
id,
status
})

});

load();

}

load();

setInterval(load,3000);
