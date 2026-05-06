## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image (desktop only)
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart and view the cart dropdown
- Navigate through product images using previous/next arrows on mobile

### Screenshot

![Screenshot](./screenshot.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

---

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript
- localStorage for cart persistence

### What I learned

Working on this project helped me understand:

- How `position: absolute` anchors to the nearest positioned parent
- Why `visibility` + `opacity` works better than `display` for CSS transitions
- How to manage a gallery with both a lightbox (desktop) and inline arrows (mobile)
- How to persist data with `localStorage`

```css
/* Dropdown toggle using visibility instead of display */
.dropdown {
    display: none;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0.3s ease;
}

.dropdown.active {
    display: block;
    opacity: 1;
    pointer-events: all;
}
```

```js
// Persisting cart with localStorage
function saveCart() {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
}

function loadCart() {
    const saved = localStorage.getItem("cartItem");
    if (saved) {
        cartItem = JSON.parse(saved);
        renderCart();
        updateCartBadge();
    }
}
```

### Continued development

In future projects I want to focus on:

- Improving CSS architecture using BEM methodology
- Exploring CSS Grid for more complex layouts
- Adding smoother animations and micro-interactions
- Writing cleaner, more modular JavaScript

### Useful resources

- [MDN Web Docs - Position](https://developer.mozilla.org/en-US/docs/Web/CSS/position) - Helped me understand CSS positioning
- [MDN Web Docs - localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) - Guide to persisting data in the browser
- [CSS Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Great flexbox reference

### AI Collaboration

During this project I used Claude (Anthropic) as a debugging assistant. It helped me:

- Identify why my cart was showing `undefined` values (referencing `product` instead of `selectedProduct`)
- Fix nested media queries that were breaking my responsive styles
- Understand the difference between `position: relative` and `position: absolute`
- Debug the cart dropdown toggle animation
- Set up `localStorage` for cart persistence

---

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub - [@yourusername](https://github.com/yourusername)

---

## Acknowledgments
