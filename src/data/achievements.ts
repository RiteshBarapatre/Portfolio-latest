export interface Achievement { value: string; label: string; prefix?: string; suffix?: string }

export const achievements: Achievement[] = [
  { value: '51', label: 'AIR 51 — CUET-PG' },
  { value: '99.99', suffix: '%', label: 'Percentile — MAH-MCA CET' },
  { value: '500+', label: 'DSA Problems Solved' },
  { value: '300+', label: 'LeetCode Problems Solved' },
  { value: '1', label: 'Tech Team Member — NIT Jamshedpur' },
]
