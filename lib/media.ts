/**
 * Resolve media URLs to the Cloudflare R2 CDN.
 * - /images/* and /videos/* -> https://cdn.rabta-eg.app/...
 * - /assets/* and non-media URLs stay unchanged (local).
 *
 * Includes legacy-name normalization for old stored CMS data (localStorage)
 * so obsolete aliases resolve to real filenames that exist on R2.
 */
const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "https://cdn.rabta-eg.app").replace(/\/$/, "");

const ABSOLUTE_OR_SPECIAL = /^(?:[a-z]+:|\/\/|#)/i;

// Legacy alias -> real filename (kept only for backward compat with stored data).
const LEGACY_IMAGE_NAMES: Record<string, string> = {
  "/images/Done-172.jpg": "/images/school-community-event.jpg",
  "/images/Done-173.jpg": "/images/student-ice-cream-event.jpg",
  "/images/Done-174.jpg": "/images/middle-school-students-group.jpg",
  "/images/Done-179.jpg": "/images/elementary-student-inflatable-play.jpg",
  "/images/Done-180.jpg": "/images/elementary-student-play-area.jpg",
  "/images/Done-184.jpg": "/images/elementary-student-play-area-2.jpg",
  "/images/Done-185.jpg": "/images/elementary-students-play-area.jpg",
  "/images/Done-188.jpg": "/images/early-years-group-activity.jpg",
  "/images/Done-191.jpg": "/images/elementary-students-event.jpg",
  "/images/Done-192.jpg": "/images/elementary-friends-play-area.jpg",
  "/images/Done-194.jpg": "/images/elementary-friends-event.jpg",
  "/images/Done-195.jpg": "/images/elementary-student-play-area-3.jpg",
  "/images/Done-214.jpg": "/images/students-community-heart-activity.jpg",
  "/images/DSC01093.JPG": "/images/family-sports-bench.jpg",
  "/images/DSC01128.JPG": "/images/elementary-building-blocks.jpg",
  "/images/DSC01142.JPG": "/images/elementary-block-building.jpg",
  "/images/DSC01143.JPG": "/images/elementary-blocks-learning.jpg",
  "/images/DSC01156.JPG": "/images/elementary-ball-pit-play.jpg",
  "/images/DSC01250.JPG": "/images/students-collaborative-learning.jpg",
  "/images/DSC01340.JPG": "/images/student-school-event-green-shirt.jpg",
  "/images/DSC01444.JPG": "/images/student-school-event-smile.jpg",
  "/images/DSC_3968%20copy.jpg": "/images/grade-eight-graduate-male.jpg",
  "/images/DSC_3968 copy.jpg": "/images/grade-eight-graduate-male.jpg",
  "/images/DSC_3975%20copy.jpg": "/images/grade-eight-graduate-female.jpg",
  "/images/DSC_3975 copy.jpg": "/images/grade-eight-graduate-female.jpg",
  "/images/Playful%20Peace%20Signs%20at%20Field%20Day.png": "/images/field-day-student.png",
  "/images/Playful Peace Signs at Field Day.png": "/images/field-day-student.png",
  "/images/Smiling%20girls%20on%20a%20school%20sports%20bench.png": "/images/sports-bench-students.png",
  "/images/Smiling girls on a school sports bench.png": "/images/sports-bench-students.png",
  "/images/dp-programme-logo-en.png": "/images/ib-dp-programme-logo.png",
  "/images/footer-image.jpg": "/images/mhis-campus-exterior.jpg",
  "/images/ib-world-school-logo-2-colour.png": "/images/ib-world-school-logo.png",
  "/images/logo.png": "/images/mhis-logo.png",
  "/images/myp-programme-logo-en.png": "/images/ib-myp-programme-logo.png",
  "/images/photo.png": "/images/students-sports-bench.png",
  "/images/pyp-programme-logo-en.png": "/images/ib-pyp-programme-logo.png",
  "/images/Nextera-logo-light.png": "/images/nextera-logo-light.png",
  "/images/LRS_0510-Edit.jpg": "/images/pyp8-graduate-0510.jpg",
  "/images/LRS_0514-Edit.jpg": "/images/pyp8-graduate-0514.jpg",
  "/images/LRS_0519-Edit.jpg": "/images/pyp8-graduate-0519.jpg",
  "/images/LRS_0540-Edit.jpg": "/images/pyp8-graduate-0540.jpg",
  "/images/LRS_0556-Edit.jpg": "/images/pyp8-graduate-0556.jpg",
  "/images/LRS_0566-Edit%20copy.jpg": "/images/pyp8-graduate-0566-a.jpg",
  "/images/LRS_0566-Edit copy.jpg": "/images/pyp8-graduate-0566-a.jpg",
  "/images/LRS_0566-Edit.jpg": "/images/pyp8-graduate-0566-b.jpg",
  "/images/LRS_0588-Edit%20copy.jpg": "/images/pyp8-graduate-0588.jpg",
  "/images/LRS_0588-Edit copy.jpg": "/images/pyp8-graduate-0588.jpg",
  "/images/LRS_0604-Edit%20copy.jpg": "/images/pyp8-graduate-0604.jpg",
  "/images/LRS_0604-Edit copy.jpg": "/images/pyp8-graduate-0604.jpg",
  "/images/LRS_0619-Edit%20copy.jpg": "/images/pyp8-graduate-0619.jpg",
  "/images/LRS_0619-Edit copy.jpg": "/images/pyp8-graduate-0619.jpg",
  "/images/LRS_0628-Edit%20copy.jpg": "/images/pyp8-graduate-0628.jpg",
  "/images/LRS_0628-Edit copy.jpg": "/images/pyp8-graduate-0628.jpg",
  "/images/LRS_0644-Edit.jpg": "/images/pyp8-graduate-0644.jpg",
  "/images/LRS_0652-Edit.jpg": "/images/pyp8-graduate-0652.jpg",
  "/images/LRS_0671-Edit.jpg": "/images/pyp8-graduate-0671.jpg",
  "/images/LRS_0682-Edit%20copy.jpg": "/images/pyp8-graduate-0682.jpg",
  "/images/LRS_0682-Edit copy.jpg": "/images/pyp8-graduate-0682.jpg",
  "/images/LRS_0700-Edit.jpg": "/images/pyp8-graduate-0700.jpg",
  "/images/LRS_0711-Edit.jpg": "/images/pyp8-graduate-0711.jpg",
  "/images/LRS_0720-Edit.jpg": "/images/pyp8-graduate-0720.jpg",
  "/images/LRS_0736.jpg": "/images/pyp8-graduate-0736.jpg",
  "/images/LRS_0748-Edit%20copy.jpg": "/images/pyp8-graduate-0748.jpg",
  "/images/LRS_0748-Edit copy.jpg": "/images/pyp8-graduate-0748.jpg",
  "/images/LRS_0755-Edit.jpg": "/images/pyp8-graduate-0755.jpg",
  "/images/LRS_0764-Edit.jpg": "/images/pyp8-graduate-0764.jpg",
  "/images/LRS_0772-Edit%20copy.jpg": "/images/pyp8-graduate-0772.jpg",
  "/images/LRS_0772-Edit copy.jpg": "/images/pyp8-graduate-0772.jpg",
  "/images/LRS_0783-Edit.jpg": "/images/pyp8-graduate-0783.jpg",
  "/images/LRS_0792-Edit.jpg": "/images/pyp8-graduate-0792.jpg",
  "/images/LRS_0802-Edit.jpg": "/images/pyp8-graduate-0802.jpg",
  "/images/LRS_0808-Edit.jpg": "/images/pyp8-graduate-0808.jpg",
  "/images/LRS_0822-Edit.jpg": "/images/pyp8-graduate-0822.jpg",
  "/images/LRS_0835-Edit.jpg": "/images/pyp8-graduate-0835.jpg",
  "/images/LRS_0842-Edit.jpg": "/images/pyp8-graduate-0842.jpg",
  "/images/LRS_0851-Edit%20copy.jpg": "/images/pyp8-graduate-0851.jpg",
  "/images/LRS_0851-Edit copy.jpg": "/images/pyp8-graduate-0851.jpg",
  "/images/LRS_0861-Edit%20copy.jpg": "/images/pyp8-graduate-0861.jpg",
  "/images/LRS_0861-Edit copy.jpg": "/images/pyp8-graduate-0861.jpg",
  "/images/LRS_0869-Edit%20copy.jpg": "/images/pyp8-graduate-0869.jpg",
  "/images/LRS_0869-Edit copy.jpg": "/images/pyp8-graduate-0869.jpg",
  "/images/LRS_0876-Edit.jpg": "/images/pyp8-graduate-0876.jpg",
  "/images/LRS_0883-Edit.jpg": "/images/pyp8-graduate-0883.jpg",
  "/images/LRS_0900-Edit.jpg": "/images/pyp8-graduate-0900.jpg",
  "/images/LRS_0910-Edit.jpg": "/images/pyp8-graduate-0910.jpg",
  "/images/LRS_0920-Edit.jpg": "/images/pyp8-graduate-0920.jpg",
  "/images/LRS_0926-Edit%20copy.jpg": "/images/pyp8-graduate-0926.jpg",
  "/images/LRS_0926-Edit copy.jpg": "/images/pyp8-graduate-0926.jpg",
  "/images/LRS_0938-Edit%20copy.jpg": "/images/pyp8-graduate-0938.jpg",
  "/images/LRS_0938-Edit copy.jpg": "/images/pyp8-graduate-0938.jpg",
  "/images/LRS_0957.jpg": "/images/pyp8-graduates-group-0957.jpg",
  "/images/LRS_0986.jpg": "/images/pyp8-graduates-group-0986.jpg",
};

function normalizeLegacyPath(path: string): string {
  return LEGACY_IMAGE_NAMES[path] ?? LEGACY_IMAGE_NAMES[decodeURI(path)] ?? path;
}

export function mediaUrl(src: string): string {
  if (!src) return src;
  if (ABSOLUTE_OR_SPECIAL.test(src) || src.startsWith("data:") || src.startsWith("blob:")) {
    return src;
  }

  const path = normalizeLegacyPath(src.startsWith("/") ? src : `/${src}`);

  if (path.startsWith("/assets/")) {
    return path;
  }

  if (path.startsWith("/images/") || path.startsWith("/videos/")) {
    return `${MEDIA_BASE}${path}`;
  }

  return path;
}
