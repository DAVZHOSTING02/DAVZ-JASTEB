const express=require('express');
const fs=require('fs');

const app=express();

app.use(express.json());
app.use(express.static('public'));

let db={

users:[],

orders:[]

};

if(fs.existsSync('db.json')){

db=
JSON.parse(
fs.readFileSync('db.json')
);

}

function saveDB(){

fs.writeFileSync(
'db.json',
JSON.stringify(db,null,2)
);

}

app.post('/register',(req,res)=>{

const {email,password}=req.body;

const cek=
db.users.find(
x=>x.email===email
);

if(cek){

return res.json({
success:false
});

}

db.users.push({
email,
password
});

saveDB();

res.json({
success:true
});

});

app.post('/login',(req,res)=>{

const {email,password}=req.body;

const cek=
db.users.find(
x=>
x.email===email &&
x.password===password
);

if(!cek){

return res.json({
success:false
});

}

res.json({
success:true
});

});

app.post('/order',(req,res)=>{

const nomor=
`#${db.orders.length+1}`;

const code=
Math.random()
.toString(36)
.substring(2,8)
.toUpperCase();

const order={

id:Date.now(),

nomor,

code,

buyer:req.body.buyer,

gmail:
req.body.gmail || '-',

layanan:
req.body.layanan,

harga:
req.body.harga,

status:'pending',

notif:false,

tanggal:
new Date()
.toLocaleString()

};

db.orders.push(order);

saveDB();

res.json({
success:true
});

});

app.get('/orders',(req,res)=>{

res.json(db.orders);

});

app.post('/update-status',(req,res)=>{

const {id,status}=req.body;

const cari=
db.orders.find(
x=>x.id==id
);

if(cari){

cari.status=status;

if(status==="done"){

cari.notif=true;

}

saveDB();

}

res.json({
success:true
});

});

app.listen(3000,()=>{

console.log(
'RUNNING 3000'
);

});
