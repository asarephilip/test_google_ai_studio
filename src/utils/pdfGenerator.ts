import { jsPDF } from 'jspdf';
import {
  COCOA_SCENES,
  COCOA_VOCABULARY,
  COVER_IMAGE_PATH,
  SERIES_GRAMMAR_RULE,
  type StoryScene,
  type VocabItem,
} from '../data/booklets';

// A4 portrait at 150 DPI
const PAGE_W = 1240;
const PAGE_H = 1754;
const MARGIN = 86;
const CONTENT_W = PAGE_W - MARGIN * 2;

const COLORS = {
  paper: '#FAF7F2',
  linen: '#F2ECE1',
  parchment: '#D9CFC0',
  ink: '#1C1917',
  muted: '#57534E',
  subtle: '#78716C',
  cacao: '#78350F',
  cacaoSoft: '#EDE2D3',
  grove: '#2F4F3E',
  groveSoft: '#E5ECE7',
};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverFitImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  ctx.fillStyle = COLORS.linen;
  ctx.fillRect(x, y, w, h);

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (imgRatio > boxRatio) {
      sw = img.naturalHeight * boxRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / boxRatio;
      sy = (img.naturalHeight - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawStyledSentence(
  ctx: CanvasRenderingContext2D,
  segments: StoryScene['sentences'][number]['segments'],
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  type StyledWord = {
    text: string;
    kind: 'plain' | 'connector' | 'verb-end' | 'comma';
  };

  // Flatten segments into token runs preserving inline grammar styling
  const tokens: StyledWord[] = [];
  for (const seg of segments) {
    if (!seg.text) continue;
    const parts = seg.text.split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      tokens.push({ text: part, kind: seg.kind });
    }
  }

  let cursorX = x;
  let cursorY = startY;

  for (const token of tokens) {
    const isSpace = /^\s+$/.test(token.text);
    const isBold = token.kind === 'connector' || token.kind === 'verb-end' || token.kind === 'comma';
    ctx.font = `${isBold ? '600 ' : '400 '}28px Lora, Georgia, serif`;
    const width = ctx.measureText(token.text).width;

    if (!isSpace && cursorX > x && cursorX + width > x + maxWidth) {
      cursorX = x;
      cursorY += lineHeight;
    }
    if (isSpace && cursorX === x) {
      continue;
    }

    if (token.kind === 'connector') {
      ctx.fillStyle = COLORS.cacaoSoft;
      ctx.fillRect(cursorX - 3, cursorY - 26, width + 6, 34);
      ctx.fillStyle = COLORS.cacao;
      ctx.fillText(token.text, cursorX, cursorY);
      ctx.strokeStyle = COLORS.cacao;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cursorX, cursorY + 6);
      ctx.lineTo(cursorX + width, cursorY + 6);
      ctx.stroke();
    } else if (token.kind === 'verb-end') {
      ctx.fillStyle = COLORS.groveSoft;
      ctx.fillRect(cursorX - 2, cursorY - 26, width + 4, 34);
      ctx.fillStyle = COLORS.grove;
      ctx.fillText(token.text, cursorX, cursorY);
      ctx.strokeStyle = COLORS.grove;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cursorX, cursorY + 6);
      ctx.lineTo(cursorX + width, cursorY + 6);
      ctx.stroke();
    } else if (token.kind === 'comma') {
      ctx.fillStyle = COLORS.cacao;
      ctx.fillText(token.text, cursorX, cursorY);
    } else {
      ctx.fillStyle = COLORS.ink;
      ctx.fillText(token.text, cursorX, cursorY);
    }

    cursorX += width;
  }

  return cursorY + lineHeight;
}

function createPageCanvas(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');

  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Subtle archival outer frame
  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, PAGE_W - 72, PAGE_H - 72);
  return [canvas, ctx];
}

function renderCoverPage(coverImg: HTMLImageElement | null): HTMLCanvasElement {
  const [canvas, ctx] = createPageCanvas();

  // Top metadata line
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 20px "IBM Plex Mono", monospace';
  ctx.fillText('KLANGBUCH · BOOKLET 01 · CULTURE SERIES', PAGE_W / 2, 118);

  // Title
  ctx.fillStyle = COLORS.ink;
  ctx.font = '600 68px Fraunces, Georgia, serif';
  ctx.fillText('Die Reise der', PAGE_W / 2, 206);
  ctx.fillText('Kakaobohne', PAGE_W / 2, 282);

  // English subtitle
  ctx.fillStyle = COLORS.muted;
  ctx.font = 'italic 400 28px Lora, Georgia, serif';
  ctx.fillText('The Journey of the Cocoa Bean', PAGE_W / 2, 336);

  // Framed portrait illustration
  const imgW = 735;
  const imgH = 980;
  const imgX = (PAGE_W - imgW) / 2;
  const imgY = 384;
  drawCoverFitImage(ctx, coverImg, imgX, imgY, imgW, imgH);

  // Grammar anchor box
  const boxY = 1412;
  const boxH = 196;
  ctx.fillStyle = COLORS.linen;
  ctx.fillRect(MARGIN, boxY, CONTENT_W, boxH);
  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(MARGIN, boxY, CONTENT_W, boxH);

  ctx.fillStyle = COLORS.cacao;
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText('FOCUS RULE · DAMIT · NEBENSATZ VERB-LETZT', PAGE_W / 2, boxY + 46);

  ctx.fillStyle = COLORS.ink;
  ctx.font = '500 30px Fraunces, Georgia, serif';
  ctx.fillText(
    'Die Kakaobohnen werden getrocknet, damit sie ihr Aroma behalten.',
    PAGE_W / 2,
    boxY + 106
  );

  ctx.fillStyle = COLORS.muted;
  ctx.font = 'italic 400 23px Lora, Georgia, serif';
  ctx.fillText(
    'The cocoa beans are dried so that they keep their aroma.',
    PAGE_W / 2,
    boxY + 154
  );

  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 18px Lora, Georgia, serif';
  ctx.fillText('Illustrated German Reading Booklet · Page 1', PAGE_W / 2, PAGE_H - 64);

  return canvas;
}

function renderStoryPage(
  scene: StoryScene,
  sceneImg: HTMLImageElement | null,
  vocabMap: Map<string, VocabItem>
): HTMLCanvasElement {
  const [canvas, ctx] = createPageCanvas();

  // Running header
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 18px "IBM Plex Mono", monospace';
  ctx.fillText(`KLANGBUCH · KAKAOANBAU`, MARGIN, 96);

  ctx.textAlign = 'right';
  ctx.fillText(`SCENE 0${scene.sceneNumber} / 0${COCOA_SCENES.length}`, PAGE_W - MARGIN, 96);

  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN, 118);
  ctx.lineTo(PAGE_W - MARGIN, 118);
  ctx.stroke();

  // Scene illustration (4:3) centered with generous margins for story prose
  const imgW = 900;
  const imgH = 675;
  const imgX = (PAGE_W - imgW) / 2;
  const imgY = 146;
  drawCoverFitImage(ctx, sceneImg, imgX, imgY, imgW, imgH);

  // Caption
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = 'italic 400 18px Lora, Georgia, serif';
  ctx.fillText(scene.caption, imgX, imgY + imgH + 30);

  // Scene titles
  let cursorY = imgY + imgH + 86;
  ctx.fillStyle = COLORS.cacao;
  ctx.font = '400 17px "IBM Plex Mono", monospace';
  ctx.fillText(scene.timeOfDay.toUpperCase(), MARGIN, cursorY - 30);

  ctx.fillStyle = COLORS.ink;
  ctx.font = '600 40px Fraunces, Georgia, serif';
  ctx.fillText(scene.germanTitle, MARGIN, cursorY + 12);

  ctx.fillStyle = COLORS.muted;
  ctx.font = 'italic 400 21px Lora, Georgia, serif';
  ctx.fillText(scene.englishTitle, MARGIN, cursorY + 46);

  cursorY += 96;

  // Sentences
  for (const sentence of scene.sentences) {
    cursorY = drawStyledSentence(ctx, sentence.segments, MARGIN, cursorY, CONTENT_W, 38);
    ctx.fillStyle = COLORS.muted;
    ctx.font = 'italic 400 19px Lora, Georgia, serif';
    const engLines = wrapLines(ctx, sentence.english, CONTENT_W);
    for (const line of engLines) {
      ctx.fillText(line, MARGIN, cursorY - 6);
      cursorY += 26;
    }
    cursorY += 16;
  }

  // Bottom vocabulary bar
  const vocabY = 1486;
  ctx.fillStyle = COLORS.linen;
  ctx.fillRect(MARGIN, vocabY, CONTENT_W, 174);
  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(MARGIN, vocabY, CONTENT_W, 174);

  ctx.fillStyle = COLORS.subtle;
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillText('KEY WORDS IN THIS SCENE', MARGIN + 26, vocabY + 38);

  const words = scene.focusVocabIds
    .map((id) => vocabMap.get(id))
    .filter((w): w is VocabItem => Boolean(w));

  const cols = 2;
  const colW = (CONTENT_W - 52) / cols;
  words.slice(0, 6).forEach((word, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const wx = MARGIN + 26 + col * colW;
    const wy = vocabY + 78 + row * 38;
    ctx.fillStyle = COLORS.ink;
    ctx.font = '600 21px Lora, Georgia, serif';
    ctx.fillText(word.displayWord, wx, wy);
    const labelW = ctx.measureText(word.displayWord).width;
    ctx.fillStyle = COLORS.muted;
    ctx.font = '400 20px Lora, Georgia, serif';
    ctx.fillText(` — ${word.english}`, wx + labelW, wy);
  });

  // Page footer
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 18px Lora, Georgia, serif';
  ctx.fillText(`Page ${scene.sceneNumber + 1}`, PAGE_W / 2, PAGE_H - 60);

  return canvas;
}

function renderReferencePage(): HTMLCanvasElement {
  const [canvas, ctx] = createPageCanvas();

  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 18px "IBM Plex Mono", monospace';
  ctx.fillText('KLANGBUCH · KAKAOANBAU', MARGIN, 96);
  ctx.textAlign = 'right';
  ctx.fillText('GRAMMAR & GLOSSARY', PAGE_W - MARGIN, 96);

  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN, 118);
  ctx.lineTo(PAGE_W - MARGIN, 118);
  ctx.stroke();

  // Grammar section heading
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.ink;
  ctx.font = '600 44px Fraunces, Georgia, serif';
  ctx.fillText('Grammar Note: damit', MARGIN, 194);

  ctx.fillStyle = COLORS.muted;
  ctx.font = '400 23px Lora, Georgia, serif';
  ctx.fillText(SERIES_GRAMMAR_RULE, MARGIN, 236);

  // 4-slot clause diagram
  const boxY = 278;
  const boxH = 148;
  const gap = 14;
  const widths = [390, 150, 290, 196];
  const labels = ['1. MAIN CLAUSE', '2. CONNECTOR', '3. MIDDLE FIELD', '4. VERB AT END'];
  const values = [
    'Die Kakaobohnen werden getrocknet,',
    'damit',
    'sie ihr Aroma',
    'behalten.',
  ];
  const fills = [COLORS.paper, COLORS.cacaoSoft, COLORS.linen, COLORS.groveSoft];
  const labelColors = [COLORS.subtle, COLORS.cacao, COLORS.subtle, COLORS.grove];
  const valueColors = [COLORS.ink, COLORS.cacao, COLORS.ink, COLORS.grove];

  let bx = MARGIN;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = fills[i];
    ctx.fillRect(bx, boxY, widths[i], boxH);
    ctx.strokeStyle = COLORS.parchment;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, boxY, widths[i], boxH);

    ctx.fillStyle = labelColors[i];
    ctx.font = '500 15px "IBM Plex Mono", monospace';
    ctx.fillText(labels[i], bx + 18, boxY + 34);

    ctx.fillStyle = valueColors[i];
    ctx.font = '600 24px Fraunces, Georgia, serif';
    const valLines = wrapLines(ctx, values[i], widths[i] - 34);
    valLines.forEach((line, li) => {
      ctx.fillText(line, bx + 18, boxY + 78 + li * 30);
    });
    bx += widths[i] + gap;
  }

  ctx.fillStyle = COLORS.ink;
  ctx.font = '400 21px Lora, Georgia, serif';
  ctx.fillText(
    'Rule: Place a comma before damit, then move the conjugated verb to the very end of the clause.',
    MARGIN,
    boxY + boxH + 46
  );

  // Glossary heading
  let gy = 548;
  ctx.fillStyle = COLORS.ink;
  ctx.font = '600 38px Fraunces, Georgia, serif';
  ctx.fillText('Complete Story Vocabulary', MARGIN, gy);

  ctx.strokeStyle = COLORS.parchment;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN, gy + 22);
  ctx.lineTo(PAGE_W - MARGIN, gy + 22);
  ctx.stroke();

  gy += 68;
  const colW = (CONTENT_W - 48) / 2;
  const rowH = 92;

  COCOA_VOCABULARY.forEach((word, index) => {
    const col = index < 10 ? 0 : 1;
    const row = index < 10 ? index : index - 10;
    const wx = MARGIN + col * (colW + 48);
    const wy = gy + row * rowH;

    ctx.fillStyle = COLORS.ink;
    ctx.font = '600 23px Fraunces, Georgia, serif';
    ctx.fillText(word.displayWord, wx, wy);

    ctx.fillStyle = COLORS.cacao;
    ctx.font = '400 18px Lora, Georgia, serif';
    ctx.fillText(word.english, wx, wy + 28);

    const extra = word.plural ? `${word.plural} · /${word.pronunciation}/` : `${word.category} · /${word.pronunciation}/`;
    ctx.fillStyle = COLORS.subtle;
    ctx.font = '400 16px "IBM Plex Mono", monospace';
    ctx.fillText(extra, wx, wy + 54);

    ctx.strokeStyle = COLORS.parchment;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(wx, wy + 69);
    ctx.lineTo(wx + colW, wy + 69);
    ctx.stroke();
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.subtle;
  ctx.font = '400 18px Lora, Georgia, serif';
  ctx.fillText(`Page ${COCOA_SCENES.length + 2}`, PAGE_W / 2, PAGE_H - 60);

  return canvas;
}

export async function downloadCocoaBookletPdf(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const vocabMap = new Map<string, VocabItem>();
  for (const item of COCOA_VOCABULARY) {
    vocabMap.set(item.id, item);
  }

  const [coverImg, ...sceneImgs] = await Promise.all([
    loadImage(COVER_IMAGE_PATH),
    ...COCOA_SCENES.map((scene) => loadImage(scene.imagePath)),
  ]);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pages: HTMLCanvasElement[] = [
    renderCoverPage(coverImg),
    ...COCOA_SCENES.map((scene, idx) => renderStoryPage(scene, sceneImgs[idx], vocabMap)),
    renderReferencePage(),
  ];

  pages.forEach((canvas, idx) => {
    if (idx > 0) pdf.addPage('a4', 'portrait');
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  });

  pdf.save('Klangbuch-01-Kakaoanbau.pdf');
}
