"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";

type Props = Omit<HTMLAttributes<HTMLElement>, "style" | "className" | "children"> & {
  /** 位移速度：正數＝比捲動慢（往下飄），負數＝比捲動快（往上飄） */
  speed?: number;
  /** 位移方向 */
  axis?: "y" | "x";
  /**
   * center：以元素離畫面中心的距離計算，元素在畫面正中央時歸零（適合頁面中段）
   * top：以頁面捲動量計算，頁面頂端時歸零（適合首頁主視覺）
   */
  anchor?: "center" | "top";
  /** 隨捲動淡出（只在 anchor="top" 時有效），數值是淡出所需的畫面高度比例 */
  fade?: number;
  /** 只在此寬度（px）以上啟用，避免手機上過度晃動 */
  from?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export default function Parallax({
  speed = 0.15,
  axis = "y",
  anchor = "center",
  fade,
  from = 0,
  as: Tag = "div",
  className,
  style,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia(`(min-width: ${from}px)`);

    let offset = 0;
    let frame = 0;
    let visible = false;

    const reset = () => {
      offset = 0;
      el.style.transform = "";
      el.style.opacity = "";
    };

    const update = () => {
      frame = 0;
      if (reduceMotion.matches || !wide.matches) return reset();

      const vh = window.innerHeight;
      let distance: number;
      if (anchor === "top") {
        distance = window.scrollY;
      } else {
        // 扣掉自己目前的位移，量到的才是原本的位置，避免越算越偏
        const rect = el.getBoundingClientRect();
        const top = axis === "y" ? rect.top - offset : rect.top;
        distance = vh / 2 - (top + rect.height / 2);
      }

      offset = distance * speed;
      el.style.transform =
        axis === "y" ? `translate3d(0, ${offset.toFixed(1)}px, 0)` : `translate3d(${offset.toFixed(1)}px, 0, 0)`;

      if (fade && anchor === "top") {
        el.style.opacity = String(Math.max(0, 1 - window.scrollY / (vh * fade)));
      }
    };

    const request = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    // 只有在畫面附近時才計算，省效能
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        request();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduceMotion.addEventListener("change", request);
    wide.addEventListener("change", request);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduceMotion.removeEventListener("change", request);
      wide.removeEventListener("change", request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, axis, anchor, fade, from]);

  return (
    <Tag {...rest} ref={ref} className={className} style={{ willChange: "transform", ...style }}>
      {children}
    </Tag>
  );
}
