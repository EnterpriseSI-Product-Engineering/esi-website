import Script from "next/script";
import { GTM_ID } from "@/lib/site";

// Server component. Consent Mode: everything starts denied (or the visitor's
// saved "granted") BEFORE the container loads. Production builds only, so
// local development never reaches the live container.
export default function GoogleTagManager() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    // App Router root layout is the documented place; this rule targets pages/.
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script id="gtm" strategy="beforeInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c='denied';try{if(localStorage.getItem('analytics-consent')==='granted')c='granted'}catch(e){}
gtag('consent','default',{analytics_storage:c,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
