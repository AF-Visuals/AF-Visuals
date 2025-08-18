// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const mobileMenu = document.getElementById("mobileMenu")
  const hamburgers = mobileMenuBtn.querySelectorAll(".hamburger")

  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active")

    // Animate hamburger to X
    hamburgers.forEach((hamburger, index) => {
      if (mobileMenu.classList.contains("active")) {
        if (index === 0) hamburger.style.transform = "rotate(45deg) translate(6px, 6px)"
        if (index === 1) hamburger.style.opacity = "0"
        if (index === 2) hamburger.style.transform = "rotate(-45deg) translate(6px, -6px)"
      } else {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      }
    })
  })

  // Close mobile menu when clicking on links
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active")
      hamburgers.forEach((hamburger) => {
        hamburger.style.transform = "none"
        hamburger.style.opacity = "1"
      })
    })
  })
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// FAQ Accordion
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")
    const answer = item.querySelector(".faq-answer")

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active")

      // Close all other FAQ items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active")
        }
      })

      // Toggle current item
      if (isActive) {
        item.classList.remove("active")
      } else {
        item.classList.add("active")
      }
    })
  })
})

// Parallax Effect for Hero Background
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-bg")
  if (heroBackground) {
    heroBackground.style.transform = translateY(${scrolled * 0.5}px)
  }
})

// Scroll Animation Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animated")
    }
  })
}, observerOptions)

// Observe elements for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".portfolio-card, .testimonial-card, .faq-item, .client-logo")
  animateElements.forEach((el) => {
    el.classList.add("animate-on-scroll")
    observer.observe(el)
  })
})

// Portfolio Item Hover Effects
document.addEventListener("DOMContentLoaded", () => {
  const portfolioItems = document.querySelectorAll(".portfolio-item")

  portfolioItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      // Add slight rotation on hover
      const randomRotation = (Math.random() - 0.5) * 4 // Random rotation between -2 and 2 degrees
      this.style.transform = scale(1.05) rotate(${randomRotation}deg)
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) rotate(0deg)"
    })
  })
})

// Add loading animation delays
document.addEventListener("DOMContentLoaded", () => {
  const portfolioCards = document.querySelectorAll(".portfolio-card")
  const testimonialCards = document.querySelectorAll(".testimonial-card")
  const clientLogos = document.querySelectorAll(".client-logo")
  const faqItems = document.querySelectorAll(".faq-item")

  // Add staggered animation delays
  portfolioCards.forEach((card, index) => {
    card.style.animationDelay = ${index * 0.1}s
  })

  testimonialCards.forEach((card, index) => {
    card.style.animationDelay = ${index * 0.2}s
  })

  clientLogos.forEach((logo, index) => {
    logo.style.animationDelay = ${index * 0.1}s
  })

  faqItems.forEach((item, index) => {
    item.style.animationDelay = ${index * 0.1}s
  })
})

// Button Click Effects
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".cta-button, .view-project-btn")

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      const ripple = document.createElement("span")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.width = ripple.style.height = size + "px"
      ripple.style.left = x + "px"
      ripple.style.top = y + "px"
      ripple.classList.add("ripple")

      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })
})

// Add ripple effect styles dynamically
const style = document.createElement("style")
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)
