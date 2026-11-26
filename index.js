// ---- About tabs (Experience / Skills / Education) ----
var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(event, tabname){
    for (var tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for (var tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

// ---- Mobile menu ----
var menu = document.getElementById("sidemenu");

function openmenu(){
    menu.style.right = "0";
}
function closemenu(){
    menu.style.right = "-240px";
}

// Close the mobile menu when a nav link is tapped
menu.querySelectorAll("a").forEach(function(link){
    link.addEventListener("click", closemenu);
});

// ---- Contact form -> compose an email ----
const form = document.forms['submit-to-google-sheet'];
const msg = document.getElementById("msg");
const EMAIL = "royswapnil1999@gmail.com";

form.addEventListener("submit", function(e){
    e.preventDefault();
    const name = form.querySelector('[name="Name"]').value.trim();
    const email = form.querySelector('[name="Email"]').value.trim();
    const message = form.querySelector('[name="Message"]').value.trim();

    const subject = encodeURIComponent("Website enquiry from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;

    msg.innerHTML = "Opening your email client…";
    setTimeout(function(){ msg.innerHTML = ""; }, 5000);
});
