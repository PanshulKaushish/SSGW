import React, { useEffect, useRef, useState } from 'react'

function Reveal({ children, className = "", animation = "", duration = "", delay = "" }) {
    const show = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );

        if (show.current) {
            observer.observe(show.current);
        }

        return () => observer.disconnect();
    }, [])
    return (
        <div ref={show} className={` ${!visible ? "reveal-hidden" : ""} ${visible ? animation : ""} ${duration} ${delay} ${className}`}>
            {children}
        </div>

    )
}

export default Reveal
