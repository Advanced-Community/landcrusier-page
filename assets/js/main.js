const navbarLinks = document.querySelector('.navbar');

/**@param {HTMLUListElement} parent */
const removeSelectNav = (parent) => {
    for (const child of parent.children) {
        if (child.firstElementChild.classList.contains('selected')) {
            child.firstElementChild.classList.remove('selected');
        }
    }
}

navbarLinks.addEventListener('click', (event) => {

    /**@type {HTMLAnchorElement} */
    const ul = event.target.parentElement.parentElement;
    removeSelectNav(ul);
    
    if (event.target.tagName === 'A') {
        /**@type {HTMLAnchorElement} */
        const a = event.target;
        
        
        a.classList.add('selected');

       /*  const href = a.getAttribute('href');
        const targetId = href.substring(1);
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({ behavior: 'smooth' }); */
    }
});

document.body.onload = () => {
    const firstLink = document.querySelector('.navbar a');
    if (firstLink) {
        firstLink.click();
    }
};