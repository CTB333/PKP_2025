import opacity from 'hex-color-opacity';

export const hexOpacity = (color: string, value: number = 1) =>
  opacity(color, value);

export const removeHexOpacity = (color: string) =>
  color.length <= 6 ? color : color.slice(0, color.length - 2);
