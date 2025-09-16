let result={
  "tag": "",
  "free": true,
  "role": false,
  "user": "v7876589",
  "email": "v7876589@gamil.com",
  "score": 0,
  "state": "undeliverable",
  "domain": "gamil.com",
  "reason": "invalid_mailbox",
  "mx_found": true,
  "catch_all": null,
  "disposable": false,
  "smtp_check": false,
  "did_you_mean": "v7876589@gmail.com",
  "format_valid": true
}

submitBtn.addEventListener("click",async(e)=>{
    e.preventDefault()
    console.log("clicked!")
    resultCont.innerHTML=`<img  width="233" src="img/loading.svg" alt="">`
    let key="ema_live_3gkbpnnROoOj1VTf6PTC0lTTNajoKZSUxbwXvty9"
    let email=document.getElementById("username").value

    let url=`https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`
    let res=await fetch(url)
    let result=await res.json()
    let str=``
    for(key of Object.keys(result)){
    if(result[key] !=="" && result[key] !== " "){
        str=str+`<div>${key}: ${result[key]}</div>`
    }
}
console.log(str)
resultCont.innerHTML=str
})

 
