gsap.from("header h1", {
    duration: 1,
    y: 100,
    opacity: 0,
    ease: "power4.out",
    delay: 0.5
});

gsap.from("header h2", {
    duration: 1,
    y: 100,
    opacity: 0,
    ease: "power4.out",
    delay: 1
});

gsap.utils.toArray("section h3").forEach(h3 => {
    gsap.from(h3, {
        scrollTrigger: {
            trigger: h3,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    });
});
