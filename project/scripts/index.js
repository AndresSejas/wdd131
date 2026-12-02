const menubutton = document.querySelector('#menu');
const navlist = document.querySelector('nav');

menubutton.addEventListener('click', () => {
    navlist.classList.toggle('show');
    menubutton.classList.toggle('show')
});


// Get the current year 
const currentYear = document.querySelector("#currentyear") ;
currentYear.innerHTML = new Date().getFullYear();

// Get the last modified date
const lastModified = document.getElementById("lastModified");
lastModified.textContent = 'Last Modification: ' + document.lastModified;
