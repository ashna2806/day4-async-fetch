function time(){
    return new Promise((resolve)=>{
   setTimeout(() => {
    console.log("server delay");
    resolve("delayed");
   }, 2000);
    });
}
time().then((Message)=>{  
    console.log(Message);
});