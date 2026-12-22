/* Free Unsplash photos (Unsplash License), loaded straight from images.unsplash.com.
   Doctor photos are stock placeholders — replace with each doctor's own headshot. */
export const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  heroDoctor: "1663755489920-5e09f66d011a",
  smile: "1677026010083-78ec7f1b84ed",
  clinic: "1629909613654-28e377c37b09",
  consult: "1777331903190-341a3dd0441b",
  waiting: "1762625570087-6d98fca29531",
  procedure: "1588776814546-daab30f310ce",
  exam: "1606811971618-4486d14f3f99",
  chair: "1598256989800-fe5f95da9787",
  implant: "1771442873035-474765b40ac6",
  skin: "1785861084191-3600dfc2a6d6",
  team: "1685022036574-12bffde5e2b7",
  model: "1593022356769-11f762e25ed9",
  xray: "1588776814546-1ffcf47267a5",
};

/* One preview photo per speciality, in the same order as the list */
export const specialityPhotos = [
  photos.exam,
  photos.model,
  photos.smile,
  photos.implant,
  photos.skin,
  photos.consult,
  "1622253692010-333f2da6031d",
  "1659353888906-adb3e0041693",
];

/* One photo per city row in Branches */
export const cityPhotos = [photos.clinic, photos.waiting, photos.chair];

export const doctorPhotos = [
  "1758691463582-11aea602cd4a",
  "1622253692010-333f2da6031d",
  "1637059824899-a441006a6875",
  "1712215544003-af10130f8eb3",
  "1659353888906-adb3e0041693",
  "1741868159744-159b83484687",
  "1700041785712-649e859d9909",
];
