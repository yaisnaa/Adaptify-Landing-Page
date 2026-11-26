// Adaptify Tailwind v3 preset. Generated from the app theme on 2026-11-26.
// Use: module.exports = { presets: [require('./adaptify-design-system/tailwind/tailwind.preset.js')], content: [...] }
// Colours replace Tailwind's palette (bg-grape-600, text-ink-900, border-ink-200, ...). Spacing keys follow the app (p-4 = 16px).
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    "colors": {
      "ink": {
        "0": "#FFFFFF",
        "50": "#F5F4FD",
        "100": "#ECEAF8",
        "200": "#DCD8F0",
        "300": "#C3BDE2",
        "500": "#7B7599",
        "600": "#5B5579",
        "700": "#3D3760",
        "900": "#1D1842"
      },
      "grape": {
        "50": "#F1EDFF",
        "100": "#E2DAFF",
        "300": "#A895FB",
        "500": "#7255F2",
        "600": "#5536DB",
        "700": "#4126B5",
        "800": "#2D1A88"
      },
      "mango": {
        "50": "#FFF7DC",
        "100": "#FFECA8",
        "300": "#FFD95C",
        "500": "#FFC21F",
        "600": "#E89C00",
        "700": "#955C00"
      },
      "ocean": {
        "50": "#E8F4FF",
        "100": "#CFE8FF",
        "300": "#72C2FF",
        "500": "#1F9BF0",
        "600": "#0A73C2",
        "700": "#085A99"
      },
      "tomato": {
        "100": "#FFE2DC",
        "400": "#FF7A63",
        "600": "#D23A25"
      },
      "mint": {
        "50": "#E4F8EE",
        "200": "#A9E7C8",
        "600": "#137F4B",
        "800": "#0B5532"
      },
      "berry": {
        "50": "#FFEEF0",
        "200": "#FFC3C9",
        "600": "#C62839",
        "800": "#83131F"
      },
      "honey": {
        "50": "#FFF3DD",
        "200": "#FFD88A",
        "700": "#8A4E00",
        "900": "#5A3200"
      },
      "indigo": {
        "50": "#ECF0FF",
        "200": "#C8D2FF",
        "600": "#3B4FC4",
        "800": "#25327F"
      },
      "night": {
        "100": "#D6CCFF",
        "700": "#3A22A0",
        "900": "#22136B",
        "950": "#170C4F"
      },
      "white": "#FFFFFF",
      "transparent": "transparent",
      "current": "currentColor"
    },
    "fontFamily": {
      "display": [
        "Baloo 2",
        "ui-rounded",
        "system-ui",
        "sans-serif"
      ],
      "body": [
        "Nunito",
        "ui-rounded",
        "system-ui",
        "sans-serif"
      ]
    },
    "spacing": {
      "0": "0px",
      "1": "4px",
      "2": "8px",
      "3": "12px",
      "4": "16px",
      "5": "20px",
      "6": "24px",
      "7": "28px",
      "8": "32px",
      "9": "36px",
      "10": "40px",
      "12": "48px",
      "14": "56px",
      "16": "64px",
      "18": "72px",
      "20": "80px"
    },
    "borderRadius": {
      "sm": "6px",
      "md": "8px",
      "lg": "12px",
      "xl": "16px",
      "2xl": "20px",
      "3xl": "26px",
      "4xl": "34px",
      "5xl": "40px",
      "button": "16px",
      "field": "16px",
      "badge": "24px",
      "pill": "999px",
      "control": "16px",
      "card": "20px",
      "none": "0px"
    },
    "boxShadow": {
      "none": "none",
      "soft": "0 4px 0 rgba(29,24,66,0.09)",
      "lift": "0 7px 2px rgba(29,24,66,0.14)",
      "ledge-grape": "0 4px 0 #2D1A88",
      "ledge-mango": "0 4px 0 #E89C00",
      "ledge-ink": "0 4px 0 #DCD8F0"
    },
    "transitionDuration": {
      "instant": "0ms",
      "micro": "80ms",
      "fast": "120ms",
      "base": "180ms",
      "screen": "220ms",
      "slow": "240ms"
    },
    "transitionTimingFunction": {
      "standard": "cubic-bezier(0.2, 0, 0, 1)",
      "decelerate": "cubic-bezier(0, 0, 0.2, 1)",
      "accelerate": "cubic-bezier(0.4, 0, 1, 1)",
      "tactilePress": "cubic-bezier(0.4, 0, 0.2, 1)",
      "tactileRelease": "cubic-bezier(0, 0, 0.2, 1)",
      "fluid": "cubic-bezier(0.16, 1, 0.3, 1)"
    },
    "fontSize": {
      "screen-title": [
        "28px",
        {
          "lineHeight": "34px",
          "fontWeight": "700"
        }
      ],
      "section-title": [
        "20px",
        {
          "lineHeight": "26px",
          "fontWeight": "700"
        }
      ],
      "item-title": [
        "18px",
        {
          "lineHeight": "24px",
          "fontWeight": "700"
        }
      ],
      "body": [
        "16px",
        {
          "lineHeight": "24px",
          "fontWeight": "500"
        }
      ],
      "body-small": [
        "14px",
        {
          "lineHeight": "20px",
          "fontWeight": "500"
        }
      ],
      "label": [
        "14px",
        {
          "lineHeight": "20px",
          "fontWeight": "800",
          "letterSpacing": "0.4px"
        }
      ],
      "child-title": [
        "32px",
        {
          "lineHeight": "38px",
          "fontWeight": "800"
        }
      ],
      "child-question": [
        "24px",
        {
          "lineHeight": "30px",
          "fontWeight": "800"
        }
      ],
      "child-item-title": [
        "20px",
        {
          "lineHeight": "26px",
          "fontWeight": "800"
        }
      ],
      "child-body": [
        "18px",
        {
          "lineHeight": "26px",
          "fontWeight": "600"
        }
      ],
      "child-small": [
        "16px",
        {
          "lineHeight": "22px",
          "fontWeight": "600"
        }
      ]
    }
  },
};
