// Array of Threats
const threatsData = [
    {
        name: "Phishing",
        category: "Social Engineering",
        description: "Fraudulent communications designed to trick users into revealing sensitive data like passwords.",
        image: "https://mctabogados.com/wp-content/uploads/2025/05/Phising.png"
    },
    {
        name: "Man-in-the-Middle (MitM)",
        category: "Network",
        description: "An attacker intercepts communication between two parties to steal data or eavesdrop.",
        image: "https://miro.medium.com/v2/1*GhDEH_3VNFnhU7mQVz90QQ.jpeg"
    },
    {
        name: "SQL Injection (SQLi)",
        category: "Application",
        description: "Malicious SQL statements inserted into database query fields to manipulate backend data.",
        image: "https://media.licdn.com/dms/image/v2/C4E12AQF4KQWgn23b9A/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1520225595368?e=2147483647&v=beta&t=4STEupO8k4EkStXR9W1sZeXnMAZRV3SD5kWSUzH42Fc"
    },
    {
        name: "Ransomware",
        category: "Malware",
        description: "Malicious software that encrypts user files and demands payment for the decryption key.",
        image: "https://web-assets.esetstatic.com/wls/2018/06/que-ransomware-resulta-m%C3%A1s-da%C3%B1ino.jpg"
    },
    {
        name: "Denial of Service (DoS)",
        category: "Network",
        description: "Overwhelming a system's resources so it cannot respond to legitimate user requests.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCcDQg5Wd1kmsIXTmWaaJhZbkTr_h7VJcQ-06aITGhCtlci-nwwXZzemfV&s=10"
    },
    {
        name: "Cross-Site Scripting (XSS)",
        category: "Application",
        description: "Injecting malicious scripts into trusted websites viewed by other unsuspecting users.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvtG6Q7thKuPLdoP8V0o5BgJTDk9LWCXaNl1OclzHE1Q&s=10"
    },
    {
        name: "Spear Phishing",
        category: "Social Engineering",
        description: "Targeted phishing campaigns customized for a specific individual or organization.",
        image: "https://www.esecurityawareness.com/wp-content/uploads/2017/06/Phishing-Methods.jpg"
    },
    {
        name: "Brute Force Attack",
        category: "Application",
        description: "Systematic trial-and-error guessing of passwords or encryption keys until successful.",
        image: "https://media.geeksforgeeks.org/wp-content/uploads/20250823150037852235/brute_force_attack.webp"
    },
    {
        name: "Zero-Day Exploit",
        category: "Application",
        description: "Attacks targeting a previously unknown software vulnerability before a patch is released.",
        image: "https://res.cloudinary.com/dlpitjizv/image/upload/v1685725554/impact/medium_05202020_what_is_a_zero_day_Hero_a5a0e9be80.jpg"
    },
    {
        name: "Trojan Horse",
        category: "Malware",
        description: "Malicious programs disguised as legitimate software to deceive system users.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc7lnXF8qJgPCOTUNFqvIwm8M7hJGyrWPKOnCqGHoXhHYVwgvS3CabFqM&s=10"
    },
    {
        name: "Credential Stuffing",
        category: "Application",
        description: "Automated injection of breached username/password pairs across multiple web services.",
        image: "https://www.noticias.ltda/wp-content/uploads/2019/04/Credential-Stuffing.png"
    },
    {
        name: "DNS Spoofing",
        category: "Network",
        description: "Corrupting DNS server records to redirect online traffic to fraudulent websites.",
        image: "https://www.onoratoinformatica.it/wp-content/uploads/2025/04/dns-spoofing-funzionamento-image.png"
    },
    {
        name: "Spyware",
        category: "Malware",
        description: "Software that secretly gathers information about a person or organization and reports it.",
        image: "https://kb.rolosa.com/wp-content/uploads/2019/08/spyware.jpg"
    },
    {
        name: "Insider Threat",
        category: "Social Engineering",
        description: "Security risks originating from people within the organization, like disgruntled employees.",
        image: "https://static.wixstatic.com/media/e673f8_6f7945ead19a4b7b8821b59b27d08602~mv2.png/v1/fill/w_568,h_320,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e673f8_6f7945ead19a4b7b8821b59b27d08602~mv2.png"
    },
    {
        name: "Session Hijacking",
        category: "Network",
        description: "Exploiting a valid computer session to gain unauthorized access to information or services.",
        image: "https://cdn.acunetix.com/wp-content/uploads/2019/05/11110907/samesite_featured.png"
    },
    {
        name: "Rootkit",
        category: "Malware",
        description: "A collection of software designed to enable unauthorized access to a computer while hiding its presence.",
        image: "https://cdn.prod.website-files.com/62e153e41d6ee298cc9a98f7/65970aa1312fe5797e0d6b33_Captura.JPG"
    }
];

const container = document.querySelector("#threats-container");
const filterButtons = document.querySelectorAll(".filter-btn");

// Display cards function
function displayThreats(threatsList) {
    container.innerHTML = ""; // Cleaning container
    
    threatsList.forEach(threat => {
        const cardHTML = `
            <div class="threat-card">
                <img src="${threat.image}" alt="${threat.name}" loading="lazy" width="250">
                <div class="threat-info">
                    <span class="threat-category">${threat.category}</span>
                    <h3>${threat.name}</h3>
                    <p>${threat.description}</p>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// Charge all cards
displayThreats(threatsData);

// Event listener for all types buttons
filterButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        // Change the class
        filterButtons.forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");

        const filterValue = e.target.getAttribute("data-filter");

        if (filterValue === "all") {
            displayThreats(threatsData);
        } else {
            const filteredThreats = threatsData.filter(threat => threat.category === filterValue);
            displayThreats(filteredThreats);
        }
    });
});

// --- FORM AND LOCALSTORAGE ---
const threatForm = document.querySelector("#threat-form");
const queryCounterDisplay = document.querySelector("#query-counter");
const securityBadgeDisplay = document.querySelector("#security-badge span");

let consultationCount = Number(window.localStorage.getItem("threatConsultations-ls")) || 0;

function updateLocalStorageDisplay(count) {
    queryCounterDisplay.textContent = `Total questions asked: ${count}`;

    if (count === 0) {
        securityBadgeDisplay.textContent = "Novice in Training 🌱";
    } else if (count > 0 && count < 3) {
        securityBadgeDisplay.textContent = "Cautious Learner 🛡️";
    } else if (count >= 3 && count < 6) {
        securityBadgeDisplay.textContent = "Security Conscious 🔍";
    } else {
        securityBadgeDisplay.textContent = "Cyber Guardian / Well Protected 🔒⭐";
    }
}

updateLocalStorageDisplay(consultationCount);

threatForm.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const userName = document.querySelector("#user-name").value;
    const userQuery = document.querySelector("#user-query").value;

    consultationCount++;

    window.localStorage.setItem("threatConsultations-ls", consultationCount);

    updateLocalStorageDisplay(consultationCount);

    threatForm.reset();
});