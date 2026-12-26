import panelXImage from "../assets/images/Panelx-mockup.PNG";
import quotation from "../assets/images/Quotation.png";
import flatforge from "../assets/images/flatforge-mockup.png"

export const glanceModalContent = {
  badge: "CONX ORBIT",
  body: "Intelligent systems for façade and construction teams.",
  solutionsLabel: "FEATURED SOLUTIONS",
  solutions: [
    {
   
      title: "PanelX",
      body: "A façade panel management system that connects panel data, production, and project tracking in one workflow.",
      href: "/solutions/panel-x",
      demoHref: "/solutions/panel-x#demo",
      image: panelXImage,
    },
    {
     
      title: "Flatforge",
      body: "Transforms DWG/DXF panel drawings into flat patterns and 3D cassette models for production. ",
      href: "/solutions/flatforge-ai",
      demoHref: "/solutions/flatforge-ai#demo",
      image: flatforge,
    },
    {
      title: "Quotation Automation",
      body: "Turns incoming enquiries into structured, ready-to-review quotation drafts.",
      href: "/solutions/quote-automation",
      demoHref: "/solutions/quote-automation#demo",
      image: quotation,
    },
  ],
  footerPrompt: "See what we're building.",
  primaryCta: { label: "Explore Solutions", href: "/solutions" },
  secondaryCta: { label: "Book a Discovery Call", href: "/book-discovery" },
  actions: {
    viewDemo: "View Demo",
    learnMore: "Learn More",
  },
};
