"use client";

import { useEffect } from "react";
import Script from "next/script";

/*
 * 구글 애널리틱스 4 (ukvisa.kr 방문 분석)
 * - 페이지 조회는 GA4가 자동 기록하고, 전화·카카오톡·상담 버튼 클릭과 신청서 제출 완료만 이름표를 붙여 추가로 보낸다.
 * - 신청서에 입력한 이름·연락처 같은 내용은 절대 보내지 않는다.
 * - ukvisa.kr 실제 주소에서만 동작한다 (로컬 미리보기·테스트 주소 제외).
 */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-T47D756K8M";

const HOSTS = ["ukvisa.kr", "www.ukvisa.kr"];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function isLiveHost() {
  return typeof window !== "undefined" && HOSTS.includes(window.location.hostname);
}

/** GA 이벤트 전송 — 실패해도 화면 동작에는 영향 없음 */
export function sendGaEvent(name: string, params: Record<string, string> = {}) {
  try {
    if (!isLiveHost() || !window.gtag) return;
    window.gtag("event", name, params);
  } catch {
    /* 무시 */
  }
}

/** 신청서 제출 완료 — 폼 제출 성공 시 호출 */
export function sendGaLead(formName: string) {
  sendGaEvent("generate_lead", { form_name: formName });
}

const clean = (v: string | null | undefined) =>
  String(v || "").replace(/\s+/g, " ").trim().slice(0, 80);

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!isLiveHost()) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = a.closest("header, nav")
        ? "menu"
        : a.closest("footer")
          ? "footer"
          : "content";
      let name = "";
      if (href.startsWith("tel:")) name = "phone_click";
      else if (href.includes("pf.kakao.com")) name = "kakao_click";
      else if (href.includes("#contact") || href.includes("#free")) name = "consult_click";
      else if (href.startsWith("/visa")) name = "visa_click";
      else if (where !== "content") name = "menu_click";
      if (!name) return;
      sendGaEvent(name, {
        link_location: where,
        link_text: clean(a.textContent),
        link_url: clean(href),
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_MEASUREMENT_ID) return null;
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          (function () {
            var hosts = ${JSON.stringify(HOSTS)};
            if (hosts.indexOf(location.hostname) < 0) return;
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer.push(arguments); };
            window.gtag('js', new Date());
            window.gtag('config', '${GA_MEASUREMENT_ID}');
            var s = document.createElement('script');
            s.async = true;
            s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
            document.head.appendChild(s);
          })();
        `}
      </Script>
    </>
  );
}
