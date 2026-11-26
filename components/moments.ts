// Student event & play photographs used across the site.
// See PHOTO_PERMISSION.md — keep this list in sync with the consent record.

export type Moment = {
  src: string;
  width: number;
  height: number;
  title: string;
  tag: string;
  alt: string;
};

const dir = '/images/moments/';

export const moments = {
  mythologyStage: {
    src: dir + 'annual-day-mythology-stage.webp', width: 1600, height: 1066,
    title: 'Mythology comes alive', tag: 'Annual Day',
    alt: 'Students in traditional costumes and crowns perform a mythological drama on the annual day stage',
  },
  umbrellaDance: {
    src: dir + 'umbrella-dance.webp', width: 1600, height: 1066,
    title: 'Rainbow umbrella dance', tag: 'Little performers',
    alt: 'Young girls in red and yellow outfits dance with colourful umbrellas on stage',
  },
  patrioticDance: {
    src: dir + 'patriotic-dance.webp', width: 1600, height: 1066,
    title: 'A salute to our soldiers', tag: 'Patriotic tribute',
    alt: 'Young boys in camouflage shirts dance in front of a large Indian flag backdrop',
  },
  groupDance: {
    src: dir + 'group-dance-performance.webp', width: 1600, height: 1066,
    title: 'In step, together', tag: 'Group dance',
    alt: 'Girls in black T-shirts and jeans perform a synchronised group dance on stage',
  },
  playArea: {
    src: dir + 'play-area-ride-ons.webp', width: 846, height: 634,
    title: 'Play-time favourites', tag: 'Play & discovery',
    alt: 'Three preschool children ride colourful ride-on toys beside a ball pool in the play area',
  },
  mythologyCloseup: {
    src: dir + 'annual-day-mythology-closeup.webp', width: 846, height: 564,
    title: 'Costumes, crowns and confidence', tag: 'Annual Day',
    alt: 'Close view of students in elaborate mythological costumes performing on stage',
  },
  patrioticScene: {
    src: dir + 'patriotic-tribute-scene.webp', width: 1600, height: 1066,
    title: 'Stories of courage', tag: 'Patriotic tribute',
    alt: 'Boys in camouflage outfits act out a soldiers scene with toy props before a flag backdrop',
  },
  littleStars: {
    src: dir + 'little-stars-dance.webp', width: 1600, height: 1067,
    title: 'Little stars, big moves', tag: 'Tiny tots dance',
    alt: 'Six preschool boys in matching black T-shirts dance on stage in front of a bright light display',
  },
  villageDrama: {
    src: dir + 'village-life-drama.webp', width: 1600, height: 1067,
    title: 'A day in the village', tag: 'Rural life drama',
    alt: 'Boys in white dhotis and orange shawls act out village farm life on a stage set with thatched huts',
  },
} satisfies Record<string, Moment>;

export const momentList: Moment[] = Object.values(moments);
