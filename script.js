

console.log("🐌 Loading slow animations...");


window.onload = function () {


    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 2s ease';
        document.body.style.opacity = '1';
    }, 200);


    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            setTimeout(() => {
                link.style.color = '#ee890e';
                link.style.fontWeight = 'bold';
                link.style.borderBottom = '2px solid #ee890e';
                link.style.transition = 'all 1s ease';
            }, 1500);
        }
    });


    revealContent();


    setupCardEffects();


    animatePhoto();

    console.log("✅ Slow animations ready - watch carefully!");
};



function revealContent() {

    const elements = [
        ...document.querySelectorAll('h1, h2, h3'),
        ...document.querySelectorAll('p'),
        ...document.querySelectorAll('.project-card, .interest-card'),
        ...document.querySelectorAll('form, .button-container')
    ].filter(el => el.isConnected);


    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 1.2s ease';


        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 500 + (index * 300));
    });
}

function setupCardEffects() {
    const cards = document.querySelectorAll('.project-card, .interest-card');

    cards.forEach(card => {

        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
            this.style.transition = 'all 0.6s ease';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            this.style.transition = 'all 0.8s ease';
        });


        card.addEventListener('click', function () {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 400);
        });
    });
}

function animatePhoto() {
    const photo = document.querySelector('.photo img');
    if (!photo) return;


    let direction = 1;
    setInterval(() => {
        photo.style.transform = `translateY(${direction * -12}px)`;
        photo.style.transition = 'transform 2s ease-in-out';
        direction *= -1;
    }, 3000);


    photo.addEventListener('mouseenter', function () {
        this.style.filter = 'drop-shadow(0 0 15px rgba(238, 137, 14, 0.5))';
        this.style.transition = 'filter 0.8s ease';
    });

    photo.addEventListener('mouseleave', function () {
        this.style.filter = 'drop-shadow(0 0 0px rgba(238, 137, 14, 0))';
        this.style.transition = 'filter 0.8s ease';
    });
}


const style = document.createElement('style');
style.textContent = `
    .project-card, .interest-card {
        transition: all 0.5s ease !important; /* SLOWER */
    }
    
    .nav-links a {
        transition: all 0.4s ease; /* SLOWER */
    }
    
    .photo img {
        transition: all 0.8s ease; /* SLOWER */
    }
    
    /* Add transitions for content */
    h1, h2, h3, p, form, .button-container {
        transition: all 0.8s ease;
    }
`;
document.head.appendChild(style);

const logo = document.querySelector('.logo');
if (logo) {
    setTimeout(() => {
        setInterval(() => {
            logo.style.transform = 'scale(1.1)';
            logo.style.color = '#ee890e';
            logo.style.transition = 'all 1s ease';

            setTimeout(() => {
                logo.style.transform = 'scale(1)';
                logo.style.color = '#333';
            }, 800);
        }, 5000);
    }, 2000);
}


setTimeout(() => {
    document.querySelectorAll('.download-btn, .submit-btn').forEach(btn => {
        btn.style.transition = 'all 0.5s ease';

        btn.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.08) translateY(-3px)';
            this.style.boxShadow = '0 12px 25px rgba(238, 137, 14, 0.25)';
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = '0 8px 20px rgba(0,0,0,0.3)';
        });
    });
}, 1000);