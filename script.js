const slider=document.getElementById("billSlider");

slider.oninput=function(){

document.getElementById("billValue").innerText=this.value;

let units=Math.round(this.value/8);

document.getElementById("units").innerText=units;

};

function calculateSolar(){

let location=document.getElementById("location").value;

let bill=slider.value;

let units=Math.round(bill/8);

let name=document.getElementById("name").value;

let phone=document.getElementById("phone").value;

if(name=="" || phone==""){

alert("Please enter Name and Phone");

return;

}

let kw=Math.ceil(units/120);

let cost=kw*60000;

let subsidy=kw*18000;

let savings=bill*12*25;

let payback=Math.round(cost/(bill*12));

document.getElementById("kw").innerText=kw+" kW";

document.getElementById("cost").innerText="₹"+cost;

document.getElementById("subsidy").innerText="₹"+subsidy;

document.getElementById("savings").innerText="₹"+savings;

document.getElementById("payback").innerText=payback+" Years";


fetch("https://script.google.com/macros/s/AKfycbzaozPa5FGA8QNaPx_Ziroa-ZrxUbVdy0u8wnKQzlrHySeHGNRd5FsOuooRisFBCvk0/exec",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

name:name,
phone:phone,
location:location,
bill:bill,
units:units,
kw:kw,
cost:cost,
subsidy:subsidy,
savings:savings,
payback:payback

})

});

}