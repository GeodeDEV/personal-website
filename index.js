// bro stop going through my scripts
// like you're not going to find anything

const openPopup = document.getElementById("openPopup")
const overlay = document.getElementById("overlay")
const popup = document.getElementById("popup")

openPopup.addEventListener("click", function(){
    overlay.classList.add("active");
})

overlay.addEventListener("click", function(e){
    if (e.target === overlay) {
        overlay.classList.remove("active");
    }
})

const discordID = "1289242085509169172"

async function getDiscordProfile(){
    const response = await fetch(
        `https://api.lanyard.rest/v1/users/${discordID}`
    )

    const result = await response.json()
    const user = result.data.discord_user

    const avatar = user.avatar

    document.getElementById("discordPFP").src = `https://cdn.discordapp.com/avatars/${discordID}/${avatar}.png?size=128`

    document.getElementById("discordName").textContent = user.username

    const icon = document.querySelector(".status")

    if (result.data.discord_status === "online"){
        icon.style.backgroundColor = "#19d300";
        document.getElementById("statusText").textContent = "Online"
    }

    else if (result.data.discord_status === "dnd"){
        icon.style.backgroundColor = "#bd0000";
        document.getElementById("statusText").textContent = "Do Not Disturb"
    }

    else if (result.data.discord_status === "idle"){
        icon.style.backgroundColor = "#ffa600";
        document.getElementById("statusText").textContent = "Idle"
    }

    else if (result.data.discord_status === "offline"){
        icon.style.backgroundColor = "#424242";
        document.getElementById("statusText").textContent = "Offline"
    }

    else{
        icon.style.backgroundColor = "#a200ff"
    }

    console.log(result.data.discord_status)
}

getDiscordProfile()

const dText = document.getElementById("dText") 

dText.addEventListener("click", function(){
    window.location.href = 'https://discord.com/users/1289242085509169172'
})

const starWrapper = document.querySelector(".star-wrapper")

function scaleStars() {
    if (window.innerWidth > 1920){
        starWrapper.style.transform = `scale(${window.innerWidth / 1920})`
        starWrapper.style.transformOrigin = "top left"
    } else {
        starWrapper.style.transform = "scale(1)"
    }
}
scaleStars()

window.addEventListener("resize", scaleStars)