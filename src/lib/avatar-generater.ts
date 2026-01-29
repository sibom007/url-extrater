import { createAvatar } from "@dicebear/core";
import { glass } from "@dicebear/collection";

export const generateAvatar = (seed: string) => {
  const avatar = createAvatar(glass, { seed });
  const svg = avatar.toString();
  const url = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  return url;
};
