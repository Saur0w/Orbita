"use client";

import { useRef } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { useLocale, useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import PerspectiveText from "@/ui/PerspectiveText";
import philoBanner from "../../../public/images/philo.png";
import styles from "./style.module.scss";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ELEMENT_KEYS = ["circle", "axis", "cylinder"] as const;

export default function Philo() {
    const t = useTranslations("Philo");
    const locale = useLocale();

    const philoRef = useRef<HTMLElement | null>(null);
    const headerRef = useRef<HTMLDivElement | null>(null);
    const tagRef = useRef<HTMLSpanElement | null>(null);
    const titleRef = useRef<HTMLHeadingElement | null>(null);
    const imageSectionRef = useRef<HTMLDivElement | null>(null);
    const infoCardRef = useRef<HTMLDivElement | null>(null);
    const infoHeadingRef = useRef<HTMLHeadingElement | null>(null);
    const elementsListRef = useRef<HTMLDivElement | null>(null);
    const infoDescRef = useRef<HTMLParagraphElement | null>(null);
    const ctaRef = useRef<HTMLAnchorElement | null>(null);

    useGSAP(
        (_, contextSafe) => {
            if (!contextSafe) return;
            if (
                typeof window !== "undefined" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
                return;
            }

            let isCancelled = false;
            let hasTitleRevealed = false;
            let hasInfoRevealed = false;
            let headerTitleSplit: SplitText | null = null;
            let infoHeadingSplit: SplitText | null = null;
            let titleTween: gsap.core.Tween | null = null;
            let infoTimeline: gsap.core.Timeline | null = null;
            let tagTween: gsap.core.Tween | null = null;

            const cleanupSplitAnimations = () => {
                titleTween?.scrollTrigger?.kill();
                titleTween?.revert();
                titleTween = null;

                headerTitleSplit?.revert();
                headerTitleSplit = null;

                infoTimeline?.scrollTrigger?.kill();
                infoTimeline?.revert();
                infoTimeline = null;

                infoHeadingSplit?.revert();
                infoHeadingSplit = null;

                const nonSplitTargets = [
                    ...(elementsListRef.current
                        ? Array.from(elementsListRef.current.children)
                        : []),
                    infoDescRef.current,
                    ctaRef.current,
                ].filter((el): el is Element => Boolean(el));

                if (nonSplitTargets.length) {
                    gsap.set(nonSplitTargets, { clearProps: "transform,opacity" });
                }
            };

            const initSplitText = contextSafe(() => {
                if (isCancelled) return;

                cleanupSplitAnimations();

                if (titleRef.current) {
                    headerTitleSplit = new SplitText(titleRef.current, {
                        type: "lines",
                        mask: "lines",
                        linesClass: `${styles.splitLine} splitLine`,
                    });

                    if (!hasTitleRevealed) {
                        titleTween = gsap.fromTo(
                            headerTitleSplit.lines,
                            { yPercent: 120 },
                            {
                                yPercent: 0,
                                duration: 1.15,
                                stagger: 0.12,
                                ease: "power4.out",
                                clearProps: "transform",
                                onStart: () => {
                                    hasTitleRevealed = true;
                                },
                                scrollTrigger: {
                                    trigger: titleRef.current,
                                    start: "top 85%",
                                    toggleActions: "play none none none",
                                },
                            }
                        );
                    }
                }

                if (infoHeadingRef.current && imageSectionRef.current) {
                    infoHeadingSplit = new SplitText(infoHeadingRef.current, {
                        type: "lines",
                        mask: "lines",
                        linesClass: `${styles.splitLine} splitLine`,
                    });

                    if (!hasInfoRevealed) {
                        const tl = gsap.timeline({
                            onStart: () => {
                                hasInfoRevealed = true;
                            },
                            scrollTrigger: {
                                trigger: imageSectionRef.current,
                                start: "top 80%",
                                toggleActions: "play none none none",
                            },
                        });

                        tl.fromTo(
                            infoHeadingSplit.lines,
                            { yPercent: 115, opacity: 0 },
                            {
                                yPercent: 0,
                                opacity: 1,
                                duration: 1.0,
                                stagger: 0.1,
                                ease: "power4.out",
                                clearProps: "transform",
                            }
                        );

                        if (elementsListRef.current?.children.length) {
                            tl.fromTo(
                                Array.from(elementsListRef.current.children),
                                { y: 16, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.7,
                                    stagger: 0.08,
                                    ease: "power3.out",
                                    clearProps: "transform",
                                },
                                "-=0.65"
                            );
                        }

                        if (infoDescRef.current) {
                            tl.fromTo(
                                infoDescRef.current,
                                { y: 18, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.8,
                                    ease: "power3.out",
                                    clearProps: "transform",
                                },
                                "-=0.55"
                            );
                        }

                        if (ctaRef.current) {
                            tl.fromTo(
                                ctaRef.current,
                                { y: 16, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.75,
                                    ease: "power3.out",
                                    clearProps: "transform",
                                },
                                "-=0.55"
                            );
                        }

                        infoTimeline = tl;
                    }
                }
            });

            initSplitText();

            if (tagRef.current) {
                tagTween = gsap.fromTo(
                    tagRef.current,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.9,
                        ease: "power3.out",
                        clearProps: "transform",
                        scrollTrigger: {
                            trigger: tagRef.current,
                            start: "top 88%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            }

            const mm = gsap.matchMedia();

            mm.add("(min-width: 769px)", () => {
                if (infoCardRef.current && imageSectionRef.current) {
                    gsap.fromTo(
                        infoCardRef.current,
                        { y: 24 },
                        {
                            y: -24,
                            ease: "none",
                            scrollTrigger: {
                                trigger: imageSectionRef.current,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: 1,
                            },
                        }
                    );
                }
            });

            ScrollTrigger.sort();
            ScrollTrigger.refresh();

            const handleWindowLoad = () => {
                if (isCancelled) return;
                ScrollTrigger.sort();
                ScrollTrigger.refresh();
            };

            if (typeof window !== "undefined" && document.readyState !== "complete") {
                window.addEventListener("load", handleWindowLoad, { once: true });
            }

            if (typeof document !== "undefined" && document.fonts?.status !== "loaded") {
                void document.fonts.ready.then(() => {
                    if (isCancelled) return;
                    initSplitText();
                    ScrollTrigger.sort();
                    ScrollTrigger.refresh();
                });
            }

            return () => {
                isCancelled = true;
                if (typeof window !== "undefined") {
                    window.removeEventListener("load", handleWindowLoad);
                }
                tagTween?.scrollTrigger?.kill();
                tagTween?.revert();
                cleanupSplitAnimations();
                mm.revert();
            };
        },
        { scope: philoRef, dependencies: [locale], revertOnUpdate: true }
    );

    return (
        <section ref={philoRef} className={styles.philo}>
            <div ref={headerRef} className={styles.upperSection}>
                <span ref={tagRef} className={styles.tag}>
                    {t("tag")}
                </span>
                <h2 ref={titleRef} className={styles.title} key={locale}>
                    <span>{t("title.line1")}</span>
                    <span>{t("title.line2")}</span>
                    <span>{t("title.line3")}</span>
                </h2>
            </div>

            <div ref={imageSectionRef} className={styles.imageSection}>
                <Image
                    src={philoBanner}
                    alt={t("imageAlt")}
                    fill
                    sizes="(max-width: 768px) 220vw, 100vw"
                    quality={95}
                    loading="eager"
                    className={styles.bannerImage}
                />

                <div className={styles.contentOverlay}>
                    <div ref={infoCardRef} className={styles.infoCard}>
                        <h3 ref={infoHeadingRef} className={styles.infoHeading}>
                            {t("infoHeading.line1")}
                            <br />
                            {t("infoHeading.line2")}
                            <br />
                            {t("infoHeading.line3")}
                        </h3>

                        <div ref={elementsListRef} className={styles.elementsList}>
                            {ELEMENT_KEYS.map((key) => (
                                <span key={key}>{t(`elements.${key}`)}</span>
                            ))}
                        </div>

                        <p ref={infoDescRef} className={styles.infoDesc}>
                            {t("infoDesc")}
                        </p>

                        <Link
                            ref={ctaRef}
                            href="/preorder"
                            className={styles.pillButton}
                            data-perspective-trigger
                        >
                            <PerspectiveText label={t("cta")} className={styles.buttonText} />
                            <span className={styles.arrowCircle}>
                                <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M1 7H13M13 7L7.5 1.5M13 7L7.5 12.5"
                                        stroke="#232323"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}