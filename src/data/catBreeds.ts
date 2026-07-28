import { CatBreed, GalleryPhoto } from '../types';
import maineCoonImg from '../assets/images/maine_coon_breed_1785207966799.jpg';
import persianImg from '../assets/images/persian_cat_breed_1785207810485.jpg';
import siameseImg from '../assets/images/siamese_cat_breed_1785207855368.jpg';
import ragdollImg from '../assets/images/ragdoll_cat_breed_1785207933543.jpg';
import bengalImg from '../assets/images/bengal_cat_breed_1785207826949.jpg';
import sphynxImg from '../assets/images/sphynx_cat_breed_1785207841823.jpg';
import britishShorthairImg from '../assets/images/british_shorthair_1785207866896.jpg';
import abyssinianImg from '../assets/images/abyssinian_cat_1785207892485.jpg';
import scottishFoldImg from '../assets/images/scottish_fold_1785207878553.jpg';
import norwegianForestImg from '../assets/images/norwegian_forest_1785207945474.jpg';
import russianBlueImg from '../assets/images/russian_blue_cat_1785207907062.jpg';
import birmanImg from '../assets/images/birman_cat_breed_1785207921425.jpg';

export const CAT_BREEDS: CatBreed[] = [
  {
    id: 'maine-coon',
    name: 'Maine Coon',
    origin: 'United States',
    originFlag: '🇺🇸',
    lifespan: '12 - 15 years',
    weight: '12 - 25 lbs (5.4 - 11.3 kg)',
    size: 'Extra Large',
    coatType: 'Long',
    coatPatterns: ['Tabby', 'Solid', 'Tortoiseshell', 'Bicolor', 'Smoke'],
    temperament: ['Gentle', 'Friendly', 'Intelligent', 'Playful', 'Affectionate'],
    activityLevel: 4,
    intelligence: 5,
    affection: 5,
    groomingNeed: 4,
    vocalness: 3,
    shedding: 4,
    childFriendly: 5,
    dogFriendly: 5,
    description: 'Known as the "Gentle Giant" of the cat world, the Maine Coon is famous for its majestic size, tufted ears, bushy raccoon-like tail, and friendly, dog-like personality.',
    history: 'Originating in the US state of Maine, it is one of the oldest natural breeds in North America. Local folklore once claimed they were a cross between cats and raccoons (genetically impossible, but inspiring their name!).',
    careTips: [
      'Brush 2-3 times weekly to prevent matting in their dense, water-resistant coat.',
      'Provide sturdy, tall scratching posts that can handle their weight.',
      'Keep them mentally stimulated with puzzle toys and interactive play.'
    ],
    healthTips: [
      'Monitor for Hypertrophic Cardiomyopathy (HCM), a heart condition common in large breeds.',
      'Schedule annual hip screening due to predispositions to hip dysplasia.'
    ],
    funFacts: [
      'Maine Coons have water-resistant fur and often love playing with water!',
      'They feature extra-long ear tufts called "Lynx tips" that protect their ears from cold wind.',
      'A Maine Coon named Barivel holds the Guinness World Record for the longest cat at 3 ft 11.2 in!'
    ],
    coverImage: maineCoonImg,
    gallery: [maineCoonImg],
    hypoallergenic: false,
    popularRank: 1
  },
  {
    id: 'siamese',
    name: 'Siamese',
    origin: 'Thailand',
    originFlag: '🇹🇭',
    lifespan: '15 - 20 years',
    weight: '6 - 12 lbs (2.7 - 5.4 kg)',
    size: 'Medium',
    coatType: 'Short',
    coatPatterns: ['Seal Point', 'Chocolate Point', 'Blue Point', 'Lilac Point'],
    temperament: ['Vocal', 'Affectionate', 'Social', 'Curious', 'Intelligent'],
    activityLevel: 5,
    intelligence: 5,
    affection: 5,
    groomingNeed: 1,
    vocalness: 5,
    shedding: 2,
    childFriendly: 4,
    dogFriendly: 4,
    description: 'Striking sapphire-blue almond eyes, sleek elegant bodies, and dark points make the Siamese instantly recognizable. Highly vocal and deeply attached to their humans.',
    history: 'Hailing from Siam (now Thailand), Siamese cats were sacred royal pets in ancient temples and palaces. They were first introduced to the West in the late 19th century.',
    careTips: [
      'Minimal grooming needed; weekly light brushing with a rubber brush is sufficient.',
      'Provide plenty of human companionship as they dislike being left alone.',
      'Supply climbing towers and puzzle toys to channel their boundless energy.'
    ],
    healthTips: [
      'Prone to dental issues; regular teeth brushing is recommended.',
      'Monitor for progressive retinal atrophy (PRA) and respiratory issues.'
    ],
    funFacts: [
      'Siamese kittens are born completely white; their dark point coloration develops as they grow based on body temperature!',
      'They love to "talk" to their owners with a distinctive, raspy meow known as a "meezer" voice.',
      'In ancient Siam, when a king died, his Siamese cat was placed in his tomb to escort his soul.'
    ],
    coverImage: siameseImg,
    gallery: [siameseImg],
    hypoallergenic: false,
    popularRank: 2
  },
  {
    id: 'ragdoll',
    name: 'Ragdoll',
    origin: 'United States',
    originFlag: '🇺🇸',
    lifespan: '12 - 17 years',
    weight: '10 - 20 lbs (4.5 - 9 kg)',
    size: 'Large',
    coatType: 'Long',
    coatPatterns: ['Colorpoint', 'Mitted', 'Bicolor'],
    temperament: ['Affectionate', 'Calm', 'Gentle', 'Relaxed', 'Social'],
    activityLevel: 2,
    intelligence: 4,
    affection: 5,
    groomingNeed: 3,
    vocalness: 2,
    shedding: 3,
    childFriendly: 5,
    dogFriendly: 5,
    description: 'Famous for going completely limp with relaxation when held, the Ragdoll is a gentle lap cat with captivating blue eyes, plush fur, and a loving temperament.',
    history: 'Developed in Riverside, California in the 1960s by breeder Ann Baker, who bred gentle domestic cats to create this puppy-like, affectionate breed.',
    careTips: [
      'Groom 2-3 times a week with a stainless steel comb to prevent tangles.',
      'Ragdolls are strictly indoor cats due to their docile, non-defensive nature.'
    ],
    healthTips: [
      'Screen for Hypertrophic Cardiomyopathy (HCM).',
      'Watch for urinary tract issues and ensure plenty of freshwater.'
    ],
    funFacts: [
      'Named "Ragdoll" because they frequently go limp in your arms when picked up!',
      'Ragdolls often follow their favorite humans from room to room like loyal puppies.',
      'They take up to 4 years to reach full size and coat coloration maturity.'
    ],
    coverImage: ragdollImg,
    gallery: [ragdollImg],
    hypoallergenic: false,
    popularRank: 3
  },
  {
    id: 'bengal',
    name: 'Bengal',
    origin: 'United States',
    originFlag: '🇺🇸',
    lifespan: '12 - 16 years',
    weight: '8 - 15 lbs (3.6 - 6.8 kg)',
    size: 'Medium',
    coatType: 'Short',
    coatPatterns: ['Spotted Rosette', 'Marble'],
    temperament: ['Energetic', 'Playful', 'Intelligent', 'Curious', 'Athletic'],
    activityLevel: 5,
    intelligence: 5,
    affection: 4,
    groomingNeed: 1,
    vocalness: 4,
    shedding: 1,
    childFriendly: 4,
    dogFriendly: 4,
    description: 'Looking like a mini wild leopard with exotic rosette markings and iridescent glitter coat shimmer, the Bengal is an energetic, water-loving, highly active feline.',
    history: 'Created by crossing domestic cats with the Asian Leopard Cat (Prionailurus bengalensis) in the 1970s to bring wild markings into a friendly domestic companion.',
    careTips: [
      'Requires substantial exercise, running wheels, and vertical perches.',
      'Many Bengals enjoy shallow water play or dipping paws in running faucets!',
      'Very easy coat care; occasional brushing keeps their plush pelt glowing.'
    ],
    healthTips: [
      'Screen for Progressive Retinal Atrophy (PRA-b) and Erythrocyte Pyruvate Kinase Deficiency (PK-Def).',
      'Maintain an active exercise routine to prevent boredom-induced mischief.'
    ],
    funFacts: [
      'Bengal fur often has a rare "glitter effect" that makes it shimmer like gold in sunlight!',
      'Unlike most domestic cats, Bengals actively enjoy swimming and playing with water.',
      'They can easily leap up to 3 times their body height in a single bound.'
    ],
    coverImage: bengalImg,
    gallery: [bengalImg],
    hypoallergenic: true,
    popularRank: 4
  },
  {
    id: 'persian',
    name: 'Persian',
    origin: 'Iran (Persia)',
    originFlag: '🇮🇷',
    lifespan: '12 - 17 years',
    weight: '7 - 12 lbs (3.2 - 5.4 kg)',
    size: 'Medium',
    coatType: 'Long',
    coatPatterns: ['Solid', 'Silver & Golden', 'Shaded', 'Smoke', 'Tabby', 'Calico'],
    temperament: ['Quiet', 'Sweet', 'Gentle', 'Calm', 'Affectionate'],
    activityLevel: 1,
    intelligence: 3,
    affection: 4,
    groomingNeed: 5,
    vocalness: 1,
    shedding: 4,
    childFriendly: 3,
    dogFriendly: 3,
    description: 'The glamor queen of the feline world, Persians are revered for their luxurious flowing coats, round sweet faces, expressive eyes, and tranquil, dignified demeanor.',
    history: 'Traced back to ancient Persia (modern Iran), these prized felines were brought to Europe by Italian nobleman Pietro Della Valle in 1620.',
    careTips: [
      'Daily thorough combing is non-negotiable to prevent severe matting.',
      'Wipe facial folds daily with a damp cloth to prevent tear-staining.',
      'Keep indoors to preserve their luxurious coat from dirt and burs.'
    ],
    healthTips: [
      'Brachycephalic (flat-faced) structure means they need cool indoor temperatures.',
      'Screen for Polycystic Kidney Disease (PKD).'
    ],
    funFacts: [
      'Queen Victoria fell in love with Persian cats, making them the ultimate Victorian royalty symbol!',
      'They are nicknamed "furniture with fur" because they love relaxing quietly on soft cushions.',
      'Persians were the featured stars at the world\'s first official cat show in 1871 at the Crystal Palace in London.'
    ],
    coverImage: persianImg,
    gallery: [persianImg],
    hypoallergenic: false,
    popularRank: 5
  },
  {
    id: 'sphynx',
    name: 'Sphynx',
    origin: 'Canada',
    originFlag: '🇨🇦',
    lifespan: '12 - 16 years',
    weight: '6 - 12 lbs (2.7 - 5.4 kg)',
    size: 'Medium',
    coatType: 'Hairless',
    coatPatterns: ['All color patterns visible on skin'],
    temperament: ['Extroverted', 'Affectionate', 'Playful', 'Warm-seeking', 'Clownish'],
    activityLevel: 5,
    intelligence: 5,
    affection: 5,
    groomingNeed: 4,
    vocalness: 3,
    shedding: 1,
    childFriendly: 5,
    dogFriendly: 5,
    description: 'Strikingly hairless with large bat-like ears and warm suede-like skin, the Sphynx is famous for being a loving, cuddle-seeking clown that warms hearts everywhere.',
    history: 'Despite its Egyptian-sounding name, the Sphynx originated in Toronto, Canada in 1966 when a hairless kitten named Prune was born to a domestic cat due to a natural mutation.',
    careTips: [
      'Requires regular sponge baths (every 1-2 weeks) to wipe away natural skin oils.',
      'Keep them indoors and provide cozy sweaters or warm blankets during cold months.',
      'Apply cat-safe sunscreen if exposed to bright sunny windows.'
    ],
    healthTips: [
      'Clean ear canals regularly as wax builds up quickly without ear hair.',
      'Check for HCM heart conditions.'
    ],
    funFacts: [
      'Their body temperature feels 4 degrees warmer than other cats because you feel their skin directly!',
      'They are often described as "part cat, part dog, part monkey, and part heating pad".',
      'Even though hairless, they can still produce dander, so they are not 100% hypoallergenic for everyone.'
    ],
    coverImage: sphynxImg,
    gallery: [sphynxImg],
    hypoallergenic: true,
    popularRank: 6
  },
  {
    id: 'scottish-fold',
    name: 'Scottish Fold',
    origin: 'Scotland',
    originFlag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    lifespan: '11 - 15 years',
    weight: '6 - 13 lbs (2.7 - 5.9 kg)',
    size: 'Medium',
    coatType: 'Short',
    coatPatterns: ['Solid', 'Tabby', 'Bicolor', 'Pointed'],
    temperament: ['Sweet', 'Adaptable', 'Quiet', 'Loving', 'Curious'],
    activityLevel: 3,
    intelligence: 4,
    affection: 4,
    groomingNeed: 2,
    vocalness: 1,
    shedding: 3,
    childFriendly: 4,
    dogFriendly: 4,
    description: 'Adorable owl-like appearance with unique forward-folded ears, large round expressive eyes, and a sweet, relaxed disposition that loves family companionship.',
    history: 'Traced back to a barn cat named Susie discovered on a Scottish farm in Perthshire in 1961 who had naturally folded ears.',
    careTips: [
      'Inspect folded ears weekly for wax buildup or irritation.',
      'Weekly brushing keeps their dense plush coat soft and clean.',
      'Handle tails gently as joint stiffness can occur.'
    ],
    healthTips: [
      'Screen for Osteochondrodysplasia (joint bone development condition related to the ear mutation).',
      'Always breed with straight-eared cats (British or American Shorthair).'
    ],
    funFacts: [
      'All Scottish Fold kittens are born with straight ears; the fold appears around 3-4 weeks of age!',
      'Famous for sitting in the "Buddha position" — upright on their hind legs with paws on their tummy!',
      'Pop star Taylor Swift owns two famous Scottish Folds named Meredith Grey and Olivia Benson.'
    ],
    coverImage: scottishFoldImg,
    gallery: [scottishFoldImg],
    hypoallergenic: false,
    popularRank: 7
  },
  {
    id: 'british-shorthair',
    name: 'British Shorthair',
    origin: 'United Kingdom',
    originFlag: '🇬🇧',
    lifespan: '12 - 18 years',
    weight: '9 - 18 lbs (4.1 - 8.2 kg)',
    size: 'Medium',
    coatType: 'Short',
    coatPatterns: ['British Blue', 'Tabby', 'Silver Shade', 'Solid'],
    temperament: ['Calm', 'Easygoing', 'Independent', 'Loyal', 'Quiet'],
    activityLevel: 2,
    intelligence: 4,
    affection: 4,
    groomingNeed: 1,
    vocalness: 1,
    shedding: 3,
    childFriendly: 4,
    dogFriendly: 4,
    description: 'Chubby round cheeks, plush teddy-bear fur, and glowing copper eyes give the British Shorthair its timeless, adorable "Cheshire Cat" smile.',
    history: 'Descended from ancient Romans\' domestic cats brought to Britain over 2,000 years ago. Famous in literature as the Cheshire Cat in Alice in Wonderland!',
    careTips: [
      'Low maintenance coat; comb once or twice a week.',
      'Provide interactive toys to encourage light exercise since they tend to be relaxed couch potatoes.'
    ],
    healthTips: [
      'Prone to weight gain; keep eye on portion sizes.',
      'Check for hypertrophic cardiomyopathy (HCM).'
    ],
    funFacts: [
      'Inspiration for Lewis Carroll\'s Cheshire Cat in Alice in Wonderland!',
      'Their fur is so plush and dense it feels like a soft velvet teddy bear.',
      'The "British Blue" grey coat variant remains the most famous and beloved color worldwide.'
    ],
    coverImage: britishShorthairImg,
    gallery: [britishShorthairImg],
    hypoallergenic: false,
    popularRank: 8
  },
  {
    id: 'abyssinian',
    name: 'Abyssinian',
    origin: 'Ethiopia (Abyssinia)',
    originFlag: '🇪🇹',
    lifespan: '12 - 15 years',
    weight: '6 - 10 lbs (2.7 - 4.5 kg)',
    size: 'Small',
    coatType: 'Short',
    coatPatterns: ['Ruddy', 'Sorrel', 'Blue', 'Fawn'],
    temperament: ['Active', 'Intelligent', 'Curious', 'Athletic', 'Playful'],
    activityLevel: 5,
    intelligence: 5,
    affection: 4,
    groomingNeed: 1,
    vocalness: 2,
    shedding: 1,
    childFriendly: 4,
    dogFriendly: 4,
    description: 'Resembling ancient Egyptian temple paintings, the Abyssinian has a ticked "wild cougar" coat, large alert ears, and boundless acrobatic energy.',
    history: 'One of the oldest known cat breeds. Genetic evidence suggests ancestors lived along the coastal Indian Ocean and Southeast Asia before being brought to Europe via Abyssinia.',
    careTips: [
      'High energy demands! Ensure cat trees, perches, and puzzle boxes are available.',
      'Minimal grooming required due to sleek ticked coat.'
    ],
    healthTips: [
      'Check for Pyruvate Kinase Deficiency (PK Deficiency).',
      'Maintain dental health routines.'
    ],
    funFacts: [
      'Known as the "Clowns of the Cat Kingdom" because of their playful tricks!',
      'Each individual hair shaft has 4 to 6 bands of alternating dark and light color (ticking).',
      'They love being at the highest point in every room — expect them on top of doors!'
    ],
    coverImage: abyssinianImg,
    gallery: [abyssinianImg],
    hypoallergenic: false,
    popularRank: 9
  },
  {
    id: 'norwegian-forest',
    name: 'Norwegian Forest Cat',
    origin: 'Norway',
    originFlag: '🇳🇴',
    lifespan: '12 - 16 years',
    weight: '11 - 20 lbs (5 - 9 kg)',
    size: 'Large',
    coatType: 'Long',
    coatPatterns: ['All patterns except colorpoint'],
    temperament: ['Friendly', 'Gentle', 'Independent', 'Intelligent', 'Quiet'],
    activityLevel: 3,
    intelligence: 4,
    affection: 4,
    groomingNeed: 3,
    vocalness: 1,
    shedding: 4,
    childFriendly: 5,
    dogFriendly: 5,
    description: 'Known in Norway as "Norsk Skogkatt", this magnificent fairy-tail cat evolved to survive harsh Scandinavian winters with a dense waterproof double coat.',
    history: 'Featured in Norse mythology as the cats pulling Goddess Freyja\'s chariot! They survived for centuries in Scandinavian forests catching mice on Viking ships.',
    careTips: [
      'Comb once or twice a week, increasing during spring shedding season.',
      'Provide sturdy climbing trees as they love climbing down trees headfirst!'
    ],
    healthTips: [
      'Screen for Glycogen Storage Disease Type IV.',
      'Check hips and heart periodically.'
    ],
    funFacts: [
      'In Norse myth, they were so large that even the god Thor could not lift one!',
      'They possess specialized heavy claws that allow them to climb down rocks and trees headfirst.',
      'Official Cat of Norway designated by King Olav V in the 1970s.'
    ],
    coverImage: norwegianForestImg,
    gallery: [norwegianForestImg],
    hypoallergenic: false,
    popularRank: 10
  },
  {
    id: 'russian-blue',
    name: 'Russian Blue',
    origin: 'Russia',
    originFlag: '🇷🇺',
    lifespan: '15 - 20 years',
    weight: '7 - 12 lbs (3.2 - 5.4 kg)',
    size: 'Medium',
    coatType: 'Short',
    coatPatterns: ['Blue with silver shimmer'],
    temperament: ['Gentle', 'Quiet', 'Reserved', 'Intelligent', 'Affectionate with family'],
    activityLevel: 3,
    intelligence: 5,
    affection: 4,
    groomingNeed: 1,
    vocalness: 1,
    shedding: 2,
    childFriendly: 3,
    dogFriendly: 3,
    description: 'Elegant shimmering silvery-blue plush coat and vivid emerald-green eyes, the Russian Blue is a quiet, highly intelligent, and deeply loyal companion.',
    history: 'Believed to have originated in the port city of Arkhangelsk in Northern Russia. Sailors brought them on merchant ships to Great Britain in the 1860s.',
    careTips: [
      'Very low maintenance double coat; light weekly brush keeps fur pristine.',
      'Appreciates predictable routines and quiet home environments.'
    ],
    healthTips: [
      'Extremely healthy breed with long lifespan.',
      'Avoid overfeeding as they love food and can gain weight.'
    ],
    funFacts: [
      'Their dense double coat stands at a 45-degree angle — you can trace patterns in their fur with your finger!',
      'Often noted as producing lower levels of the Fel d 1 allergen, making them easier on mild allergy sufferers.',
      'Legends say they guarded Russian Czars\' royal nurseries.'
    ],
    coverImage: russianBlueImg,
    gallery: [russianBlueImg],
    hypoallergenic: true,
    popularRank: 11
  },
  {
    id: 'birman',
    name: 'Birman',
    origin: 'Myanmar (Burma)',
    originFlag: '🇲🇲',
    lifespan: '12 - 16 years',
    weight: '7 - 14 lbs (3.2 - 6.3 kg)',
    size: 'Medium',
    coatType: 'Long',
    coatPatterns: ['Pointed with white gloves on all four paws'],
    temperament: ['Sweet', 'Gentle', 'Affectionate', 'Quiet', 'Social'],
    activityLevel: 3,
    intelligence: 4,
    affection: 5,
    groomingNeed: 2,
    vocalness: 2,
    shedding: 2,
    childFriendly: 5,
    dogFriendly: 5,
    description: 'Known as the "Sacred Cat of Burma", Birmans feature mesmerizing blue eyes, silky pointed fur, and flawless white "gloves" on all four paws.',
    history: 'Legend claims temple priest Sinh was guarded by a golden-eyed white cat named Sinh. When Sinh died defending the temple, his coat turned golden and his eyes turned sapphire blue!',
    careTips: [
      'Silky coat rarely matts because it lacks a thick undercoat; comb 1-2 times weekly.',
      'Loves family interactions and cuddles.'
    ],
    healthTips: [
      'Generally robust; monitor kidney health in senior years.'
    ],
    funFacts: [
      'Every purebred Birman MUST have pure white gloves on all 4 paws!',
      'Known for soft, whispering, chirp-like vocalisations.',
      'Choupette, the famous fashion designer Karl Lagerfeld\'s beloved multi-millionaire cat, is a Birman!'
    ],
    coverImage: birmanImg,
    gallery: [birmanImg],
    hypoallergenic: false,
    popularRank: 12
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    url: maineCoonImg,
    caption: 'Majestic Maine Coon showing off tufted ear lynx tips in studio lighting.',
    breedId: 'maine-coon',
    breedName: 'Maine Coon',
    category: 'Fluffy Giants',
    photographer: 'Studio Archive'
  },
  {
    id: 'g2',
    url: siameseImg,
    caption: 'Deep blue eyes and dark points of a classic Siamese.',
    breedId: 'siamese',
    breedName: 'Siamese',
    category: 'Sleek & Elegant',
    photographer: 'Studio Archive'
  },
  {
    id: 'g3',
    url: ragdollImg,
    caption: 'Fluffy Ragdoll with intense sapphire eyes resting comfortably.',
    breedId: 'ragdoll',
    breedName: 'Ragdoll',
    category: 'Cute & Cozy',
    photographer: 'Studio Archive'
  },
  {
    id: 'g4',
    url: bengalImg,
    caption: 'Exotic spotted leopard rosette coat of an authentic Bengal cat.',
    breedId: 'bengal',
    breedName: 'Bengal',
    category: 'Exotic & Unique',
    photographer: 'Studio Archive'
  },
  {
    id: 'g5',
    url: persianImg,
    caption: 'Tranquil white Persian with luxurious long coat and round copper eyes.',
    breedId: 'persian',
    breedName: 'Persian',
    category: 'Fluffy Giants',
    photographer: 'Studio Archive'
  },
  {
    id: 'g6',
    url: sphynxImg,
    caption: 'Hairless Sphynx cat showing off bat ears and suede wrinkly skin.',
    breedId: 'sphynx',
    breedName: 'Sphynx',
    category: 'Exotic & Unique',
    photographer: 'Studio Archive'
  },
  {
    id: 'g7',
    url: scottishFoldImg,
    caption: 'Adorable owl-faced Scottish Fold with signature folded ears.',
    breedId: 'scottish-fold',
    breedName: 'Scottish Fold',
    category: 'Cute & Cozy',
    photographer: 'Studio Archive'
  },
  {
    id: 'g8',
    url: britishShorthairImg,
    caption: 'Chubby cheeked British Shorthair with classic blue plush fur.',
    breedId: 'british-shorthair',
    breedName: 'British Shorthair',
    category: 'Sleek & Elegant',
    photographer: 'Studio Archive'
  }
];
