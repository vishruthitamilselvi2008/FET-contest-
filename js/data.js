/**
 * PetHouse Sample Dataset (Demonstration Content)
 * Structured cleanly so a backend REST/GraphQL API can replace these arrays later.
 */

window.PetHouseData = {
  providers: [
    {
      id: 'meadow-paws',
      name: 'Meadow Paws Ethical Companions',
      location: 'Indiranagar, Bengaluru',
      city: 'Bengaluru',
      phone: '+91 80 4123 8910 (Sample)',
      email: 'care@meadowpaws.example',
      hours: 'Tue – Sun, 10:00 AM – 6:30 PM',
      verificationNote: 'Sample demonstration profile — certified home-raised care protocol & vet checkups.',
      philosophy:
        'A family-run ethical companion home prioritizing early socialization, maternal health, and lifetime adopter guidance rather than volume breeding.',
      healthStandards: [
        'Age-appropriate core vaccinations documented by licensed veterinarians',
        'Microchip readiness & deworming schedule records',
        'Transparent meet-and-greet with mother dog and care environment'
      ]
    },
    {
      id: 'willow-grove',
      name: 'Willow Grove Companion Care',
      location: 'Koregaon Park, Pune',
      city: 'Pune',
      phone: '+91 20 2615 4420 (Sample)',
      email: 'hello@willowgrove.example',
      hours: 'Wed – Mon, 11:00 AM – 6:00 PM',
      verificationNote: 'Sample demonstration profile — veterinary-verified records provided prior to placement.',
      philosophy:
        'Specializes in gentle indoor breeds and feline companions raised in calm home suites with enrichment play and nutrition counseling.',
      healthStandards: [
        'Complete veterinary wellness certificate on record',
        'FVRCP / DHPPi vaccination log reviewed before transition',
        '30-day transition nutrition plan included for families'
      ]
    },
    {
      id: 'banyan-tails',
      name: 'Banyan Tails Responsible Kennel',
      location: 'Adyar, Chennai',
      city: 'Chennai',
      phone: '+91 44 2441 7788 (Sample)',
      email: 'adoptions@banyantails.example',
      hours: 'Tue – Sun, 9:30 AM – 5:30 PM',
      verificationNote: 'Sample demonstration profile — ethical family screening required for every placement.',
      philosophy:
        'Dedicated to pairing active families with well-socialized retriever breeds, emphasizing outdoor exercise needs and responsible care education.',
      healthStandards: [
        'Up-to-date anti-rabies and booster vaccination booklet',
        'Hip & joint mobility screening for young adults',
        'Post-placement vet check-in support'
      ]
    }
  ],

  pets: [
    {
      id: 'asha',
      name: 'Asha',
      category: 'rescued',
      breed: 'Indian Pariah (Indie)',
      age: '2 Years (Est.)',
      ageGroup: 'young',
      gender: 'Female',
      location: 'South Bengaluru (Privacy-safe area)',
      city: 'Bengaluru',
      availability: 'Available for Adoption',
      isAvailable: true,
      price: null,
      providerId: null,
      rescueStoryShort:
        'Found sheltering near a construction lane during monsoon rains; now healthy, gentle, and eager for a calm home.',
      rescueJourney:
        'Demonstration story: Asha was noticed by a neighbourhood feeder limping mildly from a paw bruise. After three weeks of veterinary rest, nutritious meals, and gentle leash walks at a foster home, she blossomed into an affectionate, trusting companion.',
      personality: ['Gentle', 'Observant', 'Loyal', 'Leash-trained'],
      behavior:
        'Asha warms up within minutes when offered a calm voice and gentle pets. She walks gracefully on a harness, sleeps soundly indoors, and gets along well with calm adult dogs.',
      healthVerified: true,
      healthDetails: [
        'Spayed and microchipped (demonstration record)',
        'Anti-rabies & 9-in-1 vaccinations up to date',
        'Dewormed and tick-free; full blood panel normal'
      ],
      feedingCare:
        'Two balanced meals daily of warm rice, boiled chicken or vet-approved kibble, plus pumpkin puree. Thrives with two 30-minute walks and soft bedding.',
      image: 'assets/images/pet-asha.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-asha.jpg', caption: 'Asha thriving in the sunlit foster garden' },
        { type: 'image', src: 'assets/images/story-asha-before.jpg', caption: 'Day 1 intake — shy and dusty before care (Demo)' },
        { type: 'image', src: 'assets/images/category-rescued.jpg', caption: 'Calm morning walk in her foster harness' }
      ],
      videoSummary: {
        title: 'Asha’s Morning Garden Walk (Interactive Preview)',
        duration: '0:24',
        note: 'Sample storyboard preview — swap with an MP4 file in assets/videos/ when ready.'
      }
    },
    {
      id: 'kobe',
      name: 'Kobe',
      category: 'rescued',
      breed: 'Terrier Mix',
      age: '3 Years (Est.)',
      ageGroup: 'adult',
      gender: 'Male',
      location: 'Central Pune (Privacy-safe area)',
      city: 'Pune',
      availability: 'Available for Adoption',
      isAvailable: true,
      price: null,
      providerId: null,
      rescueStoryShort:
        'Rescued after being separated from his caretaker in heavy traffic; cheerful, alert, and deeply affectionate.',
      rescueJourney:
        'Demonstration story: Kobe arrived at foster care tired and underweight with matted fur. A gentle grooming session, warm blankets, and patient enrichment games restored his playful spark within a month.',
      personality: ['Cheerful', 'Curious', 'Smart', 'Playful'],
      behavior:
        'Loves puzzle toys and gentle fetch in enclosed courtyards. Responds enthusiastically to positive reinforcement and enjoys curling up beside someone reading.',
      healthVerified: true,
      healthDetails: [
        'Neutered and vaccinated (Anti-rabies & DHPPi)',
        'Dental scaling completed; healthy coat & skin',
        'Routine heartworm & tick prevention active'
      ],
      feedingCare:
        'Small-bite kibble split morning and evening with omega-3 coat supplement. Weekly brushing keeps his scruffy coat soft and tangle-free.',
      image: 'assets/images/pet-kobe.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-kobe.jpg', caption: 'Kobe smiling along the garden path' },
        { type: 'image', src: 'assets/images/story-kobe-before.jpg', caption: 'Resting quietly by a street wall before rescue (Demo)' }
      ],
      videoSummary: {
        title: 'Kobe’s Playtime Enrichment Clip (Interactive Preview)',
        duration: '0:18',
        note: 'Sample storyboard preview — ready for local MP4 integration.'
      }
    },
    {
      id: 'nori',
      name: 'Nori',
      category: 'rescued',
      breed: 'Ginger Tabby Cat',
      age: '1.5 Years (Est.)',
      ageGroup: 'young',
      gender: 'Female',
      location: 'South Chennai (Privacy-safe area)',
      city: 'Chennai',
      availability: 'Available for Adoption',
      isAvailable: true,
      price: null,
      providerId: null,
      rescueStoryShort:
        'Found as a timid kitten inside an unused garden shed; now adores sunny window sills and soft purrs.',
      rescueJourney:
        'Demonstration story: Nori was gently trapped using a humane basket after hiding under garden pots. With quiet indoor space and patient socialization, she learned to trust human hands and now greets her foster parent at the door.',
      personality: ['Affectionate', 'Litter-trained', 'Sunbeam Lover', 'Calm'],
      behavior:
        'Best suited for a peaceful indoor apartment with netted windows or balconies. Enjoys wand-feather play at dusk and naps beside quiet desks.',
      healthVerified: true,
      healthDetails: [
        'Spayed and FVRCP vaccinated',
        'Anti-rabies booster current',
        'FeLV/FIV negative (demonstration vet check)'
      ],
      feedingCare:
        'Wet food twice daily for hydration alongside measured indoor-cat kibble. Fresh water fountain and a tall scratching post recommended.',
      image: 'assets/images/pet-nori.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-nori.jpg', caption: 'Nori soaking up afternoon sun outdoors' },
        { type: 'image', src: 'assets/images/story-nori-before.jpg', caption: 'Curious young tabby shortly after safe intake (Demo)' }
      ],
      videoSummary: {
        title: 'Nori Sunbathing & Feather Play (Interactive Preview)',
        duration: '0:15',
        note: 'Sample storyboard preview.'
      }
    },
    {
      id: 'bambi',
      name: 'Bambi',
      category: 'rescued',
      breed: 'Senior Beagle Mix',
      age: '5 Years (Est.)',
      ageGroup: 'senior',
      gender: 'Female',
      location: 'West Mumbai (Privacy-safe area)',
      city: 'Mumbai',
      availability: 'Foster-to-Adopt Open',
      isAvailable: true,
      price: null,
      providerId: null,
      rescueStoryShort:
        'Surrendered when her elderly guardian moved into assisted care; gentle, house-trained, and soulful.',
      rescueJourney:
        'Demonstration story: Bambi struggled with confusion during her first days away from home. Placed with a compassionate foster family, she regained confidence and now patiently waits for a peaceful forever sofa.',
      personality: ['Calm', 'House-trained', 'Gentle with seniors', 'Low-bark'],
      behavior:
        'Ideal for families seeking a mellow, affectionate companion. Enjoys unhurried sniff walks and long afternoon naps.',
      healthVerified: true,
      healthDetails: [
        'Spayed with complete senior wellness bloodwork',
        'Vaccinations and dental check up to date',
        'Joint-support supplements included'
      ],
      feedingCare:
        'Senior-formula weight-balanced diet twice a day. Avoid stairs where possible; orthopedic bed recommended.',
      image: 'assets/images/pet-bambi.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-bambi.jpg', caption: 'Bambi enjoying gentle companionship in the courtyard' }
      ],
      videoSummary: {
        title: 'Bambi’s Gentle Sniff Walk (Interactive Preview)',
        duration: '0:20',
        note: 'Sample storyboard preview.'
      }
    },
    {
      id: 'bruno',
      name: 'Bruno',
      category: 'breed',
      breed: 'Golden Retriever',
      age: '1.5 Years',
      ageGroup: 'young',
      gender: 'Male',
      location: 'Indiranagar, Bengaluru',
      city: 'Bengaluru',
      availability: 'Available via Provider',
      isAvailable: true,
      price: '₹28,000',
      providerId: 'meadow-paws',
      rescueStoryShort: null,
      rescueJourney: null,
      personality: ['Friendly', 'Socialized', 'Gentle', 'Eager to learn'],
      behavior:
        'Raised in a family home setting around everyday household sounds. Friendly with children and eager for swimming or park walks.',
      healthVerified: true,
      healthDetails: [
        'Verified DHPPi & Anti-rabies vaccination booklet',
        'Deworming schedule completed through current age',
        'Vet wellness & hip/coat check documented (Demo)'
      ],
      feedingCare:
        'High-protein large-breed diet split into two meals, plus daily brushing and at least 45 minutes of structured exercise.',
      image: 'assets/images/pet-bruno.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-bruno.jpg', caption: 'Bruno enjoying afternoon grass at Meadow Paws' },
        { type: 'image', src: 'assets/images/category-breed.jpg', caption: 'Relaxing indoors on linen after training' }
      ],
      videoSummary: {
        title: 'Bruno Recall & Sit Training (Interactive Preview)',
        duration: '0:22',
        note: 'Sample storyboard preview.'
      }
    },
    {
      id: 'milo',
      name: 'Milo',
      category: 'breed',
      breed: 'Beagle',
      age: '8 Months',
      ageGroup: 'puppy',
      gender: 'Male',
      location: 'Koregaon Park, Pune',
      city: 'Pune',
      availability: 'Available via Provider',
      isAvailable: true,
      price: '₹22,000',
      providerId: 'willow-grove',
      rescueStoryShort: null,
      rescueJourney: null,
      personality: ['Playful', 'Affectionate', 'Curious', 'Food-motivated'],
      behavior:
        'Enjoys scent games and interactive treat puzzles. Crate-familiar and learning leash manners with gentle rewards.',
      healthVerified: true,
      healthDetails: [
        'Primary puppy vaccination series completed',
        'Ear hygiene & routine parasite prevention verified',
        'Veterinary health passport included (Demo)'
      ],
      feedingCare:
        'Measured puppy-growth kibble three times daily until 12 months. Keep ears clean and provide chew-safe enrichment toys.',
      image: 'assets/images/pet-milo.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-milo.jpg', caption: 'Milo sitting attentively on the sunlit patio' }
      ],
      videoSummary: {
        title: 'Milo Scent Game Session (Interactive Preview)',
        duration: '0:16',
        note: 'Sample storyboard preview.'
      }
    },
    {
      id: 'cleo',
      name: 'Cleo',
      category: 'breed',
      breed: 'Ragdoll Cat',
      age: '1 Year',
      ageGroup: 'young',
      gender: 'Female',
      location: 'Koregaon Park, Pune',
      city: 'Pune',
      availability: 'Available via Provider',
      isAvailable: true,
      price: '₹26,000',
      providerId: 'willow-grove',
      rescueStoryShort: null,
      rescueJourney: null,
      personality: ['Docile', 'Quiet', 'Indoor-only', 'Cuddly'],
      behavior:
        'True to her gentle temperament, Cleo enjoys lounging beside calm companions, soft brushing, and watching birds from netted windows.',
      healthVerified: true,
      healthDetails: [
        'FVRCP & Anti-rabies vaccinations verified',
        'Spayed & litter-box trained',
        'Feline wellness check documented (Demo)'
      ],
      feedingCare:
        'Balanced wet and dry feline nutrition with gentle weekly coat combing to keep her silky plush fur smooth.',
      image: 'assets/images/pet-cleo.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-cleo.jpg', caption: 'Cleo resting on her favorite sand linen armchair' }
      ],
      videoSummary: {
        title: 'Cleo Gentle Grooming Clip (Interactive Preview)',
        duration: '0:14',
        note: 'Sample storyboard preview.'
      }
    },
    {
      id: 'zara',
      name: 'Zara',
      category: 'breed',
      breed: 'Labrador Retriever',
      age: '2 Years',
      ageGroup: 'young',
      gender: 'Female',
      location: 'Adyar, Chennai',
      city: 'Chennai',
      availability: 'Available via Provider',
      isAvailable: true,
      price: '₹24,000',
      providerId: 'banyan-tails',
      rescueStoryShort: null,
      rescueJourney: null,
      personality: ['Warm-hearted', 'Steady', 'Obedient', 'Active'],
      behavior:
        'Well-mannered young adult comfortable around guests, joggers, and quiet indoor evenings. Knows basic hand signals.',
      healthVerified: true,
      healthDetails: [
        'Annual boosters & anti-rabies verified',
        'Hip & joint mobility screening normal (Demo)',
        'Spayed and parasite-free'
      ],
      feedingCare:
        'Portion-controlled adult Labrador diet to support healthy joints, paired with daily morning and evening walks.',
      image: 'assets/images/pet-zara.jpg',
      gallery: [
        { type: 'image', src: 'assets/images/pet-zara.jpg', caption: 'Zara relaxing by the shaded garden path' }
      ],
      videoSummary: {
        title: 'Zara Garden Obedience Clip (Interactive Preview)',
        duration: '0:19',
        note: 'Sample storyboard preview.'
      }
    }
  ],

  stories: [
    {
      id: 'story-asha',
      petId: 'asha',
      petName: 'Asha',
      subtitle: 'From a quiet monsoon lane to sunlit sanctuary mornings',
      disclaimerLabel: 'Sample Demonstration Story',
      beforeImage: 'assets/images/story-asha-before.jpg',
      afterImage: 'assets/images/pet-asha.jpg',
      beforeCaption: 'Intake Day — shy, dusty, and cautious near a stone wall',
      afterCaption: 'Week 6 — healthy coat, bright eyes, and trusting smile',
      currentCondition: 'Healthy, spayed, fully vaccinated, and thriving in foster care.',
      adoptionStatus: 'Ready for Forever Home',
      summary:
        'Asha was rescued by local volunteers after seeking shelter under a parked cart during heavy rain. Patient care transformed her quiet caution into gentle affection.',
      timeline: [
        {
          phase: 'Rescue & Safe Intake',
          date: 'Week 1 (Sample Timeline)',
          detail:
            'A neighbourhood feeder alerted a local rescue volunteer after noticing Asha limping lightly. Using calm words and warm food, she was safely brought into shelter care.'
        },
        {
          phase: 'Veterinary Care & Rest',
          date: 'Weeks 2 – 3 (Sample Timeline)',
          detail:
            'X-rays ruled out fractures; her bruised paw healed with rest and clean bandaging. She received deworming, balanced meals, and her first vaccination series.'
        },
        {
          phase: 'Trust & Foster Socialization',
          date: 'Weeks 4 – 6 (Sample Timeline)',
          detail:
            'Moved into a calm foster home, Asha learned leash manners, discovered soft cushions, and began greeting volunteers with soft tail wags.'
        },
        {
          phase: 'Awaiting Adoption',
          date: 'Present',
          detail:
            'Today, Asha is completely recovered and ready to bring quiet warmth to a loving family.'
        }
      ]
    },
    {
      id: 'story-kobe',
      petId: 'kobe',
      petName: 'Kobe',
      subtitle: 'A scruffy terrier mix who rediscovered his playful spark',
      disclaimerLabel: 'Sample Demonstration Story',
      beforeImage: 'assets/images/story-kobe-before.jpg',
      afterImage: 'assets/images/pet-kobe.jpg',
      beforeCaption: 'Intake Clinic — wrapped in a warm towel after rescue',
      afterCaption: 'Week 5 — groomed, confident, and joyful outdoors',
      currentCondition: 'Fully vaccinated, neutered, energetic, and house-ready.',
      adoptionStatus: 'Ready for Forever Home',
      summary:
        'Found wandering disoriented and underweight, Kobe needed only warmth, medical attention, and gentle encouragement to shine again.',
      timeline: [
        {
          phase: 'Found & Comforted',
          date: 'Week 1 (Sample Timeline)',
          detail:
            'Brought to a community clinic after being spotted shivering near a market lane. A warm bath and towel wrap helped him settle on his very first night.'
        },
        {
          phase: 'Nutrition & Coat Recovery',
          date: 'Weeks 2 – 3 (Sample Timeline)',
          detail:
            'Small, frequent high-nutrient meals helped Kobe regain healthy weight while gentle grooming cleared away tangles.'
        },
        {
          phase: 'Enrichment & Joy',
          date: 'Weeks 4 – 5 (Sample Timeline)',
          detail:
            'Kobe discovered squeaky plush toys and began trotting proudly beside volunteers on morning walks.'
        },
        {
          phase: 'Ready for His Family',
          date: 'Present',
          detail:
            'Cleared by veterinarians and deeply affectionate, Kobe is open for adoption inquiries.'
        }
      ]
    },
    {
      id: 'story-nori',
      petId: 'nori',
      petName: 'Nori',
      subtitle: 'From hiding in a garden shed to owning every sunny sill',
      disclaimerLabel: 'Sample Demonstration Story',
      beforeImage: 'assets/images/story-nori-before.jpg',
      afterImage: 'assets/images/pet-nori.jpg',
      beforeCaption: 'Shelter Basket — timid and curled tightly in fleece',
      afterCaption: 'Week 4 — confident, curious, and loving sunbeams',
      currentCondition: 'Spayed, FVRCP vaccinated, litter-trained, indoor-ready.',
      adoptionStatus: 'Ready for Forever Home',
      summary:
        'Rescued quietly from a cluttered shed, young Nori learned that indoor homes mean warm blankets, gentle hands, and safe windowsills.',
      timeline: [
        {
          phase: 'Humane Rescue',
          date: 'Week 1 (Sample Timeline)',
          detail:
            'Found huddled behind terracotta pots in a residential courtyard, Nori was safely guided into a soft carrier.'
        },
        {
          phase: 'Quiet Sanctuary & Vet Check',
          date: 'Weeks 2 – 3 (Sample Timeline)',
          detail:
            'Veterinary checks confirmed she was healthy aside from mild dehydration. Placed in a quiet room, she quickly mastered the litter box.'
        },
        {
          phase: 'Confidence & Purrs',
          date: 'Week 4 (Sample Timeline)',
          detail:
            'One afternoon, Nori stepped onto a sunlit pillow, stretched out, and began purring loudly whenever someone spoke softly to her.'
        },
        {
          phase: 'Seeking a Quiet Indoor Home',
          date: 'Present',
          detail:
            'Nori is ready for an apartment or home with secure netted windows and plenty of gentle affection.'
        }
      ]
    }
  ]
};
