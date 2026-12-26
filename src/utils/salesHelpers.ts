import {FOCUS_AREA_DETAILS, FocusArea, FocusAreaDetail} from '../data/salesData';

export function formatCountdown(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, '0');
  const seconds = String(safeSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function getFocusAreaDetail(area: FocusArea): FocusAreaDetail {
  return FOCUS_AREA_DETAILS.find((item) => item.id === area) ?? FOCUS_AREA_DETAILS[0];
}

export function getCheckoutTarget(isEmbedded: boolean): '_blank' | undefined {
  return isEmbedded ? '_blank' : undefined;
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((current + delta) % length + length) % length;
}
