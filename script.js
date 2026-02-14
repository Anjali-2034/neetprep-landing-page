// ================= FORM SUBMISSION =================

const form = document.getElementById("leadForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const consent = document.getElementById("consent");

        if (!consent || !consent.checked) {
            alert("Please provide consent before proceeding.");
            return;
        }

        // Validate Phone Number (must be +91 + 10 digits)
        const phoneInput = document.getElementById("phoneInput");
        if (phoneInput) {
            const phoneNumber = phoneInput.value.replace(/\D/g, ''); // Remove non-digits
            // Check if it has 12 digits (91 + 10 digits)
            if (phoneNumber.length !== 12 || !phoneInput.value.startsWith("+91 ")) {
                alert("Please enter a valid 10-digit phone number starting with +91.");
                return;
            }
        }

        window.location.href = "https://www.neetprep.com/newui/OffersDisplay";
    });
}

// ================= PHONE NUMBER FORMATTING =================
const phoneInput = document.getElementById("phoneInput");

if (phoneInput) {
    // Set default prefix on focus
    phoneInput.addEventListener("focus", function() {
        if (this.value === "") {
            this.value = "+91 ";
        }
    });

    // Handle input to enforce format
    phoneInput.addEventListener("input", function(e) {
        let value = this.value;
        
        // Ensure it always starts with +91 
        if (!value.startsWith("+91 ")) {
            value = "+91 " + value.replace(/^\+91\s?/, "");
        }
        
        // Extract the part after +91 
        let numberPart = value.substring(4);
        
        // Remove any non-digit characters from the number part
        numberPart = numberPart.replace(/\D/g, "");
        
        // Limit to 10 digits
        if (numberPart.length > 10) {
            numberPart = numberPart.substring(0, 10);
        }
        
        // Update the value
        this.value = "+91 " + numberPart;
    });

    // Clear if empty on blur (optional, keeps UI clean)
    phoneInput.addEventListener("blur", function() {
        if (this.value === "+91 ") {
            this.value = "";
        }
    });
    
    // Prevent cursor from moving into the prefix (simple version)
    phoneInput.addEventListener("click", function() {
        if (this.selectionStart < 4) {
            this.setSelectionRange(4, 4);
        }
    });
    
    phoneInput.addEventListener("keydown", function(e) {
        // Prevent backspace if cursor is at or before position 4
        if (e.key === "Backspace" && this.selectionStart <= 4) {
            e.preventDefault();
        }
    });
}

// ================= 3D TILT EFFECT =================
// Simple vanilla JS implementation of a tilt effect
// Apply to both desktop AND mobile
const tiltElements = document.querySelectorAll(".poster-image, .form-card");

if (true) { // Always run, regardless of screen width
    tiltElements.forEach(el => {
        // ... (rest of the logic remains same for desktop mouse events)
        
        // Add basic touch support for mobile with throttling
        let isThrottled = false;
        el.addEventListener("touchmove", (e) => {
             if (isThrottled) return;
             isThrottled = true;
             setTimeout(() => isThrottled = false, 50); // Run at 20fps max

             // simplified touch tilt logic
             const touch = e.touches[0];
             const rect = el.getBoundingClientRect();
             const x = touch.clientX - rect.left;
             const y = touch.clientY - rect.top;
             
             const centerX = rect.width / 2;
             const centerY = rect.height / 2;
             
             const rotateX = ((y - centerY) / centerY) * -5;
             const rotateY = ((x - centerX) / centerX) * 5;
             
             el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        el.addEventListener("touchend", () => {
             el.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
        });

        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 5;

            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        el.addEventListener("mouseleave", () => {
            el.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
        });
        
        // Add smooth transition for the reset
        el.style.transition = "transform 0.1s ease-out"; 
    });
}


// ================= COUNTER ANIMATION =================
const statsSection = document.querySelector(".toppers-heading");

if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

function animateCounter() {
    const heading = document.querySelector(".toppers-heading");
    // Find the text node that contains "10k+"
    // We need to wrap "10k+" in a span if it isn't already, or just target the start
    // Current HTML: 10k+ and Counting <span class="toppers-badge">...
    
    // Let's creatively replace the text content temporarily
    const originalText = heading.innerHTML;
    // We want to animate the number 10000
    
    let startTimestamp = null;
    const duration = 2000; // 2 seconds
    const finalValue = 10000;
    
    // Create a temporary span for the number
    const tempSpan = document.createElement("span");
    tempSpan.style.display = "inline-block";
    tempSpan.style.width = "110px"; // prevent layout shift
    tempSpan.style.textAlign = "right";
    
    // Reconstruct heading with our counter
    heading.innerHTML = "";
    heading.appendChild(tempSpan);
    heading.innerHTML += "+ and Counting <span class='toppers-badge'>NEET Toppers</span>";
    
    const counterSpan = heading.querySelector("span:first-child");

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Easing function for smooth finish
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        const currentVal = Math.floor(easeOutQuart * finalValue);
        counterSpan.textContent = currentVal.toLocaleString() + "k"; // format as 10k
        
        // Actually we want just the number, then append 'k' 
        // logic: 0 to 10
        const displayVal = (currentVal / 1000).toFixed(1);
        counterSpan.textContent = displayVal.replace('.0', '') + "k";

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
             // Restore exactly original for perfect match
             heading.innerHTML = originalText;
        }
    };
    
    window.requestAnimationFrame(step);
}

const featureCards = document.querySelectorAll(".feature-card");

// Disable reveal animation on mobile
if (featureCards.length > 0 && window.innerWidth > 900) {

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.transition =
                        `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    revealObserver.unobserve(entry.target); // performance win
                }
            });
        },
        { threshold: 0.2 }
    );

    featureCards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        revealObserver.observe(card);
    });
}
