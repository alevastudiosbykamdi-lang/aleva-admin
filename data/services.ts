export interface Service {
    slug: string;
    name: string;
    tagline: string;
    price: number;
    priceLabel: string;
    duration: string;
    editedPhotos: string;
    image: string;
    heroImage: string;
    description: string;
    includes: string[];
    faqs: { q: string; a: string }[];
    category: string;
  }
  
  export const services: Service[] = [
    {
      slug: 'portraits',
      name: 'Portraits',
      tagline: 'Your story, beautifully told',
      price: 250,
      priceLabel: 'Starting at $250',
      duration: '1–2 hours',
      editedPhotos: '30–50 photos',
      image: 'https://images.unsplash.com/photo-1674932668403-33398b81c92f?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1536766768598-e09213fdcf22?w=1600&h=900&fit=crop&auto=format',
      category: 'portraits',
      description: 'Intimate portrait sessions designed to capture who you truly are — effortlessly and authentically. Perfect for personal branding, creative projects, or simply celebrating yourself.',
      includes: ['30–50 fully edited photos', 'Private online gallery', '1–2 outfit changes', 'Location consultation', 'Delivery within 2 weeks'],
      faqs: [
        { q: 'Where will the session take place?', a: 'We can shoot anywhere that feels meaningful to you — a favourite park, your home, a studio, or a beautiful outdoor location. We will discuss options during consultation.' },
        { q: 'What should I wear?', a: 'Wear something that makes you feel confident and comfortable. Neutral tones and minimal patterns photograph beautifully. Avoid overly busy prints.' },
        { q: 'How long until I receive my photos?', a: 'Your edited gallery will be ready within 2 weeks of your session. You will receive a private link to download all your photos.' },
      ],
    },
    {
      slug: 'weddings',
      name: 'Weddings',
      tagline: "The day you'll treasure forever",
      price: 2500,
      priceLabel: 'Starting at $2,500',
      duration: '8 hours',
      editedPhotos: '400–600 photos',
      image: 'https://images.unsplash.com/photo-1770301312392-d03cc3dede90?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1784796639738-c8c06b8a89c2?w=1600&h=900&fit=crop&auto=format',
      category: 'weddings',
      description: 'Full-day coverage that tells the complete, emotional story of your wedding — from the quiet morning getting ready to the last dance of the night.',
      includes: ['400–600 edited photos', 'Engagement session included', 'Second photographer', 'Private online gallery', 'USB drive with prints', 'Delivery within 6 weeks'],
      faqs: [
        { q: 'Do you travel for weddings?', a: 'Yes! I love destination weddings. Travel fees apply for locations more than 50km away. Let us chat about your vision.' },
        { q: 'How far in advance should we book?', a: 'Wedding dates book up quickly, especially in summer. I recommend booking 9–12 months in advance to secure your date.' },
        { q: 'Do you have backup equipment?', a: 'Absolutely. I always bring full backup camera bodies, lenses, and lighting equipment to every wedding.' },
      ],
    },
    {
      slug: 'couples',
      name: 'Couples',
      tagline: 'Love captured in its purest form',
      price: 350,
      priceLabel: 'Starting at $350',
      duration: '1.5–2 hours',
      editedPhotos: '50–80 photos',
      image: 'https://images.unsplash.com/photo-1782787540837-5a43b126073e?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1776266099566-676119a0f06e?w=1600&h=900&fit=crop&auto=format',
      category: 'couples',
      description: 'Relaxed, candid couple sessions that feel more like a date than a photoshoot. No awkward poses — just you two, being yourselves, beautifully.',
      includes: ['50–80 edited photos', 'Private online gallery', 'Location suggestions', 'Outfit guidance', 'Delivery within 2 weeks'],
      faqs: [
        { q: 'What if we are awkward in front of the camera?', a: 'Most couples feel this way! My approach is relaxed and conversational. I will guide you naturally so you barely notice the camera.' },
        { q: 'Can we bring our pet?', a: 'Yes, absolutely! Pets add so much personality to a session. Just let me know in advance.' },
      ],
    },
    {
      slug: 'birthdays',
      name: 'Birthday',
      tagline: 'Make every milestone unforgettable',
      price: 300,
      priceLabel: 'Starting at $300',
      duration: '2–3 hours',
      editedPhotos: '60–100 photos',
      image: 'https://images.unsplash.com/photo-1762912913371-ccc0a5fca0ae?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1768767297804-7433e9765001?w=1600&h=900&fit=crop&auto=format',
      category: 'birthdays',
      description: 'Birthday sessions that are as vibrant, joyful, and unique as the person being celebrated. From intimate family moments to full party coverage.',
      includes: ['60–100 edited photos', 'Event and portrait coverage', 'Private online gallery', 'Delivery within 2 weeks', 'Optional same-day sneak peek'],
      faqs: [
        { q: 'Do you cover just the party or portraits too?', a: 'Both! I love mixing candid event coverage with beautiful styled portraits of the birthday person. We can discuss your priorities.' },
        { q: 'Can you shoot the cake cutting and other key moments?', a: 'Yes — I will work with you beforehand to create a shot list of all the important moments you want captured.' },
      ],
    },
    {
      slug: 'maternity',
      name: 'Maternity',
      tagline: 'The most beautiful waiting',
      price: 275,
      priceLabel: 'Starting at $275',
      duration: '1–2 hours',
      editedPhotos: '30–50 photos',
      image: 'https://images.unsplash.com/photo-1605818438038-63421e6c06ba?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1739249411701-f76c8820b374?w=1600&h=900&fit=crop&auto=format',
      category: 'maternity',
      description: 'Serene, glowing maternity sessions that honour this extraordinary time. Best photographed between 28–34 weeks, when you are beautifully round and still comfortable.',
      includes: ['30–50 edited photos', 'Partner and family welcome', 'Wardrobe guidance', 'Private online gallery', 'Delivery within 2 weeks'],
      faqs: [
        { q: 'When is the best time for a maternity session?', a: 'Between 28–34 weeks is ideal. Your bump is beautifully round, and you are still comfortable enough to move and stand for short periods.' },
        { q: 'Can my partner or other children be included?', a: 'Absolutely. Family involvement makes maternity sessions so much more meaningful. We will make time for both solo and family portraits.' },
      ],
    },
    {
      slug: 'events',
      name: 'Events',
      tagline: 'Every gathering, beautifully remembered',
      price: 400,
      priceLabel: 'Starting at $400',
      duration: '3–4 hours',
      editedPhotos: '100–200 photos',
      image: 'https://images.unsplash.com/photo-1779893529816-e6f028209a3d?w=800&h=1000&fit=crop&auto=format',
      heroImage: 'https://images.unsplash.com/photo-1784796639738-c8c06b8a89c2?w=1600&h=900&fit=crop&auto=format',
      category: 'events',
      description: 'Professional event photography for corporate gatherings, private parties, milestone celebrations, and everything in between. Candid, dynamic, and beautifully composed.',
      includes: ['100–200 edited photos', 'Candid and group coverage', 'Private online gallery', 'Commercial usage license', 'Delivery within 1 week'],
      faqs: [
        { q: 'Do you handle large events?', a: 'Yes. I regularly cover events of all sizes. For very large events, I can bring a second photographer to ensure full coverage.' },
        { q: 'How quickly can we receive photos after an event?', a: 'Event photos are typically delivered within one week, sometimes sooner for time-sensitive needs.' },
      ],
    },
  ];
  