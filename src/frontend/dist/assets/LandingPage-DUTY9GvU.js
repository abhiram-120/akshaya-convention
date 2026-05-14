import { r as reactExports, j as jsxRuntimeExports } from "./index-CenNDAI1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$o = [
  ["path", { d: "M2 4v16", key: "vw9hq8" }],
  ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10", key: "1dgv2r" }],
  ["path", { d: "M2 17h20", key: "18nfp3" }],
  ["path", { d: "M6 8v9", key: "1yriud" }]
];
const Bed = createLucideIcon("bed", __iconNode$o);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$n = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$n);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$m = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$m);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$l = [
  ["path", { d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8", key: "1w3rig" }],
  ["path", { d: "M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1", key: "n2jgmb" }],
  ["path", { d: "M2 21h20", key: "1nyx9w" }],
  ["path", { d: "M7 8v3", key: "1qtyvj" }],
  ["path", { d: "M12 8v3", key: "hwp4zt" }],
  ["path", { d: "M17 8v3", key: "1i6e5u" }],
  ["path", { d: "M7 4h.01", key: "1bh4kh" }],
  ["path", { d: "M12 4h.01", key: "1ujb9j" }],
  ["path", { d: "M17 4h.01", key: "1upcoc" }]
];
const Cake = createLucideIcon("cake", __iconNode$l);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$k = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$k);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$j = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$j);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$i = [
  [
    "path",
    {
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
];
const Car = createLucideIcon("car", __iconNode$i);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$h = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$h);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$g = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$g);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$f = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$f);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$e = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$e);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$d = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$d);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$c = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$c);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode$b);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$a);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$9);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [
  ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
];
const Music = createLucideIcon("music", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8", key: "n7qcjb" }],
  [
    "path",
    { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7", key: "d0u48b" }
  ],
  ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
  ["path", { d: "m19 5-7 7", key: "194lzd" }]
];
const UtensilsCrossed = createLucideIcon("utensils-crossed", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const PHONE = "+919246651930";
const PHONE2 = "+919494840088";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello! I'd like to enquire about booking a venue at Akshaya Convention Center."
);
function FloatingActions() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed bottom-6 right-4 z-50 flex flex-col gap-3",
      "aria-label": "Quick contact",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `https://wa.me/${PHONE}?text=${WHATSAPP_MSG}`,
            target: "_blank",
            rel: "noopener noreferrer",
            "data-ocid": "whatsapp.button",
            "aria-label": "Chat on WhatsApp",
            className: "flex items-center gap-2 bg-[oklch(0.55_0.18_145)] hover:bg-[oklch(0.48_0.18_145)] text-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Book on WhatsApp" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "WhatsApp" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `tel:${PHONE}`,
            "data-ocid": "call.button",
            "aria-label": "Call us directly",
            className: "flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Call Now" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Call" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `tel:${PHONE2}`,
            "data-ocid": "call2.button",
            "aria-label": "Call second number",
            className: "flex items-center gap-2 bg-card hover:bg-card/80 border border-border/60 text-foreground px-4 py-3 rounded-full shadow-luxury-lg transition-elegant font-body text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "94948 40088" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Alt. Call" })
            ]
          }
        )
      ]
    }
  );
}
const NAV_LINKS = [
  { label: "Venues", href: "#venues" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];
function Header() {
  const [isScrolled, setIsScrolled] = reactExports.useState(false);
  const [isMenuOpen, setIsMenuOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollTo = (href) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    el == null ? void 0 : el.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 left-0 right-0 z-40 transition-elegant ${isScrolled ? "bg-card/95 backdrop-blur-md border-b border-border/40 shadow-luxury-sm" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "nav.logo",
              onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
              className: "flex items-center gap-2.5 group",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center transition-elegant group-hover:bg-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-primary font-bold text-base", children: "A" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-foreground font-semibold text-sm leading-tight", children: "Akshaya" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-primary tracking-wider uppercase", children: "Convention Center" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "hidden md:flex items-center gap-6", children: [
            NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `nav.${link.label.toLowerCase()}_link`,
                onClick: () => scrollTo(link.href),
                className: "font-body text-sm text-muted-foreground hover:text-primary transition-quick",
                children: link.label
              },
              link.href
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "nav.book_button",
                onClick: () => scrollTo("#contact"),
                className: "px-4 py-2 bg-primary text-primary-foreground rounded-full font-body text-sm font-medium hover:bg-primary/90 transition-elegant shadow-luxury-sm",
                children: "Book Now"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "nav.menu_toggle",
              "aria-label": isMenuOpen ? "Close menu" : "Open menu",
              onClick: () => setIsMenuOpen(!isMenuOpen),
              className: "md:hidden text-foreground hover:text-primary transition-quick p-1",
              children: isMenuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-6 h-6" })
            }
          )
        ] }),
        isMenuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden bg-card/98 backdrop-blur-md border-b border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col px-4 py-4 gap-1", children: [
          NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => scrollTo(link.href),
              className: "text-left py-3 px-2 font-body text-base text-muted-foreground hover:text-primary transition-quick border-b border-border/20 last:border-0",
              children: link.label
            },
            link.href
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "nav.mobile_book_button",
              onClick: () => scrollTo("#contact"),
              className: "mt-3 w-full py-3 bg-primary text-primary-foreground rounded-full font-body font-medium text-sm hover:bg-primary/90 transition-elegant",
              children: "Book Now"
            }
          )
        ] }) })
      ]
    }
  );
}
function Footer() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "akshaya-convention"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border/40 py-10 mt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-primary font-bold text-sm", children: "A" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-foreground font-semibold text-sm", children: "Akshaya" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[9px] text-primary tracking-wider uppercase", children: "Convention Center" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Premium event venues crafted for your most cherished celebrations and corporate milestones." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-sm font-semibold text-foreground mb-3", children: "Quick Links" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              const el = document.querySelector(link.href);
              el == null ? void 0 : el.scrollIntoView({ behavior: "smooth" });
            },
            className: "text-xs text-muted-foreground hover:text-primary transition-quick",
            children: link.label
          }
        ) }, link.href)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-sm font-semibold text-foreground mb-3", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "tel:+919246651930",
              className: "hover:text-primary transition-quick",
              children: "+91 92466 51930"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "tel:+919494840088",
              className: "hover:text-primary transition-quick",
              children: "+91 94948 40088"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:events@akshayaconvention.com",
              className: "hover:text-primary transition-quick",
              children: "events@akshayaconvention.com"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "leading-relaxed", children: "NFCL Rd, Krishna Nagar, Ranga Rao Nagar, Vakalapudi, Kakinada — 533003, Andhra Pradesh" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://instagram.com",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Instagram",
              "data-ocid": "footer.instagram_link",
              className: "text-muted-foreground hover:text-primary transition-quick",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  role: "img",
                  "aria-label": "Instagram",
                  className: "w-4 h-4",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" })
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://facebook.com",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Facebook",
              "data-ocid": "footer.facebook_link",
              className: "text-muted-foreground hover:text-primary transition-quick",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  role: "img",
                  "aria-label": "Facebook",
                  className: "w-4 h-4",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" })
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://youtube.com",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "YouTube",
              "data-ocid": "footer.youtube_link",
              className: "text-muted-foreground hover:text-primary transition-quick",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  role: "img",
                  "aria-label": "YouTube",
                  className: "w-4 h-4",
                  fill: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" })
                }
              )
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold opacity-30 mb-6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        year,
        " Akshaya Convention Center. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-primary transition-quick",
            children: "caffeine.ai"
          }
        )
      ] })
    ] })
  ] }) });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingActions, {})
  ] });
}
function AmenityCard({
  icon: Icon2,
  label,
  description
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center p-5 rounded-lg bg-card border border-border/40 hover:border-primary/40 transition-elegant group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-elegant", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "w-5 h-5 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-medium text-foreground", children: label }),
    description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: description })
  ] });
}
function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${centered ? "text-center" : ""} ${className}`, children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs tracking-[0.2em] uppercase text-primary mb-2", children: eyebrow }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-medium text-foreground leading-tight", children: title }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground leading-relaxed max-w-xl", children: subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `mt-4 h-px w-12 bg-primary ${centered ? "mx-auto" : ""}`
      }
    )
  ] });
}
const INITIAL = {
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  venueChoice: "AkshayaConvention",
  message: ""
};
function useEnquiryForm() {
  const [values, setValues] = reactExports.useState(INITIAL);
  const [errors, setErrors] = reactExports.useState({});
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [submitStatus, setSubmitStatus] = reactExports.useState("idle");
  const validate = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = "Name is required";
    if (!values.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[+]?[\d\s-]{8,15}$/.test(values.phone.trim()))
      newErrors.phone = "Enter a valid phone number";
    if (values.email && !/^[^@]+@[^@]+\.[^@]+$/.test(values.email))
      newErrors.email = "Enter a valid email address";
    if (!values.eventDate)
      newErrors.eventDate = "Please select a preferred date";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: void 0 }));
  };
  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSubmitStatus("idle");
  };
  const submit = async (onSubmit) => {
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await onSubmit(values);
      setSubmitStatus("success");
      setValues(INITIAL);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };
  return {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    reset,
    submit
  };
}
function SplashScreen({ onDone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-fade-in",
      onAnimationEnd: () => setTimeout(onDone, 3500),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center shadow-luxury-lg animate-scale-in", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl text-primary font-bold", children: "A" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center animate-slide-up delay-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl text-foreground font-semibold tracking-wide", children: "Akshaya" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs tracking-[0.3em] uppercase text-primary mt-1", children: "Convention Center" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex gap-1 animate-fade-in delay-500", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-2 h-2 rounded-full bg-primary/60",
            style: { animationDelay: `${i * 0.3}s` }
          },
          i
        )) })
      ] })
    }
  );
}
function Hero() {
  const scrollToVenues = () => {
    var _a;
    return (_a = document.getElementById("venues")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    var _a;
    return (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "top",
      className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-background",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-convention.dim_1200x800.jpg",
              alt: "Akshaya Convention Center Grand Ballroom",
              className: "w-full h-full object-cover opacity-25",
              loading: "eager"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/90" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-4 pt-24 pb-16 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs tracking-[0.25em] uppercase text-primary mb-5 animate-fade-in", children: "Welcome to" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl font-semibold text-foreground leading-none mb-4 animate-slide-up delay-100", children: [
            "Akshaya",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient", children: "Convention" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl md:text-2xl text-muted-foreground italic mb-6 animate-slide-up delay-200", children: "Where Every Celebration Becomes a Legacy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-base text-muted-foreground max-w-lg mx-auto mb-10 animate-slide-up delay-300", children: "Two iconic venues — Akshaya Convention & Akshaya Grand — crafted for weddings, engagements, corporate events, and life's grandest moments." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center animate-slide-up delay-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "hero.explore_button",
                onClick: scrollToVenues,
                className: "px-8 py-4 bg-primary text-primary-foreground rounded-full font-body font-medium text-base hover:bg-primary/90 transition-elegant shadow-luxury-md",
                children: "Explore Venues"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "hero.book_button",
                onClick: scrollToContact,
                className: "px-8 py-4 border border-primary/50 text-primary rounded-full font-body font-medium text-base hover:bg-primary/10 transition-elegant",
                children: "Book an Event"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 flex justify-center animate-fade-in delay-500", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: scrollToVenues,
              "aria-label": "Scroll down",
              className: "text-muted-foreground hover:text-primary transition-quick flex flex-col items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] tracking-widest uppercase", children: "Discover" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5 animate-bounce" })
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function VenueSection() {
  const scrollToContact = () => {
    var _a;
    return (_a = document.getElementById("contact")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  const venues = [
    {
      id: "AkshayaConvention",
      name: "Akshaya Convention",
      tagline: "The Grand Ballroom",
      description: "An opulent space for up to 1000 guests. Soaring ceilings, crystal chandeliers, and premium décor for weddings and large celebrations.",
      capacity: "Up to 1,000 guests",
      style: "Banquet, Ceremony & Reception",
      image: "/assets/generated/hero-convention.dim_1200x800.jpg",
      mapsLink: "https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7",
      accentColor: "text-primary",
      features: [
        "Crystal chandeliers",
        "Marble flooring",
        "Bridal suite",
        "5-star catering"
      ]
    },
    {
      id: "AkshayaGrand",
      name: "Akshaya Grand",
      tagline: "The Imperial Hall",
      description: "Refined elegance for 300–500 guests. Perfect for corporate galas, engagements, and intimate luxury events with state-of-the-art AV.",
      capacity: "300–500 guests",
      style: "Conference, Gala & Engagement",
      image: "/assets/generated/venue-corporate.dim_800x600.jpg",
      mapsLink: "https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7",
      accentColor: "text-accent",
      features: [
        "LED stage lighting",
        "AV system",
        "Executive lounge",
        "Gourmet dining"
      ]
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "venues", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Our Venues",
        title: "Two Iconic Spaces",
        subtitle: "Choose the perfect backdrop for your most cherished event.",
        centered: true,
        className: "mb-12"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: venues.map((venue, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `venue.card.${idx + 1}`,
        className: "group rounded-2xl bg-card border border-border/40 overflow-hidden hover:border-primary/40 transition-elegant shadow-luxury-sm hover:shadow-luxury-md",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-64 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: venue.image,
                alt: venue.name,
                className: "w-full h-full object-cover transition-elegant duration-700 group-hover:scale-105",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] tracking-widest uppercase text-primary bg-card/80 px-3 py-1 rounded-full", children: venue.style }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-1", children: venue.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold text-foreground mb-3", children: venue.tagline }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed mb-4", children: venue.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: venue.capacity })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-2 gap-1.5 mb-6", children: venue.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-center gap-1.5 text-xs text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-1 rounded-full bg-primary" }),
                  f
                ]
              },
              f
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `venue.book_button.${idx + 1}`,
                  onClick: scrollToContact,
                  className: "flex-1 py-3 bg-primary text-primary-foreground rounded-full font-body text-sm font-medium hover:bg-primary/90 transition-elegant text-center",
                  children: "Book Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: venue.mapsLink,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "data-ocid": `venue.maps_link.${idx + 1}`,
                  className: "flex items-center gap-1.5 px-4 py-3 border border-border/60 rounded-full font-body text-xs text-muted-foreground hover:border-primary/50 hover:text-primary transition-elegant",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "360° View" })
                  ]
                }
              )
            ] })
          ] })
        ]
      },
      venue.id
    )) })
  ] }) });
}
const EVENT_TABS = [
  { id: "wedding", label: "Weddings", icon: Heart },
  { id: "engagement", label: "Engagements", icon: Music },
  { id: "birthday", label: "Birthdays", icon: Cake },
  { id: "corporate", label: "Corporate", icon: Briefcase }
];
const GALLERY_ITEMS = [
  {
    id: "g1",
    src: "/assets/generated/hero-convention.dim_1200x800.jpg",
    alt: "Wedding ceremony in the Grand Ballroom",
    eventType: "wedding",
    venue: "AkshayaConvention"
  },
  {
    id: "g2",
    src: "/assets/generated/venue-wedding.dim_800x600.jpg",
    alt: "Garden wedding reception",
    eventType: "wedding",
    venue: "AkshayaConvention"
  },
  {
    id: "g3",
    src: "/assets/generated/venue-corporate.dim_800x600.jpg",
    alt: "Corporate gala at Akshaya Grand",
    eventType: "corporate",
    venue: "AkshayaGrand"
  },
  {
    id: "g4",
    src: "/assets/generated/building-exterior.dim_1200x700.jpg",
    alt: "Akshaya Convention exterior",
    eventType: "engagement",
    venue: "AkshayaConvention"
  },
  {
    id: "g5",
    src: "/assets/generated/venue-wedding.dim_800x600.jpg",
    alt: "Floral engagement setup",
    eventType: "engagement",
    venue: "AkshayaGrand"
  },
  {
    id: "g6",
    src: "/assets/generated/hero-convention.dim_1200x800.jpg",
    alt: "Birthday celebration hall",
    eventType: "birthday",
    venue: "AkshayaConvention"
  },
  {
    id: "g7",
    src: "/assets/generated/venue-corporate.dim_800x600.jpg",
    alt: "Corporate seminar setup",
    eventType: "corporate",
    venue: "AkshayaGrand"
  },
  {
    id: "g8",
    src: "/assets/generated/building-exterior.dim_1200x700.jpg",
    alt: "Grand entrance decorated for a birthday",
    eventType: "birthday",
    venue: "AkshayaGrand"
  }
];
function GallerySection() {
  const [activeTab, setActiveTab] = reactExports.useState("wedding");
  const filtered = GALLERY_ITEMS.filter((g) => g.eventType === activeTab);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "gallery", className: "py-20 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Gallery",
        title: "Events That Inspire",
        subtitle: "A glimpse of the memories crafted within our walls.",
        centered: true,
        className: "mb-10"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto gap-2 pb-2 mb-8 scrollbar-none", children: EVENT_TABS.map(({ id, label, icon: Icon2 }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `gallery.${id}_tab`,
        onClick: () => setActiveTab(id),
        className: `flex items-center gap-1.5 px-5 py-2.5 rounded-full font-body text-sm whitespace-nowrap transition-elegant flex-shrink-0 ${activeTab === id ? "bg-primary text-primary-foreground shadow-luxury-sm" : "border border-border/40 text-muted-foreground hover:border-primary/40 hover:text-primary"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: "w-3.5 h-3.5" }),
          label
        ]
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: [
      filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `gallery.item.${i + 1}`,
          className: "relative rounded-xl overflow-hidden aspect-square group cursor-pointer",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.src,
                alt: item.alt,
                className: "w-full h-full object-cover transition-elegant duration-700 group-hover:scale-110",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-elegant flex items-end p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground font-body truncate", children: item.alt }) })
          ]
        },
        item.id
      )),
      filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "col-span-full text-center py-12 text-muted-foreground font-body text-sm",
          "data-ocid": "gallery.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-10 h-10 mx-auto mb-3 opacity-40" }),
            "More photos coming soon."
          ]
        }
      )
    ] })
  ] }) });
}
const AMENITIES = [
  {
    icon: Car,
    label: "Ample Parking",
    description: "Dedicated parking for 200+ vehicles"
  },
  {
    icon: Wind,
    label: "Air Conditioning",
    description: "Full climate control throughout"
  },
  {
    icon: UtensilsCrossed,
    label: "Dining Hall",
    description: "In-house catering & multi-cuisine"
  },
  {
    icon: Zap,
    label: "Generator Backup",
    description: "24/7 power backup guaranteed"
  },
  {
    icon: Bed,
    label: "Guest Rooms",
    description: "On-site accommodation available"
  },
  {
    icon: Camera,
    label: "Photo Support",
    description: "In-house photography coordination"
  },
  {
    icon: Music,
    label: "Decoration",
    description: "Full décor & floral arrangements"
  },
  {
    icon: Building2,
    label: "AV Systems",
    description: "State-of-the-art sound & lighting"
  }
];
function AmenitiesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "amenities", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Facilities",
        title: "All You Need, Under One Roof",
        subtitle: "We handle every detail so you can focus on celebrating.",
        className: "mb-12"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4", children: AMENITIES.map(({ icon, label, description }, _i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AmenityCard,
      {
        icon,
        label,
        description
      },
      label
    )) })
  ] }) });
}
const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Bride",
    venue: "Akshaya Convention",
    rating: 5,
    text: "Absolutely magical! Every detail was perfect. Our wedding looked like a fairy tale, and the staff went above and beyond. Highly recommend!"
  },
  {
    name: "Rajesh Gupta",
    role: "Corporate Event Manager",
    venue: "Akshaya Grand",
    rating: 5,
    text: "We hosted our annual gala here and it exceeded all expectations. Professional setup, excellent AV, and the catering was outstanding."
  },
  {
    name: "Ananya Reddy",
    role: "Mother of the Bride",
    venue: "Akshaya Convention",
    rating: 5,
    text: "From décor to food to parking, everything was seamless. The team is so cooperative and made our daughter's wedding day unforgettable."
  },
  {
    name: "Mohammed Ali",
    role: "Birthday Host",
    venue: "Akshaya Grand",
    rating: 5,
    text: "Celebrated my 50th birthday here. The venue was stunning, the food was delicious, and the decoration team was creative and prompt."
  }
];
function ReviewsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "reviews", className: "py-20 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Testimonials",
        title: "Words from Our Guests",
        centered: true,
        className: "mb-12"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: REVIEWS.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `review.item.${i + 1}`,
        className: "bg-card border border-border/40 rounded-2xl p-6 hover:border-primary/30 transition-elegant",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-4", children: Array.from({ length: review.rating }, (_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: "w-3.5 h-3.5 fill-primary text-primary"
            },
            `${review.name}-star-${j + 1}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-foreground leading-relaxed mb-4 italic", children: [
            "“",
            review.text,
            "”"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-primary text-xs font-bold", children: review.name[0] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs font-medium text-foreground", children: review.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-muted-foreground", children: [
                review.role,
                " · ",
                review.venue
              ] })
            ] })
          ] })
        ]
      },
      review.name
    )) })
  ] }) });
}
function AboutSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "About Us",
          title: "A Legacy of Grand Celebrations",
          className: "mb-6"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed mb-4", children: `Akshaya Convention Center has been Kakinada's most trusted destination for grand events for over a decade. Our name — derived from the Sanskrit word for "indestructible" — reflects our commitment to creating everlasting memories.` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed mb-4", children: "With two distinct venues, Akshaya Convention and Akshaya Grand, we cater to events of every scale — from intimate engagements to large weddings with a thousand guests. Our in-house team manages décor, catering, AV, and every last detail." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-8 mt-8", children: [
        { value: "10+", label: "Years of Excellence" },
        { value: "5000+", label: "Events Hosted" },
        { value: "50000+", label: "Happy Guests" }
      ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-semibold text-primary", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider mt-1", children: s.label })
      ] }, s.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden aspect-video", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: "/assets/generated/building-exterior.dim_1200x700.jpg",
          alt: "Akshaya Convention Center exterior",
          className: "w-full h-full object-cover",
          loading: "lazy"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" })
    ] })
  ] }) });
}
const LANDMARKS = [
  { name: "RTA Office", distance: "~100 m", time: "1 min" },
  { name: "Atmiya Hospital", distance: "~300 m", time: "2 min" },
  { name: "JNTU Kakinada", distance: "~1 km", time: "5 min" },
  { name: "82° East SRMT Mall & INOX", distance: "~2 km", time: "8 min" },
  { name: "APSRTC Bus Stand", distance: "~2 km", time: "8 min" },
  {
    name: "Kakinada Town Railway Station",
    distance: "~2.5 km",
    time: "10 min"
  },
  { name: "Kakinada Beach & NTR Beach", distance: "~5.5 km", time: "15 min" },
  { name: "Rajahmundry Airport (RJA)", distance: "~48 km", time: "~1 hr" }
];
const FAQS = [
  {
    question: "What is the capacity of Akshaya Convention?",
    answer: "Akshaya Convention can accommodate up to 1,000 guests in banquet-style seating, or up to 1,200 in theatre-style arrangement."
  },
  {
    question: "Do you provide in-house catering?",
    answer: "Yes, we offer comprehensive in-house catering with multi-cuisine menus. We can also accommodate external caterers with prior approval."
  },
  {
    question: "Is parking available?",
    answer: "Yes, we have dedicated parking for over 200 vehicles with valet service available on request."
  },
  {
    question: "Are rooms available for out-of-town guests?",
    answer: "Yes, we have on-site rooms available and can also arrange accommodation at partner hotels nearby."
  },
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking at least 3–6 months in advance for large events like weddings. However, we also accommodate last-minute bookings based on availability."
  },
  {
    question: "Do you support decoration and floral arrangements?",
    answer: "Absolutely. Our in-house decoration team handles everything from floral arrangements to themed décor, stage setup, and lighting."
  }
];
function FAQSection() {
  const [openIdx, setOpenIdx] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "faq", className: "py-20 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "FAQ",
        title: "Frequently Asked Questions",
        centered: true,
        className: "mb-10"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `faq.item.${i + 1}`,
        className: "bg-card border border-border/40 rounded-xl overflow-hidden transition-elegant hover:border-primary/30",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `faq.toggle.${i + 1}`,
              onClick: () => setOpenIdx(openIdx === i ? null : i),
              className: "w-full flex items-center justify-between px-5 py-4 text-left",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm font-medium text-foreground pr-4", children: faq.question }),
                openIdx === i ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-primary flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" })
              ]
            }
          ),
          openIdx === i && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4 border-t border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed pt-3", children: faq.answer }) })
        ]
      },
      faq.question
    )) })
  ] }) });
}
function MapSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "map", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Location",
        title: "Find Us",
        subtitle: "Conveniently located at NFCL Rd, Vakalapudi, Kakinada.",
        className: "mb-10"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "md:col-span-2 rounded-2xl overflow-hidden border border-border/40 shadow-luxury-md",
          style: { height: 320 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              title: "Akshaya Convention Center Location",
              src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.0!2d82.2500!3d16.9816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3827b3c73f5b23%3A0xa0bef3c9b3b8c5b8!2sAkshaya%20Function%20Hall!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
              width: "100%",
              height: "100%",
              style: {
                border: 0,
                filter: "invert(90%) hue-rotate(180deg) brightness(0.85)"
              },
              allowFullScreen: true,
              loading: "lazy",
              referrerPolicy: "no-referrer-when-downgrade"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mb-4", children: "Nearby Landmarks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: LANDMARKS.map((lm) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-foreground", children: lm.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] text-muted-foreground", children: [
              lm.distance,
              " · ~",
              lm.time
            ] })
          ] })
        ] }, lm.name)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "https://maps.app.goo.gl/x5fG4yUQRa5AZ5GM7",
            target: "_blank",
            rel: "noopener noreferrer",
            "data-ocid": "map.360_view_link",
            className: "mt-6 flex items-center gap-2 text-primary font-body text-sm hover:underline",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4" }),
              "View 360° on Google Maps",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function ContactSection() {
  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    reset,
    submit
  } = useEnquiryForm();
  const handleSubmit = async (e) => {
    e.preventDefault();
    await submit(async (input) => {
      await new Promise((res) => setTimeout(res, 1200));
      console.log("Enquiry submitted:", input);
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "py-20 bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Contact",
        title: "Plan Your Event",
        subtitle: "Fill in your details and our team will get back to you within 24 hours.",
        centered: true,
        className: "mb-10"
      }
    ),
    submitStatus === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "contact.success_state",
        className: "bg-card border border-primary/30 rounded-2xl p-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "Enquiry Received!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-6", children: "Thank you for reaching out. Our team will contact you within 24 hours to discuss your event requirements." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "contact.submit_another_button",
              onClick: reset,
              className: "px-6 py-3 border border-primary/40 text-primary rounded-full font-body text-sm hover:bg-primary/10 transition-elegant",
              children: "Submit Another Enquiry"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "bg-card border border-border/40 rounded-2xl p-6 md:p-8 space-y-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "contact-venue",
                className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                children: "Select Venue"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: ["AkshayaConvention", "AkshayaGrand"].map(
              (v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `contact.venue_${v.toLowerCase()}_button`,
                  onClick: () => handleChange("venueChoice", v),
                  className: `py-3 rounded-xl border font-body text-sm transition-elegant ${values.venueChoice === v ? "border-primary bg-primary/10 text-primary" : "border-border/40 text-muted-foreground hover:border-primary/30"}`,
                  children: v === "AkshayaConvention" ? "Akshaya Convention" : "Akshaya Grand"
                },
                v
              )
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "contact-name",
                  className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                  children: "Full Name *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-name",
                    "data-ocid": "contact.name_input",
                    type: "text",
                    value: values.name,
                    onChange: (e) => handleChange("name", e.target.value),
                    placeholder: "Ravi Kumar",
                    className: `w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${errors.name ? "border-destructive" : "border-border/40 focus:border-primary"}`
                  }
                )
              ] }),
              errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "contact.name.field_error",
                  className: "text-destructive text-xs mt-1",
                  children: errors.name
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "contact-phone",
                  className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                  children: "Phone Number *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-phone",
                    "data-ocid": "contact.phone_input",
                    type: "tel",
                    value: values.phone,
                    onChange: (e) => handleChange("phone", e.target.value),
                    placeholder: "+91 98765 43210",
                    className: `w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${errors.phone ? "border-destructive" : "border-border/40 focus:border-primary"}`
                  }
                )
              ] }),
              errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "contact.phone.field_error",
                  className: "text-destructive text-xs mt-1",
                  children: errors.phone
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "contact-email",
                  className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                  children: "Email (optional)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-email",
                    "data-ocid": "contact.email_input",
                    type: "email",
                    value: values.email,
                    onChange: (e) => handleChange("email", e.target.value),
                    placeholder: "ravi@example.com",
                    className: `w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${errors.email ? "border-destructive" : "border-border/40 focus:border-primary"}`
                  }
                )
              ] }),
              errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "contact.email.field_error",
                  className: "text-destructive text-xs mt-1",
                  children: errors.email
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "contact-date",
                  className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                  children: "Event Date *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-date",
                    "data-ocid": "contact.date_input",
                    type: "date",
                    value: values.eventDate,
                    onChange: (e) => handleChange("eventDate", e.target.value),
                    min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                    className: `w-full pl-10 pr-4 py-3 bg-background border rounded-xl font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-quick ${errors.eventDate ? "border-destructive" : "border-border/40 focus:border-primary"}`
                  }
                )
              ] }),
              errors.eventDate && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "contact.date.field_error",
                  className: "text-destructive text-xs mt-1",
                  children: errors.eventDate
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "contact-message",
                className: "font-mono text-[10px] tracking-widest uppercase text-muted-foreground block mb-2",
                children: "Message (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "contact-message",
                  "data-ocid": "contact.message_textarea",
                  value: values.message,
                  onChange: (e) => handleChange("message", e.target.value),
                  placeholder: "Tell us about your event — expected guests, preferences, or any questions...",
                  rows: 4,
                  className: "w-full pl-10 pr-4 py-3 bg-background border border-border/40 rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-quick resize-none"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              "data-ocid": "contact.submit_button",
              disabled: isSubmitting,
              className: "w-full py-4 bg-primary text-primary-foreground rounded-full font-body font-medium text-base hover:bg-primary/90 transition-elegant shadow-luxury-sm disabled:opacity-60 disabled:cursor-not-allowed",
              children: isSubmitting ? "Sending Enquiry..." : "Send Enquiry"
            }
          ),
          submitStatus === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "contact.error_state",
              className: "text-destructive text-sm text-center",
              children: "Something went wrong. Please try again or call us directly."
            }
          )
        ]
      }
    )
  ] }) });
}
function CateringSection() {
  const items = [
    {
      title: "Multi-Cuisine Buffet",
      desc: "South Indian, North Indian, Chinese, Continental spreads tailored to your theme."
    },
    {
      title: "Live Counters",
      desc: "Dosa, pasta, chaat, dessert stations — engage your guests with live cooking."
    },
    {
      title: "Custom Menus",
      desc: "Bespoke menus designed around dietary preferences, regional cuisines, and seasonal ingredients."
    },
    {
      title: "Dessert & Beverages",
      desc: "Signature dessert tables, mocktail bars, and traditional sweet platters."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "catering", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionTitle,
      {
        eyebrow: "Food & Catering",
        title: "A Feast to Remember",
        subtitle: "Our expert culinary team crafts every menu with care and creativity.",
        className: "mb-12"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `catering.item.${i + 1}`,
        className: "p-6 bg-card border border-border/40 rounded-2xl hover:border-primary/30 transition-elegant",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mb-2", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: item.desc })
        ]
      },
      item.title
    )) })
  ] }) });
}
function LandingPage() {
  const [splashDone, setSplashDone] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    !splashDone && /* @__PURE__ */ jsxRuntimeExports.jsx(SplashScreen, { onDone: () => setSplashDone(true) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: splashDone ? "animate-fade-in" : "opacity-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(VenueSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GallerySection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AmenitiesSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CateringSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewsSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AboutSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MapSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FAQSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ContactSection, {})
    ] }) })
  ] });
}
export {
  LandingPage as default
};
