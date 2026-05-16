export const COURSE = {
  name: 'Take the Seat',
  tagline: 'A 5-week AI fluency program for designers',
  promise:
    "Five weeks. Three hours a week. One real demo. You'll go from AI-curious to AI-credible — and you'll have something concrete to show for it.",
  duration: { weeks: 5, hoursPerWeek: 3, totalDays: 35 },
  author: {
    name: 'Katherine Peng',
    role: 'Product designer',
    linkedinUrl: 'https://www.linkedin.com/in/katherine-peng/',
  },
  newsletterUrl: '#',
};

// TODO: paste your Stripe Payment Link URLs here.
// Create them at https://dashboard.stripe.com/payment-links
// One fixed-price £2.99 link, one "customer chooses price" link.
export const STRIPE_COFFEE_2_99 = 'https://buy.stripe.com/REPLACE_ME_FIXED_299';
export const STRIPE_COFFEE_CUSTOM = 'https://buy.stripe.com/REPLACE_ME_CUSTOM_AMOUNT';
