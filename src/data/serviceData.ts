import Bathroom from "../assets/toilet.png";
import Kitchen from "../assets/kitchen.png";
import AllRooms from "../assets/house.png";
import Bedrooms from "../assets/bedroom.png";

interface ServiceData {
  id: number;
  title: string;
  image: string;
  alt: string;
  services: string[];
}

export const serviceData: ServiceData[] = [
  {
    id: 1,
    title: "Bathroom Cleaning",
    image: Bathroom,
    alt: "Bathroom cleaning service",
    services: [
      "Clean & sanitize sink, counters, toilet, tub/shower",
      "Polish mirrors & fixtures",
      "Empty trash",
      "Scrub tiles and grout",
      "Replace toilet paper and towels",
    ],
  },
  {
    id: 2,
    title: "Kitchen Cleaning",
    image: Kitchen,
    alt: "Kitchen cleaning service",
    services: [
      "Clean & sanitize countertops",
      "Wipe down appliances (inside & out)",
      "Clean sink and faucet",
      "Sweep and mop floors",
      "Empty trash and recycling",
      "Clean stovetop and backsplash",
    ],
  },
  {
    id: 3,
    title: "All Rooms Cleaning",
    image: AllRooms,
    alt: "All rooms cleaning service",
    services: [
      "Dust all surfaces and furniture",
      "Vacuum carpets and rugs",
      "Sweep and mop hard floors",
      "Empty wastebaskets",
      "Wipe down light switches and door handles",
      "Straighten and organize",
    ],
  },
  {
    id: 4,
    title: "Bedroom Cleaning",
    image: Bedrooms,
    alt: "Bedroom cleaning service",
    services: [
      "Make beds with fresh linens",
      "Dust nightstands and dressers",
      "Vacuum floors and under beds",
      "Empty trash",
      "Organize closets (if requested)",
      "Clean mirrors and windows",
    ],
  },
];
