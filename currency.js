const BASEURL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies`;
;

const dropdowns = document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".To select");
const msg=document.querySelector(".msg");


for (let select of dropdowns) {
    for (currcode in countryList) {
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if (select.name === "selectfrom" && currcode === "USD") {
            newoption.selected = "selected";
        }
        else if (select.name === "selectto" && currcode === "INR") {
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change", (eve) => {
        updateFlag(eve.target);
    })
}

const updateFlag = (event) => {
    let currcode = event.value;                 
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = event.parentElement.querySelector("img");
    img.src = newsrc;
}
btn.addEventListener("click",async (eve)=>{
    eve.preventDefault();
    let amount=document.querySelector(".amount input");   
   let amtvalue=(amount.value);
    if(amtvalue===""||amtvalue<1){
        amtvalue=1;
        amount.value="1";
    }
    const URL=`${BASEURL}/${fromcurr.value.toLowerCase()}.json`;    ///${tocurr.value.toLowerCase()}
    let response =await fetch(URL);
    let data = await response.json();
    let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    let final_amount=rate*amtvalue;
    msg.innerText=`${amtvalue} ${fromcurr.value} = ${final_amount} ${tocurr.value}`;
    
})
 