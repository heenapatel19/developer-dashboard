function getProfile(){

let username = document.getElementById("username").value

let profileDiv = document.getElementById("profile")

if(username === ""){
profileDiv.innerHTML = "Please enter username"
return
}

profileDiv.innerHTML = "Loading..."

fetch(`https://api.github.com/users/${username}`)

.then(response => response.json())

.then(data => {

if(data.message === "Not Found"){
profileDiv.innerHTML = "User Not Found"
return
}

let profile = `

<div class="profile-card">

<img src="${data.avatar_url}">

<h2>${data.name ? data.name : data.login}</h2>

<p>${data.bio ? data.bio : "No bio available"}</p>

<p>Followers: ${data.followers}</p>

<p>Following: ${data.following}</p>

<p>Public Repositories: ${data.public_repos}</p>

<a href="${data.html_url}" target="_blank">View GitHub Profile</a>

</div>

`

profileDiv.innerHTML = profile

})

.catch(error => {

profileDiv.innerHTML = "Error fetching data"

})

}

function toggleMode(){

document.body.classList.toggle("dark")

}