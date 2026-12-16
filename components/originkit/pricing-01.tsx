"use client";

import "./pricing-01.css";
import { useLayoutEffect, useRef } from "react";
import { BillingCycleControl, useBillingCycle } from "./ui/billing-toggle";

/** Asset root — flat files in package assets/. */
const A = "/originkit/pricing-01";

const PRICE_SUFFIX_EASE = "cubic-bezier(.215,.61,.355,1)";

type PricingPlan = {
  name: string;
  description: string;
  icon: string;
  monthlyPrice: number;
  yearlyPrice: number;
  buttonLabel: string;
  isPopular?: boolean;
  emphasizedFeature?: string;
  features: string[];
};

const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic",
    description: "Perfect for small teams and startups.",
    icon: `${A}/basic.svg`,
    monthlyPrice: 10,
    yearlyPrice: 50,
    buttonLabel: "Get Started",
    features: [
      "Task Management",
      "AI Summary",
      "Progress Tracking",
      "Smart Labels",
    ],
  },
  {
    name: "Pro",
    description: "Ideal for growing teams and projects.",
    icon: `${A}/pro.svg`,
    monthlyPrice: 25,
    yearlyPrice: 75,
    buttonLabel: "Start 7-day free trial",
    isPopular: true,
    emphasizedFeature: "Everything in Basic +",
    features: [
      "Everything in Basic +",
      "Team Collaboration",
      "Bulk Actions",
      "2-way Translation",
      "Advanced Reporting",
      "Customizable Dashboards",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    description: "Built for large organizations needs.",
    icon: `${A}/enterprise.svg`,
    monthlyPrice: 39,
    yearlyPrice: 99,
    buttonLabel: "Start 7-day free trial",
    emphasizedFeature: "Everything in Basic +",
    features: [
      "Everything in Basic +",
      "SAML sso",
      "Dedicated Account Manager",
      "Enterprise Integrations",
      "Data Analytics",
      "Security Enhancements",
      "Custom Workflows",
    ],
  },
];

const BENEFITS = [
  { icon: `${A}/calendar.svg`, label: "Free 7 days trial" },
  { icon: `${A}/card.svg`, label: "No credit card required" },
  { icon: `${A}/database.svg`, label: "Data migration" },
] as const;

const CARD_OUTLINE_SHADOW =
  "shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_2px_-1px_rgba(0,0,0,0.06),0px_2px_4px_0px_rgba(0,0,0,0.04)]";

const CARD_SURFACE_SHADOW = "shadow-xs";

const PriceRow = ({
  monthlyPrice,
  yearlyPrice,
  isYearly,
}: {
  monthlyPrice: number;
  yearlyPrice: number;
  isYearly: boolean;
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const suffixRef = useRef<HTMLSpanElement>(null);
  const previousOffset = useRef<{ x: number; y: number } | null>(null);
  const clearAnimationRef = useRef<(() => void) | null>(null);

  const readOffset = () => {
    const row = rowRef.current;
    const suffix = suffixRef.current;
    if (!row || !suffix) return null;

    const rowRect = row.getBoundingClientRect();
    const suffixRect = suffix.getBoundingClientRect();

    return {
      x: suffixRect.left - rowRect.left,
      y: suffixRect.top - rowRect.top,
    };
  };

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const syncOffset = () => {
      clearAnimationRef.current?.();
      previousOffset.current = readOffset();
    };

    const observer = new ResizeObserver(syncOffset);
    observer.observe(row);
    window.addEventListener("resize", syncOffset);
    syncOffset();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncOffset);
      clearAnimationRef.current?.();
    };
  }, []);

  useLayoutEffect(() => {
    const suffix = suffixRef.current;
    if (!suffix) return;

    const offset = readOffset();
    if (!offset) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const prev = previousOffset.current;

    clearAnimationRef.current?.();

    if (prev !== null && !prefersReducedMotion) {
      const deltaX = prev.x - offset.x;
      const deltaY = prev.y - offset.y;
      // Skip FLIP when the suffix wrapped to a new line — only X shifts on the same row.
      const sameRow = Math.abs(deltaY) < 1;

      if (sameRow && Math.abs(deltaX) > 0.5) {
        suffix.style.willChange = "transform";
        suffix.style.transform = `translateX(${deltaX}px)`;
        suffix.style.transition = "none";
        suffix.getBoundingClientRect();
        suffix.style.transition = `transform 200ms ${PRICE_SUFFIX_EASE}`;
        suffix.style.transform = "translateX(0)";

        const handleEnd = (event: TransitionEvent) => {
          if (event.propertyName !== "transform") return;
          suffix.style.willChange = "auto";
          suffix.style.transition = "";
          suffix.style.transform = "";
          suffix.removeEventListener("transitionend", handleEnd);
          clearAnimationRef.current = null;
        };

        clearAnimationRef.current = () => {
          suffix.removeEventListener("transitionend", handleEnd);
          suffix.style.willChange = "auto";
          suffix.style.transition = "";
          suffix.style.transform = "";
          clearAnimationRef.current = null;
        };

        suffix.addEventListener("transitionend", handleEnd);
      }
    }

    previousOffset.current = offset;
  }, [isYearly]);

  const priceClassName = `col-start-1 row-start-1 font-switzer text-[clamp(30px,9vw,2.625rem)] font-semibold tabular-nums leading-none tracking-[-0.04em] will-change-[opacity] transition-opacity duration-200 ease-[cubic-bezier(.215,.61,.355,1)] motion-reduce:transition-none`;

  return (
    <div
      ref={rowRef}
      className="flex flex-wrap items-end gap-x-2 gap-y-0.5 iphone:flex-nowrap"
    >
      <span
        className="relative inline-grid justify-items-start"
        aria-live="polite"
      >
        <span
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 font-switzer text-[clamp(30px,9vw,2.625rem)] font-semibold tabular-nums leading-none tracking-[-0.04em]"
        >
          ${Math.max(monthlyPrice, yearlyPrice)}
        </span>
        <span
          aria-hidden={isYearly}
          className={`${priceClassName} ${
            isYearly ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          ${monthlyPrice}
        </span>
        <span
          aria-hidden={!isYearly}
          className={`${priceClassName} ${
            isYearly ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          ${yearlyPrice}
        </span>
      </span>
      <span
        ref={suffixRef}
        className="flex items-baseline text-[15px] font-medium leading-normal text-[#4d4d4d] will-change-transform iphone:text-[17px]"
      >
        <span className="whitespace-nowrap">per member /&nbsp;</span>
        <span className="relative inline-grid justify-items-start">
          <span
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 whitespace-nowrap"
          >
            yearly
          </span>
          <span
            aria-hidden={isYearly}
            className={`col-start-1 row-start-1 whitespace-nowrap will-change-[opacity] transition-opacity duration-200 ease-[cubic-bezier(.215,.61,.355,1)] motion-reduce:transition-none ${
              isYearly ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            month
          </span>
          <span
            aria-hidden={!isYearly}
            className={`col-start-1 row-start-1 whitespace-nowrap will-change-[opacity] transition-opacity duration-200 ease-[cubic-bezier(.215,.61,.355,1)] motion-reduce:transition-none ${
              isYearly ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            yearly
          </span>
        </span>
      </span>
    </div>
  );
};

const Pricing01 = () => {
  const { isYearly, toggleBillingCycle } = useBillingCycle();

  return (
    <main className="pricing-01 min-h-screen w-full px-4 py-16 text-[#121212] sm:px-6 sm:py-24">
      <section
        aria-labelledby="pricing-heading"
        className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10"
      >
        <header className="flex max-w-101.25 lg:max-w-205 flex-col items-center gap-4 text-center">
          <span className="rounded-full border border-black/10 bg-white/70 px-3 py-2 text-sm font-medium leading-none text-[#121212]">
            Pricing &amp; Plans
          </span>
          <div className="flex flex-col items-center gap-3.5">
            <h1
              id="pricing-heading"
              className="pricing-heading font-normal leading-[1.1] text-[clamp(46px,5vw,62px)]"
            >
              Affordable Pricing Plans
            </h1>

            <p className="max-w-155 text-[17px] leading-[1.55] tracking-[-0.36px] text-[#121212]/60 sm:text-lg">
              Flexible, transparent pricing to support your team’s productivity
              and growth at every stage.
            </p>
          </div>
        </header>

        <BillingCycleControl
          isYearly={isYearly}
          onChange={toggleBillingCycle}
        />

        <div className="mx-auto flex w-full max-w-4xl desktop-sm:max-w-none flex-col gap-10">
          <div className="flex w-full flex-wrap items-stretch justify-center gap-5">
            {PRICING_PLANS.map((plan) => {
              return (
                <article
                  key={plan.name}
                  className={`flex min-w-0 w-full flex-col rounded-[16px] border border-black/10 bg-white/75 ipad:max-w-[450px] ipad-landscape:max-w-90.5 ${
                    plan.isPopular ? "border-[#292929] bg-white" : ""
                  }`}
                >
                  <div
                    className={`relative z-10 flex flex-col gap-8 bg-transparent p-5 android-sm:gap-9 android-sm:p-6 iphone:gap-10 iphone:p-7.5 ${
                      plan.isPopular
                        ? "-mx-0.5 -mt-0.5 rounded-[20px] rounded-b-[19px] pt-7 android-sm:pt-7.5 iphone:pt-8"
                        : "rounded-[15px]"
                    }`}
                  >
                    <img
                      alt=""
                      aria-hidden="true"
                      src={plan.icon}
                      width={48}
                      height={48}
                      className="size-12"
                    />

                    {plan.isPopular && (
                      <span className="absolute right-2.5 top-2.5 flex items-center justify-center rounded-full bg-[#292929] px-2.5 py-1.5 text-[14px] font-medium leading-normal whitespace-nowrap text-white">
                        Most Popular
                      </span>
                    )}

                    <div className="flex flex-col gap-6 iphone:gap-7.5">
                      <div className="flex flex-col gap-0.5">
                        <h2 className="text-xl font-semibold leading-normal iphone:text-[22px]">
                          {plan.name}
                        </h2>
                        <p className="text-[15px] font-medium leading-normal text-[#4d4d4d] iphone:text-[17px]">
                          {plan.description}
                        </p>
                      </div>

                      <PriceRow
                        monthlyPrice={plan.monthlyPrice}
                        yearlyPrice={plan.yearlyPrice}
                        isYearly={isYearly}
                      />

                      <button
                        type="button"
                        className="flex h-[59px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-black/10 bg-[#292929] px-6 text-[17px] font-semibold leading-none text-white transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
                      >
                        {plan.buttonLabel}
                      </button>
                    </div>
                  </div>

                  <ul className="flex flex-1 flex-col gap-3 rounded-b-[15px] border-t border-black/[0.06] p-5 text-[15px] font-medium leading-normal android-sm:p-6 iphone:p-7.5 iphone:text-[17px]">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <img
                          alt=""
                          aria-hidden="true"
                          src={`${A}/check.svg`}
                          width={14}
                          height={14}
                          className="size-3.5 shrink-0"
                        />
                        <span
                          className={
                            feature === plan.emphasizedFeature
                              ? "font-semibold"
                              : undefined
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="w-full ipad-landscape:px-18.5">
            <div className="mx-auto flex w-full flex-col items-center gap-5 rounded-[16px] border border-black/10 bg-white/75 p-5 ipad:max-w-[450px] ipad-landscape:max-w-none ipad-landscape:flex-row ipad-landscape:items-center ipad-landscape:justify-between ipad-landscape:gap-12.5 ipad-landscape:py-3 ipad-landscape:px-5">
              <p className="text-center text-[16px] font-medium leading-normal text-[#1a1a1a] ipad-landscape:text-left">
                We just launched our startup program -{" "}
                <br className="ipad-landscape:hidden" />
                <span
                  className="font-semibold text-[#121212]"
                >
                  Get 50% off
                </span>
              </p>
              <button
                type="button"
                className="min-h-10 shrink-0 cursor-pointer rounded-full border border-black/10 bg-[#292929] px-4 py-2.5 text-[15px] font-semibold leading-none text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212]"
              >
                Apply Now
              </button>
            </div>
          </div>

          <div className="flex w-full flex-col items-center gap-7.5">
            <ul className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-5 sm:gap-y-3">
              {BENEFITS.map((benefit, index) => (
                <li key={benefit.label} className="flex items-center gap-5">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden size-1 rounded-full bg-[#d3cbc5] sm:block"
                    />
                  )}
                  <span className="flex items-center gap-1.5">
                    <img
                      alt=""
                      aria-hidden="true"
                      src={benefit.icon}
                      width={24}
                      height={24}
                      className="size-6"
                    />
                    <span className="text-[17px] font-medium leading-normal">
                      {benefit.label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Pricing01;