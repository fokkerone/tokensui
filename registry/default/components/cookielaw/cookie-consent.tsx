"use client";

import { useEffect, useState } from "react";
import { Button } from "@/registry/default/ui/button/base";
import { CookieIcon } from "lucide-react";
import { useLocalStorage } from "usehooks-ts";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export function CookieConsent({
  variant = "default",
  mode = false,
  onAcceptCallback = () => {},
  onDeclineCallback = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [value, setValue, removeValue] = useLocalStorage("cookie_consent", "");

  const accept = () => {
    setIsOpen(false);
    const choice = "granted";

    document.cookie = `cookie_consent=${encodeURIComponent(
      JSON.stringify({
        essential: true,
        analytics: choice === "granted",
      }),
    )}; path=/; max-age=${60 * 60 * 24 * 365}`;

    //document.cookie = `cookie_banner=true; path=/; max-age=${60 * 60 * 24 * 365}`;
    setValue("granted");
    window?.gtag?.("consent", "update", {
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
      analytics_storage: choice,
    });

    setTimeout(() => {
      setHide(true);
    }, 700);
    onAcceptCallback();
  };

  const decline = () => {
    setIsOpen(false);
    setTimeout(() => {
      setHide(true);
    }, 700);

    setValue("denied");

    onDeclineCallback();
  };

  useEffect(() => {
    try {
      setMounted(true);
      if ((value === "granted" || value === "denied") && !mode) {
        setHide(true);
        return;
      }
      setTimeout(() => setIsOpen(true), 50);
    } catch (error) {
      console.error("Error checking cookie consent:", error);
    }
  }, []);

  // Client-only: keeps the banner out of the server HTML, so every page's
  // indexed content is its own. data-nosnippet keeps it out of search snippets.
  if (!mounted || hide) return null;

  const rootProps = {
    role: "dialog",
    "aria-labelledby": "cookie-consent-title",
    "data-nosnippet": "",
  } as const;

  return variant === "default" ? (
    <div
      {...rootProps}
      className={cn(
        "fixed z-200 bottom-0 left-0 right-0 p-4 sm:p-0 sm:left-4 sm:bottom-4 w-full sm:max-w-md duration-700",
        !isOpen
          ? "transition-[opacity,transform] translate-y-8 opacity-0"
          : "transition-[opacity,transform] translate-y-0 opacity-100",
        hide && "hidden",
      )}
    >
      <div className="dark:bg-card bg-neutral-100 min-w-64 md:min-w-95 rounded-xl sm:rounded-[1rem] border border-border shadow-lg">
        <div className="grid gap-2">
          <div className="border-b border-border h-12 sm:h-14 flex items-center justify-between p-3 sm:p-4">
            <p id="cookie-consent-title" className="text-base sm:text-lg font-medium">We use cookies</p>
            <CookieIcon className="h-4 w-4 sm:h-[1.2rem] sm:w-[1.2rem]" />
          </div>
          <div className="p-3 sm:p-4">
            <p className="text-xs sm:text-sm font-normal text-start text-muted-foreground">
              We use cookies to ensure you get the best experience on our
              website. For more information on how we use cookies, please see
              our cookie policy.
              <br />
              <br />
              <span className="text-xs">
                By clicking{" "}
                <span className="font-medium text-black dark:text-white">
                  Accept
                </span>
                , you agree to our use of cookies.
              </span>
              <br />
              <a href="#" className="text-xs underline">
                Learn more.
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 items-center gap-2 p-3 sm:p-4 sm:py-5">
            <Button
              onClick={accept}
              variant="default"
              className="w-full"
              
            >
              Accept
            </Button>
            <Button
              onClick={decline}
              variant="outline"
              className="w-full"
              
            >
              Decline
            </Button>
          </div>
        </div>
      </div>
    </div>
  ) : variant === "small" ? (
    <div
      {...rootProps}
      className={cn(
        "fixed z-200 bottom-0 left-0 right-0 p-4   sm:p-0 sm:left-4 sm:bottom-4 w-full sm:max-w-md duration-700",
        !isOpen
          ? "transition-[opacity,transform] translate-y-8 opacity-0"
          : "transition-[opacity,transform] translate-y-0 opacity-100",
        hide && "hidden",
      )}
    >
      <div className="m-0 sm:m-3 dark:bg-card bg-background border border-border rounded-lg shadow-lg">
        <div className="flex items-center justify-between p-3">
          <p id="cookie-consent-title" className="text-base sm:text-lg font-medium">We use cookies</p>
          <CookieIcon className="h-4 w-4 sm:h-[1.2rem] sm:w-[1.2rem]" />
        </div>
        <div className="p-3 -mt-2">
          <p className="text-xs sm:text-sm text-left text-muted-foreground">
            We use cookies to ensure you get the best experience on our website.
            For more information on how we use cookies, please see our cookie
            policy.
          </p>
        </div>
        <div className="grid grid-cols-2 items-center gap-2 p-3 mt-2 border-t">
          <Button onClick={accept} className="w-full">
            Accept
          </Button>
          <Button onClick={decline} className="w-full" variant="outline">
            Decline
          </Button>
        </div>
      </div>
    </div>
  ) : (
    variant === "minimal" && (
      <div
        {...rootProps}
        className={cn(
          "fixed z-200 bottom-0 left-0 right-0 p-4 sm:p-0 sm:left-4 sm:bottom-4 w-full sm:max-w-[300px] duration-700",
          !isOpen
            ? "transition-[opacity,transform] translate-y-8 opacity-0"
            : "transition-[opacity,transform] translate-y-0 opacity-100",
          hide && "hidden",
        )}
      >
        <div className="m-0 sm:m-3 dark:bg-card bg-background border border-border rounded-lg shadow-lg">
          <div className="p-3 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-2">
              <CookieIcon className="h-3 w-3 sm:h-4 sm:w-4" />
              <span id="cookie-consent-title" className="text-xs sm:text-sm font-medium">
                Cookie Notice
              </span>
            </div>
          </div>
          <div className="p-3">
            <p className="text-[11px] sm:text-xs text-muted-foreground">
              We use cookies to enhance your browsing experience.
            </p>
            <div className="grid grid-cols-2 items-center gap-2 mt-3">
              <Button onClick={accept} variant="default" className="w-full">
                Acceptsdsd
              </Button>
              <Button onClick={decline} variant="ghost" className="w-full">
                Decline
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  );
}
