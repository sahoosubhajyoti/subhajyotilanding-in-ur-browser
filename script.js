
        // Sticky Navbar Logic
        const navbar = document.getElementById('navbar');
        const heroSection = document.getElementById('home');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Hero is visible, hide navbar
                    navbar.classList.remove('show');
                } else {
                    // Hero is not visible, show navbar
                    navbar.classList.add('show');
                }
            });
        }, {
            threshold: 0.1 // Trigger when 10% of hero is visible
        });
        
        observer.observe(heroSection);

        // Smooth Scrolling for Navigation Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add some interactive hover effects
        const heroContent = document.querySelector('.hero-content');
        
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 0.5;
                const x = (mouseX - 0.5) * speed;
                const y = (mouseY - 0.5) * speed;
                
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
        });

        // Contact Form Submission Logic
        const form = document.getElementById('contact-form');
        const result = document.getElementById('form-result');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);
            result.innerHTML = "Sending...";
            result.style.color = "#555";

            fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: json
                })
                .then(async (response) => {
                    let json = await response.json();
                    if (response.status == 200) {
                        result.innerHTML = "Form submitted successfully!";
                        result.style.color = "green";
                    } else {
                        console.log(response);
                        result.innerHTML = json.message;
                        result.style.color = "red";
                    }
                })
                .catch(error => {
                    console.log(error);
                    result.innerHTML = "Something went wrong!";
                    result.style.color = "red";
                })
                .then(function() {
                    form.reset();
                    setTimeout(() => {
                        result.style.display = "none";
                        result.innerHTML = "";
                        result.style.display = "block";
                    }, 5000);
                });
        });
  