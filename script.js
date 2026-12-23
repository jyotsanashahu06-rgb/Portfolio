document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       SCROLL REVEAL ANIMATION
    ========================= */

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );


    document
        .querySelectorAll(".reveal")
        .forEach((element) => {

            observer.observe(element);

        });


    /* =========================
       ACTIVE NAVBAR
    ========================= */

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll(".nav-link");


    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {

                current =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href")
                === "#" + current
            ) {

                link.classList.add("active");

            }

        });

    });


    /* =========================
       MOBILE NAVBAR CLOSE
    ========================= */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const navbar =
                document.getElementById("mainNav");

            if (navbar.classList.contains("show")) {

                bootstrap
                    .Collapse
                    .getOrCreateInstance(navbar)
                    .hide();

            }

        });

    });


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm =
        document.getElementById("contactForm");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                const button =
                    contactForm.querySelector("button");


                button.innerHTML =
                    '<i class="bi bi-check2-circle"></i> Message Ready!';

                button.disabled = true;


                setTimeout(() => {

                    contactForm.reset();

                    button.innerHTML =
                        'Send Message <i class="bi bi-send"></i>';

                    button.disabled = false;

                }, 2500);

            }
        );

    }

});