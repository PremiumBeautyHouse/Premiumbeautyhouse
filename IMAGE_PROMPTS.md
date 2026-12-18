# Image Prompts (ChatGPT / DALL·E)

Har image generate karke `public/images/` mein **exact isi naam** se save karo (`.webp` best hai; `.png`/`.jpg` use karna ho to `app/page.tsx` mein extension badal dena).
Jab tak image nahi daloge, page pe ek soft placeholder dikhega, kuch toota hua nahi dikhega.

Common style line (har prompt ke end mein already add hai):
> warm golden luxury lighting, soft bokeh, rich cocoa-brown and cream tones, premium handmade skincare brand aesthetic, photorealistic, high detail, no text, no watermark

---

## 1. `hero-desktop.webp` (16:9, 2400×1350)
Wide 16:9 photorealistic beauty campaign photo. A young Indian woman with glowing, flawless skin, soft smile, hair in a loose elegant bun, chin resting gently on her hand, off-shoulder cream lace top. She is positioned on the RIGHT 45% of the frame, face in the upper-middle area. Pink lilies and soft pink flowers in the bottom-right corner. The LEFT 55% of the image is an empty, dark, warm cocoa-brown background with soft golden bokeh (space for text). Warm golden luxury lighting, rich cocoa-brown and cream tones, premium handmade skincare brand aesthetic, photorealistic, high detail, no text, no watermark.

## 2. `hero-mobile.webp` (4:5, 1200×1500)
Vertical 4:5 portrait version of the same beauty campaign: young Indian woman with glowing, flawless skin, soft smile, loose elegant bun, chin resting on her hand, off-shoulder cream lace top, pink lilies at the lower right. Face centered in the upper third of the frame, the bottom 25% fades into a dark cocoa-brown background. Warm golden luxury lighting, soft bokeh, rich cocoa-brown and cream tones, photorealistic, high detail, no text, no watermark.

## 3. Soaps (1:1, 1200×1200 each)
Sab soaps ek hi style mein banane ke liye pehle yeh line rakho, phir neeche wala detail:
> Square product photo of a single rectangular handmade soap bar on a warm cream marble surface, centered with breathing space around it, soft warm golden lighting, shallow depth of field, premium handmade skincare brand aesthetic, photorealistic, no text, no logo, no watermark.

- **`soap-dtan.webp`** : bright orange-yellow translucent turmeric soap bar, a small wooden bowl of turmeric powder and a few turmeric roots beside it.
- **`soap-ubtan.webp`** : creamy beige ubtan soap bar with visible specks of gram flour and herbs, small bowls of besan, sandalwood powder and a few almonds around it.
- **`soap-whitening.webp`** : smooth ivory-white soap bar, soft pink flowers and a few rose petals beside it, airy and clean feel.
- **`soap-korean.webp`** : glossy pastel pink soap bar, pink cherry-blossom style flowers beside it, dewy fresh feel.
- **`soap-charcoal.webp`** : matte jet-black activated charcoal soap bar on a dark slate surface, small pieces of charcoal around it, moody but still warm light.
- **`soap-moroccan.webp`** : artisanal soap bar with swirled terracotta, teal and cream patterns (Moroccan tile inspired), a small brass bowl of argan oil and dried rose petals beside it.

## 4. `creams-collection.webp` (16:10, 2000×1250)
Luxury product photo of four cosmetic cream jars arranged in a row on a round marble pedestal: (1) dark brown glass jar with gold lid and a small gold crescent moon, (2) glossy pink jar with rose-gold lid, (3) cream-white jar with gold lid, open, showing whipped white cream, (4) gold-and-cream jar with gold lid. Small white jasmine and pink and orange flowers and saffron strands scattered around the base. Dark warm cocoa-brown background with soft pink flower bokeh. Warm golden lighting, premium handmade skincare brand aesthetic, photorealistic, high detail, no text on the jars, no watermark.

> Jar pe naam (NIGHT / KOREAN / BRIDAL / SAFFRON) AI theek se nahi likhta. Jar blank rakho; naam real product photo ya Canva mein baad mein add kar sakte ho.

## 5. `custom-soaps.webp` (4:3, 1600×1200)
Stack of three handmade soap bars, one marbled brown, one marbled pink and cream, tied together with natural jute twine, on a soft white towel. A small amber glass bottle of essential oil, bright pink-purple flowers and white jasmine around them. Dark warm cocoa-brown background with golden bokeh. Warm golden lighting, premium handmade skincare brand aesthetic, photorealistic, high detail, no text, no watermark.

## 6. `about.webp` (3:2, 1800×1200)
A wooden bowl filled with smooth whipped white cream, a swirl on top, placed on a cream fabric. Saffron strands scattered in the foreground, a pink-purple flower beside the bowl, small blurred glass bottles of oils in the background. Soft, bright, warm cream tones with golden highlights. Premium handmade skincare brand aesthetic, photorealistic, high detail, no text, no watermark.

## 7. `logo-emblem.png` (1:1, 1024×1024, transparent background)
Elegant luxury monogram logo emblem: intertwined serif letters "P" and "B" in shiny metallic gold, a small delicate crown on top, a minimal line-art side profile of a woman's face forming part of the "B", small leaf flourishes on the left. Gold foil gradient, clean vector style, centered, transparent background, no other text.

> Transparent background ke liye ChatGPT ko bolo: "transparent background PNG". Agar na aaye to remove.bg se background hata lo.
