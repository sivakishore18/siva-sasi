console.log(document);
document.getElementById("s1").innerHTML="sivakishore"
let p=document.getElementById("s2");
p.innerHTML="asfgsbceddb";
function addRow(){
    let table=document.getElementById("s3");
    let newrow=table.insertRow();
    let cell11=newrow.insertCell(0);
    let cell22=newrow.insertCell(1);
    let cell33=newrow.insertCell(2);
    
    cell11.innerHTML="4";
    cell22.innerHTML="kumar";
    cell33.innerHTML="26";
}
addRow();