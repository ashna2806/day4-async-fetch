function time(){
    return new Promise((resolve)=>{
   setTimeout(() => {
    console.log("server delay");
    resolve("delayed");
   }, 2000);
    });
}
async function second() {
    const n=await time();
    console.log(n);
}
second();





