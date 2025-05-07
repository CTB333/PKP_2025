import opacity from 'hex-color-opacity';

export const hexOpacity = (color: string, value: number = 1) =>
  opacity(color, value);
