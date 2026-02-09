import { useEffect } from "react";

const UseEffect = () => {

    useEffect(() => {
        if (window.$ && window.$(".testimonial-carousel").length) {
            window.$(".testimonial-carousel").owlCarousel({
                autoplay: true,
                smartSpeed: 1000,
                margin: 24,
                dots: true,
                loop: true,
                nav: false,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }
    }, [])

    return <></>
}

export default UseEffect