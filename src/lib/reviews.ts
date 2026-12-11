export type StayProperty = "Amaltas Villa" | "Destinn Dhela";

export type Review = {
  quote: string;
  name: string;
  property: StayProperty;
  source: string;
  /** Who travelled, e.g. "Couple" or "Verified Guest". */
  party: string;
  /** Where the guest travelled from (optional for Google reviews). */
  from?: string;
};

// Guest reviews as published on amaltasvilla.com ("Stories From The Stay").
export const AMALTAS_REVIEWS: Review[] = [
  {
    quote: "Small, quiet, and looked after. The staff arranged our safari and the bonfire evening was the highlight of the trip.",
    name: "Priyanka & Arjun",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Couple",
    from: "Delhi",
  },
  {
    quote: "An unforgettable forest getaway! The rooms frame the jungle beautifully, and the food feels like home.",
    name: "Rohan & Family",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Family",
    from: "Chandigarh",
  },
  {
    quote: "Peaceful atmosphere, warm hospitality, and perfect location near Dhela gate. Highly recommended!",
    name: "Vikram & Friends",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Group",
    from: "Gurugram",
  },
  {
    quote: "The attention to detail, tranquil surroundings, and personalized hospitality made our holiday truly special.",
    name: "Ananya & Kabir",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Couple",
    from: "Noida",
  },
  {
    quote: "Delicious authentic Kumaoni meals and peaceful morning walks in nature right by our villa. A hidden gem!",
    name: "Meera & Rajesh",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Family",
    from: "Jaipur",
  },
  {
    quote: "Exceptional service, immaculate rooms, and great proximity to Jim Corbett safari zones. We will definitely return.",
    name: "Siddharth & Friends",
    property: "Amaltas Villa",
    source: "MakeMyTrip",
    party: "Group",
    from: "Mumbai",
  },
];

// Guest reviews as published on destindhellaretreat.com ("Stories From The Stay").
export const DESTINN_REVIEWS: Review[] = [
  {
    quote: "Had a wonderful stay at this beautiful new family-friendly resort in Jim Corbett! The location is peaceful...",
    name: "Gaurav Kumar",
    property: "Destinn Dhela",
    source: "Google",
    party: "Verified Guest",
  },
  {
    quote: "Had A wonderful stay at Destin Dhela Retreat I stay with my office team took a 7 room nice property newly open...",
    name: "Jcrgmassociation",
    property: "Destinn Dhela",
    source: "Google",
    party: "Verified Guest",
  },
  {
    quote: "New property, New Rooms. Best part is Food, We enjoy a lot specially at roof top with INFINITY POOL, Dhiraj ji...",
    name: "Khaas Travel",
    property: "Destinn Dhela",
    source: "Google",
    party: "Verified Guest",
  },
  {
    quote: "Destin Dhela Retreat is new property one of the best property I have ever seen neat & Clean mouthwatering food...",
    name: "Kiran Sagar",
    property: "Destinn Dhela",
    source: "Google",
    party: "Verified Guest",
  },
];

// Strictly alternate Amaltas Villa (MakeMyTrip) and Destinn Dhela (Google) 1:1
// so adjacent cards and loop wrap-around never repeat the same stay or source.
export const ALL_REVIEWS: Review[] = Array.from(
  { length: Math.min(AMALTAS_REVIEWS.length, DESTINN_REVIEWS.length) },
  (_, i) => [AMALTAS_REVIEWS[i], DESTINN_REVIEWS[i]],
).flat();

export const AMALTAS_RATING = { score: "5.0", source: "MakeMyTrip", label: "Amaltas Villa" } as const;
export const DESTINN_RATING = { score: "4.8", source: "Google", label: "Destinn Dhela" } as const;
