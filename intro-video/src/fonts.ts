import {loadFont} from '@remotion/google-fonts/Kanit';

// Registers the "Kanit" family (Thai + Latin) before rendering.
loadFont('normal', {
  weights: ['300', '400', '600', '700'],
  subsets: ['thai', 'latin'],
});
