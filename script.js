async function getProfile() {
    const username=document.getElementById("username").value;
    const status=document.getElementById("status");
    const profile=document.getElementById("profile");
    status.innerHTML="..loading";
    profile.innerHTML="";
        document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault(); // stops page reload
    profile();
});
    try {
        const response=await fetch(`https://api.github.com/users/${username}`);
        if(!response.ok){
            throw new Error("username not found");
        }
        const data= await response.json();
        console.log(data);
        profile.innerHTML=`<h2> ${data.name||data.login}</h2>
    <img src="${data.avatar_url}" width="150">
    <p>${data.bio||"bio didn't found"}</p>
    <p>Public Repos: ${data.public_repos}</p>`;
     status.innerHTML="success";
        
    } catch (error) {
        status.innerHTML=error.message;
        profile.innerHTML="";
    }


}

