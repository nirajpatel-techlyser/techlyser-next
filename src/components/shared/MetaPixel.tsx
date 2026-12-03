const META_PIXEL_ID = "1950281689465252";

const META_PIXEL_INLINE_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

/**
 * Meta (Facebook) Pixel script — rendered directly inside <head>.
 */
export function MetaPixelScript() {
  return (
    <script
      id="meta-pixel"
      dangerouslySetInnerHTML={{ __html: META_PIXEL_INLINE_SCRIPT }}
    />
  );
}

/**
 * Meta (Facebook) Pixel noscript fallback — rendered at the top of <body>
 * (HTML5 / React 19 forbid <img> inside <head>).
 */
export function MetaPixelNoScript() {
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height={1}
        width={1}
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
}

export default MetaPixelScript;
