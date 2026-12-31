// Helper(s)
let $ = (e) => document.querySelector(e);

// Dots
let dots = $(".dots");

// Function
function animate(element, className) {
  element.classList.add(className);
  setTimeout(() => {
    element.classList.remove(className);
    setTimeout(() => {
      animate(element, className);
    }, 500);
  }, 2500);
}

// Execution
animate(dots, "dots--animate");

// Redirect to the newest page after a certain time period
setTimeout(() => {
    const yearPages = document.querySelectorAll('.year-menu a[href*="messages"]');
    const newestPage = yearPages[yearPages.length - 1];
    if (newestPage) window.location.href = newestPage.href;
}, 30000);
