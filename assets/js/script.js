const cursor = new MouseFollower();
// Header
// <!-- For Smooth Scroll -->
const lenis = new Lenis();

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);


// For G-Recruitmrnt Js


 // Register ScrollTrigger plugin
 gsap.registerPlugin(ScrollTrigger);

 // Hero animation
 gsap.timeline()
   .to('.hero-content h1', { duration: 1, opacity: 1, y: 0, ease: 'power2.out' })
   .to('.hero-content p', { duration: 0.8, opacity: 1, y: 0, ease: 'power2.out' }, '-=0.5');

 // Stacked Images Animation
 const stackImages = gsap.utils.toArray('.stack-image');

 // Create timeline for the stacked animation
 const stackTimeline = gsap.timeline({
   scrollTrigger: {
     trigger: '.stacked-section',
     start: 'top top',
     end: 'bottom bottom',
     scrub: 1,
     pin: '.sticky-container',
    markers: false,
   }
 });

 stackImages.forEach((image, index) => {
  // Calculate the start time for each image (staggered)
  const startTime = index * 1 // Each image starts 0.25 seconds after the previous

  // Animate each image moving up and rotating
  stackTimeline.to(
    image,
    {
      y: -window.innerHeight - 200, // Move completely off screen
      rotation: gsap.utils.random(30, 60), // Random rotation for natural feel
      duration: 1,
      ease: "power2.inOut",
    },
    startTime,
  )

})

// stackImages.forEach((image, index) => {
//   // Set initial state for images entering from bottom
//   gsap.set(image, {
//     y: window.innerHeight + 200,
//     opacity: 0,
//     scale: 0.8,
//   })

//   // Animate images entering the stack
//   gsap.to(image, {
//     y: 0,
//     opacity: 1,
//     scale: 1,
//     duration: 0.8,
//     ease: "back.out(1.7)",
//     delay: index * 0.1,
//     scrollTrigger: {
//       trigger: ".stacked-section",
//       start: "top bottom",
//       end: "top center",
//       scrub: false,
//     },
//   })
// })
 // Refresh ScrollTrigger on window resize
 window.addEventListener('resize', () => {
   ScrollTrigger.refresh();
 });