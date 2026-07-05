// Lightens a hex color by blending it toward white, used to derive the
// "favorite" marker shade from each type's base color. This is
// barely noticeable however, so I decided to use a heart icon instead.

export function lightenColor(hex: string, amount: number): string {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);

  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;

  const lighten = (channel: number) =>
    Math.round(channel + (255 - channel) * amount);

  const newR = lighten(r);
  const newG = lighten(g);
  const newB = lighten(b);

  return `#${((1 << 24) + (newR << 16) + (newG << 8) + newB).toString(16).slice(1)}`;
}
