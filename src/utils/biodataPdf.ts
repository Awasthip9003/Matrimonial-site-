import { jsPDF } from 'jspdf';
import {
  COPY,
  formatBirthDate,
  formatBirthTime,
  translateCity,
  translateCommunity,
  translateDiet,
  translateEducation,
  translateMaritalStatus,
  translateOccupation,
  translateReligion,
  translateTongue,
} from '../i18n/translations';
import { Language, Profile } from '../types/matrimony';

const A4_WIDTH_PX = 1240;
const A4_HEIGHT_PX = 1754;

const SANS_FONT =
  '"Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif';
const SERIF_FONT =
  '"Playfair Display", "Noto Sans Devanagari", Georgia, serif';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length >= maxLines) {
          lines[maxLines - 1] = `${lines[maxLines - 1]}…`;
          return lines;
        }
      }
      current = word;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawSectionHeader(
  ctx: CanvasRenderingContext2D,
  title: string,
  x: number,
  y: number,
  width: number
): number {
  ctx.font = `700 20px ${SANS_FONT}`;
  ctx.fillStyle = '#9F1239';
  ctx.fillText(title, x, y);

  const lineY = y + 12;
  ctx.strokeStyle = '#E5DDD0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, lineY);
  ctx.lineTo(x + width, lineY);
  ctx.stroke();

  return lineY + 32;
}

function loadImageElement(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export interface BiodataPdfOptions {
  includeProtectedPhoto?: boolean;
}

export async function downloadProfileBiodataPdf(
  profile: Profile,
  lang: Language,
  options?: BiodataPdfOptions
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback fonts
    }
  }

  const copy = COPY[lang];
  const canvas = document.createElement('canvas');
  canvas.width = A4_WIDTH_PX;
  canvas.height = A4_HEIGHT_PX;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('CANVAS_UNAVAILABLE');
  }

  // Background paper
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);

  // Outer editorial frame
  ctx.strokeStyle = '#9F1239';
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, A4_WIDTH_PX - 64, A4_HEIGHT_PX - 64);

  ctx.strokeStyle = '#D5C7B4';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, A4_WIDTH_PX - 84, A4_HEIGHT_PX - 84);

  // Top Header Band
  ctx.fillStyle = '#9F1239';
  ctx.fillRect(42, 42, A4_WIDTH_PX - 84, 108);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 32px ${SERIF_FONT}`;
  ctx.fillText(`${copy.brand} · ${copy.biodataPdfTitle}`, 76, 106);

  ctx.font = `600 18px ${SANS_FONT}`;
  ctx.fillStyle = '#FFE4E6';
  const badgeRight = profile.verified
    ? `${profile.code} · ${copy.verifiedText}`
    : profile.code;
  const badgeWidth = ctx.measureText(badgeRight).width;
  ctx.fillText(badgeRight, A4_WIDTH_PX - 76 - badgeWidth, 104);

  // Localized strings
  const displayName = lang === 'mr' ? profile.nameMr : profile.name;
  const displayGender = profile.gender === 'bride' ? copy.bride : copy.groom;
  const displayCity = translateCity(profile.city, lang);
  const displayReligion = translateReligion(profile.religion, lang);
  const displayCommunity = translateCommunity(profile.community, lang);
  const displayTongue = translateTongue(profile.motherTongue, lang);
  const displayMarital = translateMaritalStatus(profile.maritalStatus, lang);
  const displayEducationCat = translateEducation(profile.educationCategory, lang);
  const displayOccupationCat = translateOccupation(profile.occupationCategory, lang);
  const displayProfession =
    lang === 'mr' ? profile.professionMr : profile.profession;
  const displayIncome = lang === 'mr' ? profile.incomeLabelMr : profile.incomeLabel;
  const displayDiet = translateDiet(profile.diet, lang);
  const displayBio = lang === 'mr' ? profile.bioMr : profile.bio;
  const displayExpectation =
    lang === 'mr' ? profile.partnerExpectationMr : profile.partnerExpectation;
  const displayFather =
    lang === 'mr' ? profile.fatherOccupationMr : profile.fatherOccupation;
  const displayMother =
    lang === 'mr' ? profile.motherOccupationMr : profile.motherOccupation;
  const displaySiblings = lang === 'mr' ? profile.siblingsMr : profile.siblings;
  const structuredMhPlace = [
    lang === 'mr' ? profile.villageMr ?? profile.village : profile.village,
    lang === 'mr' ? profile.talukaMr ?? profile.taluka : profile.taluka,
    lang === 'mr' ? profile.districtMr ?? profile.district : profile.district,
  ]
    .filter(Boolean)
    .join(', ');
  const displayNative =
    structuredMhPlace || (lang === 'mr' ? profile.nativePlaceMr : profile.nativePlace);
  const displayFamilyType =
    lang === 'mr'
      ? profile.familyType === 'Nuclear'
        ? 'विभक्त कुटुंब'
        : 'एकत्र कुटुंब'
      : profile.familyType;
  const displayRashi =
    lang === 'mr' ? profile.horoscope.rashiMr : profile.horoscope.rashi;
  const displayNakshatra =
    lang === 'mr' ? profile.horoscope.nakshatraMr : profile.horoscope.nakshatra;
  const displayManglik =
    lang === 'mr'
      ? profile.horoscope.manglik === 'No'
        ? 'नाही'
        : profile.horoscope.manglik === 'Anshik'
          ? 'अंशिक'
          : 'आहे'
      : profile.horoscope.manglik;
  const displayHobbies = (
    lang === 'mr' ? profile.hobbiesMr : profile.hobbies
  ).join(', ');
  const displayBirthDate = formatBirthDate(profile.birthDate, profile.age, lang);
  const displayBirthTime = formatBirthTime(profile.birthTime, lang);
  const displayBirthPlace =
    (lang === 'mr'
      ? profile.birthPlaceMr ?? profile.birthPlace
      : profile.birthPlace) ||
    displayNative ||
    displayCity;

  // Portrait Box (Right side of top summary)
  const photoX = 892;
  const photoY = 182;
  const photoW = 272;
  const photoH = 362;

  ctx.save();
  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 12);
  ctx.fillStyle = '#EFE9DF';
  ctx.fill();
  ctx.clip();

  const allowPhoto =
    Boolean(profile.photoUrl) &&
    (!profile.photoProtected || Boolean(options?.includeProtectedPhoto));

  let photoDrawn = false;
  if (allowPhoto && profile.photoUrl) {
    const imgEl = await loadImageElement(profile.photoUrl);
    if (imgEl && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
      const imgAspect = imgEl.naturalWidth / imgEl.naturalHeight;
      const boxAspect = photoW / photoH;
      let sx = 0;
      let sy = 0;
      let sw = imgEl.naturalWidth;
      let sh = imgEl.naturalHeight;

      if (imgAspect > boxAspect) {
        sw = imgEl.naturalHeight * boxAspect;
        sx = (imgEl.naturalWidth - sw) / 2;
      } else {
        sh = imgEl.naturalWidth / boxAspect;
        sy = Math.min((imgEl.naturalHeight - sh) * 0.2, imgEl.naturalHeight - sh);
      }

      ctx.drawImage(imgEl, sx, sy, sw, sh, photoX, photoY, photoW, photoH);
      photoDrawn = true;
    }
  }

  if (!photoDrawn) {
    const initials = profile.name
      .replace(/^Dr\.\s+/i, '')
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    ctx.fillStyle = '#F3EDE3';
    ctx.fillRect(photoX, photoY, photoW, photoH);

    ctx.fillStyle = '#7C2D12';
    ctx.font = `700 54px ${SERIF_FONT}`;
    const iw = ctx.measureText(initials).width;
    ctx.fillText(initials, photoX + (photoW - iw) / 2, photoY + 178);

    ctx.fillStyle = '#7A7168';
    ctx.font = `600 17px ${SANS_FONT}`;
    const label = copy.photoProtectedTitle;
    const lw = ctx.measureText(label).width;
    ctx.fillText(label, photoX + (photoW - lw) / 2, photoY + 224);
  }
  ctx.restore();

  // Photo border
  ctx.strokeStyle = '#DED7CC';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 12);
  ctx.stroke();

  // Left Column Header Summary
  const leftX = 76;
  const leftMaxW = 780;
  let y = 224;

  ctx.fillStyle = '#1E1B18';
  ctx.font = `700 40px ${SERIF_FONT}`;
  const nameLines = wrapTextLines(ctx, displayName, leftMaxW, 2);
  for (const line of nameLines) {
    ctx.fillText(line, leftX, y);
    y += 46;
  }

  ctx.fillStyle = '#9F1239';
  ctx.font = `600 22px ${SANS_FONT}`;
  ctx.fillText(
    `${displayGender} · ${profile.age} ${copy.yearsShort} · ${profile.heightLabel} (${profile.heightCm} cm) · ${displayCity}`,
    leftX,
    y + 2
  );
  y += 38;

  ctx.fillStyle = '#575049';
  ctx.font = `500 19px ${SANS_FONT}`;
  ctx.fillText(
    `${displayReligion} · ${displayTongue} · ${displayCommunity} · ${displayMarital}`,
    leftX,
    y
  );
  y += 28;

  // Quick Career & Education Card on Left
  const boxY = Math.max(y, 344);
  const boxH = Math.max(198, photoY + photoH - boxY);
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, leftX, boxY, leftMaxW, boxH, 12);
  ctx.fill();
  ctx.strokeStyle = '#E7E2DA';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const col1X = leftX + 24;
  const col2X = leftX + 402;
  const innerColW = 350;

  const drawKv = (
    label: string,
    val: string,
    subVal: string,
    kx: number,
    ky: number
  ) => {
    ctx.fillStyle = '#7A7168';
    ctx.font = `600 15px ${SANS_FONT}`;
    ctx.fillText(label, kx, ky);

    ctx.fillStyle = '#1E1B18';
    ctx.font = `700 19px ${SANS_FONT}`;
    const vLines = wrapTextLines(ctx, val, innerColW, 1);
    ctx.fillText(vLines[0] || '', kx, ky + 26);

    if (subVal) {
      ctx.fillStyle = '#575049';
      ctx.font = `400 16px ${SANS_FONT}`;
      const sLines = wrapTextLines(ctx, subVal, innerColW, 1);
      ctx.fillText(sLines[0] || '', kx, ky + 50);
    }
  };

  drawKv(
    copy.educationLabel,
    profile.degree,
    `${displayEducationCat} · ${profile.university}`,
    col1X,
    boxY + 36
  );
  drawKv(
    copy.occupationLabel,
    displayProfession,
    `${profile.company} (${displayOccupationCat})`,
    col2X,
    boxY + 36
  );
  drawKv(copy.annualIncomeLakhLabel, displayIncome, '', col1X, boxY + 128);
  drawKv(copy.dietLabel, displayDiet, '', col2X, boxY + 128);

  // Main Full-Width Biodata Sections
  const contentW = A4_WIDTH_PX - 152;
  y = Math.max(photoY + photoH, boxY + boxH) + 52;

  // 1. About
  y = drawSectionHeader(ctx, copy.aboutSection, leftX, y, contentW);
  ctx.fillStyle = '#3D3731';
  ctx.font = `400 20px ${SANS_FONT}`;
  const bioLines = wrapTextLines(ctx, displayBio, contentW, 4);
  for (const line of bioLines) {
    ctx.fillText(line, leftX, y);
    y += 30;
  }
  y += 28;

  // 2. Family Background
  y = drawSectionHeader(ctx, copy.familySection, leftX, y, contentW);
  const halfW = 520;
  const rightColX = leftX + 560;

  const drawPairRow = (
    l1: string,
    v1: string,
    l2: string,
    v2: string,
    rowY: number
  ): number => {
    ctx.fillStyle = '#7A7168';
    ctx.font = `600 15px ${SANS_FONT}`;
    ctx.fillText(l1, leftX, rowY);
    ctx.fillText(l2, rightColX, rowY);

    ctx.fillStyle = '#1E1B18';
    ctx.font = `500 19px ${SANS_FONT}`;
    const line1 = wrapTextLines(ctx, v1, halfW, 1)[0] || '';
    const line2 = wrapTextLines(ctx, v2, halfW, 1)[0] || '';
    ctx.fillText(line1, leftX, rowY + 26);
    ctx.fillText(line2, rightColX, rowY + 26);
    return rowY + 64;
  };

  y = drawPairRow(copy.fatherLabel, displayFather, copy.motherLabel, displayMother, y);
  y = drawPairRow(
    copy.siblingsLabel,
    displaySiblings,
    `${copy.familyTypeLabel} · ${copy.nativePlaceLabel}`,
    `${displayFamilyType} · ${displayNative}`,
    y
  );
  y += 18;

  // 3. Birth & Horoscope Details
  y = drawSectionHeader(ctx, copy.birthDetailsSection, leftX, y, contentW);
  y = drawPairRow(copy.birthDateLabel, displayBirthDate, copy.birthTimeLabel, displayBirthTime, y);
  y = drawPairRow(copy.birthPlaceLabel, displayBirthPlace, copy.rashiLabel, displayRashi, y);
  y = drawPairRow(
    copy.nakshatraLabel,
    displayNakshatra,
    `${copy.manglikLabel} · ${copy.hobbiesLabel}`,
    `${displayManglik} · ${displayHobbies}`,
    y
  );
  y += 14;

  // 4. Partner Expectations
  y = drawSectionHeader(ctx, copy.partnerExpectationSection, leftX, y, contentW);
  ctx.fillStyle = '#3D3731';
  ctx.font = `400 20px ${SANS_FONT}`;
  const expLines = wrapTextLines(ctx, displayExpectation, contentW, 4);
  for (const line of expLines) {
    if (y > A4_HEIGHT_PX - 135) break;
    ctx.fillText(line, leftX, y);
    y += 30;
  }

  // Footer
  ctx.strokeStyle = '#E5DDD0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftX, A4_HEIGHT_PX - 116);
  ctx.lineTo(A4_WIDTH_PX - 76, A4_HEIGHT_PX - 116);
  ctx.stroke();

  ctx.fillStyle = '#1E1B18';
  ctx.font = `600 17px ${SANS_FONT}`;
  ctx.fillText('Developed by Awasthi Pradeep', leftX, A4_HEIGHT_PX - 82);

  ctx.fillStyle = '#9F1239';
  ctx.font = `500 15px ${SANS_FONT}`;
  ctx.fillText(
    'https://awasthip9003.github.io/Matrimonial-site-/',
    leftX,
    A4_HEIGHT_PX - 56
  );

  const rightLine1 = `${copy.brand} · ${copy.biodataPdfTitle}`;
  ctx.fillStyle = '#575049';
  ctx.font = `600 16px ${SANS_FONT}`;
  const right1W = ctx.measureText(rightLine1).width;
  ctx.fillText(rightLine1, A4_WIDTH_PX - 76 - right1W, A4_HEIGHT_PX - 82);

  const dateText = `${profile.code} · ${new Date().toLocaleDateString(
    lang === 'mr' ? 'mr-IN' : 'en-IN'
  )}`;
  ctx.fillStyle = '#7A7168';
  ctx.font = `500 15px ${SANS_FONT}`;
  const dateW = ctx.measureText(dateText).width;
  ctx.fillText(dateText, A4_WIDTH_PX - 76 - dateW, A4_HEIGHT_PX - 56);

  // Convert A4 canvas into real PDF file
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const jpegData = canvas.toDataURL('image/jpeg', 0.92);
  pdf.addImage(jpegData, 'JPEG', 0, 0, 210, 297);

  const safeSlug =
    profile.name
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'Saptapadi_Profile';
  pdf.save(`${safeSlug}_${profile.code}_Biodata.pdf`);
}
