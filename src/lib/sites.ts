import type { StaticImageData } from "next/image";
import createInMe from "../../public/work/createinmekingdom.jpg";
import greenHappens from "../../public/work/greenhappens.jpg";
import nlMen from "../../public/work/nlmen.jpg";
import para from "../../public/work/para-field-booking.jpg";

export interface Site {
  name: string;
  url: string;
  domain: string;
  /** How long it took, in the fewest words. */
  pace: string;
  paceLabel: string;
  description: string;
  image: StaticImageData;
  alt: string;
  /** The site's own color. */
  color: string;
}

/** Sites I designed and built through Sprintt. All live. */
export const sites: Site[] = [
  {
    name: "Green Happens Landscaping",
    url: "https://greenhappenslandscaping.com",
    domain: "greenhappenslandscaping.com",
    pace: "Next day",
    paceLabel: "from first designs to live",
    description:
      "A landscaper who works alone needed to be found in seven areas for seven kinds of job. His line, “Levitate your landscape”, became the opening.",
    image: greenHappens,
    alt: "Green Happens homepage, with a live oak on a floating piece of lawn",
    color: "bg-[#10291d]",
  },
  {
    name: "PARA Field Rental",
    url: "https://parafields.com",
    domain: "parafields.com",
    pace: "2 weeks",
    paceLabel: "or less, scoped, built and launched",
    description:
      "Coaches used to book 18 sports fields by phone. Now they pick a field, pay by card and get a confirmation, and two teams can never hold the same slot.",
    image: para,
    alt: "PARA booking site, with a baseball diamond that tracks each step",
    color: "bg-[#113a2b]",
  },
  {
    name: "NL Men",
    url: "https://nlmen.com",
    domain: "nlmen.com",
    pace: "Same day",
    paceLabel: "from first line to first version",
    description:
      "An invite-only app for a men's group: events, weekly pairings and prayer requests. No app store, and no password to remember.",
    image: nlMen,
    alt: "NL Men app on two phones, shown with sample members",
    color: "bg-[#1f3f52]",
  },
  {
    name: "Create In Me Kingdom Adventures",
    url: "https://www.createinmekingdom.com",
    domain: "createinmekingdom.com",
    pace: "18 days",
    paceLabel: "from kickoff to their own domain",
    description:
      "A homeschool program had a draft that was never published. Now it has a site in its own words and photos, and parents can enroll from a phone.",
    image: createInMe,
    alt: "Create In Me homepage, in plum, gold and teal",
    color: "bg-[#33204f]",
  },
];
