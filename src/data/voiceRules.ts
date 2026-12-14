/**
 * Words and marks that never appear in small business copy (Brian, 14 Dec
 * 2026): no em dash, no "10+", no emoji, none of the three banned phrases.
 * Tests of the small business data and demos use this one pattern.
 */
export const FORBIDDEN_IN_SMB_COPY =
  /—|10\+|24\/7|never miss a call|AI employee|\p{Extended_Pictographic}/iu;
