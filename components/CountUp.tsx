"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type CountUpProps = {
  value: string;
  className?: string;
  duration?: number;
};

export default function CountUp({
  value,
  className = "",
  duration = 1.8,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const numeric = Number.parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const decimals = Number.isInteger(numeric) ? 0 : 1;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const node = ref.current;
    if (!node || Number.isNaN(numeric)) return;

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        value: numeric,
        duration,
        ease: "power1.inOut",
        onUpdate: () => {
          node.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
        },
        scrollTrigger: {
          trigger: node,
          start: "top 92%",
          once: true,
        },
      });
    }, node);

    return () => ctx.revert();
  }, [numeric, suffix, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
