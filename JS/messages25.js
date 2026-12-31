let currentPage = 0;
const totalPages = 25;
const basePath = '../IMG25/'; // Base path for images

// Array of content for each page
const pagesContent = [
    { img: `${basePath}photo1.webp`, message: 'From the moment we met, it felt like fate was bringing us together.' },
    { img: `${basePath}photo2.webp`, message: 'Every day with you feels like writing a new page in our beautiful story.' },
    { img: `${basePath}photo3.webp`, message: 'Your smile lights up my world in ways I never thought possible.' },
    { img: `${basePath}photo4.webp`, message: 'No matter the day, your love always brings warmth to my heart.' },
    { img: `${basePath}photo5.webp`, message: 'I cherish the simple moments—like holding your hand or hugging you tightly.' },

    { img: `${basePath}photo6.webp`, message: 'In your embrace, I’ve found both my comfort and my love.' },
    { img: `${basePath}photo7.webp`, message: 'Thinking of you brings an unexplainable joy that fills my heart every time.' },
    { img: `${basePath}photo8.webp`, message: 'You inspire me to be the best version of myself, every single day.' },
    { img: `${basePath}photo9.webp`, message: 'Your laughter is one of my favorite sounds, and I never tire of hearing it.' },
    { img: `${basePath}photo10.webp`, message: 'I feel so lucky to wake up each day knowing you’re by my side.' },

    { img: `${basePath}photo11.webp`, message: 'You truly are the light that brightens even my darkest days.' },
    { img: `${basePath}photo12.webp`, message: 'And when I look at you, I see all the love I could ever hope for.' },
    { img: `${basePath}photo13.webp`, message: 'No matter where life takes us, my heart will always belong to you.' },
    { img: `${basePath}photo14.webp`, message: 'You will forever be my favorite chapter in the book of my life.' },
    { img: `${basePath}photo15.webp`, message: 'So thank you for making every day feel like a new adventure.' },

    { img: `${basePath}photo16.webp`, message: 'You’re the wish I made that came true in the most beautiful way.' },
    { img: `${basePath}photo17.webp`, message: 'With you, I’ve found a love deeper than I ever imagined.' },
    { img: `${basePath}photo18.webp`, message: 'Being with you feels awesome, loved, cared.' },
    { img: `${basePath}photo19.webp`, message: 'I look forward to a lifetime of dreams shared together.' },
    { img: `${basePath}photo20.webp`, message: 'With this booklet, I celebrate the incredible gift that is you.' },

    { img: `${basePath}photo21.webp`, message: 'Happy 25th birthday to the one who makes my life complete.' },
    { img: `${basePath}photo22.webp`, message: 'I love you more with every moment we share together.' },
    { img: `${basePath}photo23.webp`, message: 'You are, and always will be, the love of my life.' },
    { img: `${basePath}photo24.webp`, message: 'Here’s to many more beautiful years together, my love.' },
    { img: `${basePath}photo25.webp`, message: 'Happy 25th Birthday, Mizuho' },
    // Add content for all 25 pages here
];

// Generate pages dynamically based on content
function createPages() {
    const book = document.getElementById('book');
    pagesContent.forEach((content, index) => {
        const page = document.createElement('div');
        page.className = 'page';
        page.id = `page-${index + 1}`;

        const img = document.createElement('img');
        img.src = content.img;
        img.className = 'page-img';

        const textContainer = document.createElement('div');
        textContainer.className = 'page-content';
        textContainer.textContent = content.message;

        page.appendChild(img);
        page.appendChild(textContainer);
        book.appendChild(page);

        // Add click event to the image to move to the next page
        img.addEventListener('click', nextPage);
    });
}

// Show or hide pages based on the current page index
function updateBook() {
    const pages = document.querySelectorAll('.page');
    pages.forEach((page, index) => {
        page.classList.toggle('active', index === currentPage);
    });
}

function nextPage() {
    if (currentPage < totalPages) currentPage++;
    updateBook();
}

function prevPage() {
    if (currentPage > 0) currentPage--;
    updateBook();
}

function goToPage() {
    const pageInput = document.getElementById('page-input').value;
    const pageNum = parseInt(pageInput, 10);
    if (pageNum >= 0 && pageNum <= totalPages) {
        currentPage = pageNum;
        updateBook();
    } else {
        alert("Please enter a valid page number between 0 and 25.");
    }
}

// Swipe functionality for mobile devices
let touchStartX = 0;

document.getElementById('book').addEventListener('touchstart', function(event) {
    touchStartX = event.touches[0].clientX;
});

document.getElementById('book').addEventListener('touchend', function(event) {
    const touchEndX = event.changedTouches[0].clientX;
    const swipeDistance = touchStartX - touchEndX;

    if (Math.abs(swipeDistance) > 50) { // Threshold for swipe detection
        if (swipeDistance > 0) {
            nextPage(); // Swipe left (next page)
        } else {
            prevPage(); // Swipe right (previous page)
        }
    }
});

// Initialize the book
createPages();
updateBook();