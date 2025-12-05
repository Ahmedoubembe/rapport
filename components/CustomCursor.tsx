"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    // Only enable on desktop/laptop (fine pointer and large screens)
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      !window.matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }

    // Dynamically load GSAP
    const gsapScript = document.createElement("script");
    gsapScript.src =
      "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.10.4/gsap.min.js";
    gsapScript.async = true;
    document.body.appendChild(gsapScript);

    // Dynamically load Mouse Follower
    const mouseFollowerScript = document.createElement("script");
    mouseFollowerScript.src =
      "https://unpkg.com/mouse-follower@1/dist/mouse-follower.min.js";
    mouseFollowerScript.async = true;
    document.body.appendChild(mouseFollowerScript);

    // Dynamically load Mouse Follower CSS
    const mouseFollowerCSS = document.createElement("link");
    mouseFollowerCSS.rel = "stylesheet";
    mouseFollowerCSS.href =
      "https://unpkg.com/mouse-follower@1/dist/mouse-follower.min.css";
    document.head.appendChild(mouseFollowerCSS);

    // Initialize cursor after scripts load
    mouseFollowerScript.onload = () => {
      // Wait for GSAP to load as well
      const checkGSAP = setInterval(() => {
        // @ts-ignore
        if (window.gsap && window.MouseFollower) {
          clearInterval(checkGSAP);

          // @ts-ignore
          new window.MouseFollower({
            el: null,
            container: document.body,
            className: "mf-cursor",
            innerClassName: "mf-cursor-inner",
            textClassName: "mf-cursor-text",
            mediaClassName: "mf-cursor-media",
            mediaBoxClassName: "mf-cursor-media-box",
            iconSvgClassName: "mf-svgsprite",
            iconSvgNamePrefix: "-",
            iconSvgsrc: "",
            dataAttr: "cursor",
            hiddenState: "-hidden",
            textState: "-text",
            iconState: "-icon",
            activeState: "-active",
            mediaState: "-media",
            stateDetection: {
              "-pointer":
                'a, button, [role="button"], input[type="button"], input[type="submit"]',
              "-hidden": "iframe",
            },
            visible: true,
            visibleOnState: false,
            speed: 0.55,
            ease: "expo.out",
            overwrite: true,
            skewing: 3,
            skewingText: 2,
            skewingIcon: 2,
            skewingMedia: 2,
            skewingDelta: 0.001,
            skewingDeltaMax: 0.15,
            stickDelta: 0.15,
            showTimeout: 20,
            hideOnLeave: true,
            hideTimeout: 300,
            hideMediaTimeout: 300,
          });
        }
      }, 50);
    };

    // Cleanup
    return () => {
      gsapScript.remove();
      mouseFollowerScript.remove();
      mouseFollowerCSS.remove();
    };
  }, []);

  return null;
}
