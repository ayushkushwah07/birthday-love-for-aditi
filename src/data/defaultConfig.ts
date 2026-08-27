import { BestieConfig } from '../types';

export const initialBestieConfig: BestieConfig = {
  bestieName: 'Aditi',
  nickname: 'My Love 💖',
  senderName: 'Your Forever Love',
  age: 21,
  birthDate: 'Today is Your Day!',
  genderOrVibe: 'queen',
  customTitle: 'The Most Beautiful, Sweetest & Most Precious Human Ever',
  heartfeltLetter: `To my dearest love,

Happy Birthday, my beautiful Aditi! 🎂✨
Every day with you feels like a little love story I never want to end. Your smile lights up my world, your presence makes every moment softer, warmer, and more meaningful, and your love has made my heart feel at home.

Thank you for being my comfort, my happiness, my safest place, and the reason my days feel brighter. I cherish every laugh, every glance, every little moment we share, and every dream we build together.

May this new year bring you endless joy, peaceful nights, beautiful memories, all the love you deserve, and every dream you hold close to your heart. You deserve nothing but the best, my love.

Happy Birthday, my sweet girl. I love you more than words can say, always and forever ❤️🎉`,
  favoriteSongTitle: 'Happy Birthday Melody & Love Beats',
  themeColor: 'pink-gold',
  photos: [
    {
      id: 'photo-1',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
      caption: 'The Birthday Queen herself! My heart skips a beat every time I see you ✨',
      date: 'Forever Iconic',
      rotation: -3,
      sticker: '👑',
      backNote: 'You make even ordinary days feel magical.'
    },
    {
      id: 'photo-2',
      url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80',
      caption: 'That smile that melts my heart every single time 😄',
      date: 'Pure Joy',
      rotation: 2.5,
      sticker: '💖',
      backNote: 'Your happiness is the sunshine I never want to miss.'
    },
    {
      id: 'photo-3',
      url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop&q=80',
      caption: 'My favorite person, my forever view 🍕🥤',
      date: 'Unbreakable Bond',
      rotation: -1.5,
      sticker: '🥳',
      backNote: 'Every moment with you feels like a memory worth keeping.'
    },
    {
      id: 'photo-4',
      url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80',
      caption: 'Main character energy, but my favorite person always 🌟',
      date: 'Vibes Only',
      rotation: 3,
      sticker: '✨',
      backNote: 'You are my dream, my peace, and my forever.'
    }
  ],
  coupons: [
    {
      id: 'c1',
      title: 'Midnight Dessert Date 🍦',
      description: 'Redeemable anytime past 11 PM. Ice cream, dessert, and a late-night walk on me!',
      code: 'LOVE-ICECREAM-24',
      iconName: 'IceCream',
      color: 'bg-rose-500',
      isUnlocked: false
    },
    {
      id: 'c2',
      title: '3 AM Heart Talk Session 🗣️',
      description: 'Full attention, warm hugs, and zero judgment — just love, comfort, and presence.',
      code: 'LOVE-HEART-TALK',
      iconName: 'MessageCircleHeart',
      color: 'bg-purple-500',
      isUnlocked: false
    },
    {
      id: 'c3',
      title: 'Sweet Food Date Treat 🥟',
      description: 'Any food craving, any time — I’ll happily make the plan and pay the bill.',
      code: 'LOVE-FOOD-FIESTA',
      iconName: 'Utensils',
      color: 'bg-amber-500',
      isUnlocked: false
    },
    {
      id: 'c4',
      title: 'Unlimited Love & Loyalty Card 🤫',
      description: 'Always on your side, always rooting for you, always choosing you.',
      code: 'LOVE-ALWAYS-TRUE',
      iconName: 'ShieldCheck',
      color: 'bg-emerald-500',
      isUnlocked: false
    },
    {
      id: 'c5',
      title: 'Movie / Date Night Adventure 🎬🛍️',
      description: 'You choose the movie, the snacks, and the vibe — it’s our day, always.',
      code: 'LOVE-DATE-VIP',
      iconName: 'Film',
      color: 'bg-indigo-500',
      isUnlocked: false
    },
    {
      id: 'c6',
      title: 'Unlimited Hugs & Affirmations Card 🫂',
      description: 'For every stressful day: you are loved, seen, and cherished.',
      code: 'LOVE-WARM-HUG',
      iconName: 'Heart',
      color: 'bg-pink-600',
      isUnlocked: false
    }
  ],
  superlatives: [
    {
      title: 'Heart-Warming Presence',
      score: '100 / 100',
      verdict: 'Love Magnet',
      icon: 'HeartHandshake'
    },
    {
      title: 'Smile Power',
      score: '5G Speed ⚡',
      verdict: 'Instant Mood Booster',
      icon: 'Zap'
    },
    {
      title: 'Sweetness Level',
      score: '999%',
      verdict: 'Unmatched Charm',
      icon: 'Cookie'
    },
    {
      title: 'Loyalty & Heart Size',
      score: 'Infinity ∞',
      verdict: 'Pure Soul / Diamond Tier',
      icon: 'Award'
    }
  ]
};
