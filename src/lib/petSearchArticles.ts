import type { BlogArticle, BlogCitation } from './blog.ts'

/**
 * Pet-owner search pages (PSA037 to PSA043). Prices here are checked against
 * the catalogue by scripts/check-seo.mjs. No doses, mixing amounts or
 * injection steps for animals belong in this file.
 */

const SAHPRA_PEPTIDES: BlogCitation = {
  authors: 'South African Health Products Regulatory Authority',
  title: 'Peptide Products: Public Information',
  journal: 'SAHPRA',
  year: 2026,
  url: 'https://www.sahpra.org.za/peptide-products-public-information/',
}
const SAHPRA_VET_S21: BlogCitation = {
  authors: 'South African Health Products Regulatory Authority',
  title: 'Guidelines on Access to Unregistered Veterinary Medicines, version 4',
  journal: 'SAHPRA',
  year: 2024,
  url: 'https://www.sahpra.org.za/wp-content/uploads/2022/07/SAHPGL-PEM-VET-01_v4-Guidelines-on-Access-to-Unregistered-Veterinary-Medicines.pdf',
}
const SAHPRA_VET_NOTICE: BlogCitation = {
  authors: 'South African Health Products Regulatory Authority',
  title: 'Communication to stakeholders: access to unregistered veterinary medicines',
  journal: 'SAHPRA',
  year: 2024,
  url: 'https://sahpra.org.za/wp-content/uploads/2024/03/SAHPRA-Communication-to-External-Stakeholders_Requests-to-use-unregistered-veterinary-medicines-under-Section-21-of-Act-101-of-1965.pdf',
}
const BEAGLE_STUDY: BlogCitation = {
  authors: 'He L, Feng D, Guo H, et al.',
  title:
    'Pharmacokinetics, distribution, metabolism, and excretion of body-protective compound 157, a potential drug for treating various wounds, in rats and dogs',
  journal: 'Frontiers in Pharmacology',
  year: 2022,
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9794587/',
}
const BPC_REVIEW: BlogCitation = {
  authors: 'Mateescu DM, Gavrilescu DM, Constantinescu FE, et al.',
  title:
    'BPC-157 as an Investigational Peptide Therapeutic: Biopharmaceutical Challenges, Formulation Strategies, and Translational Development Barriers',
  journal: 'Pharmaceutics',
  year: 2026,
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13210877/',
}
const TB500_REVIEW: BlogCitation = {
  authors: 'McGuire F, Hughes E, Maak T, Cushman DM',
  title:
    'Thymosin Beta-4 and TB-500 in Tissue Healing, Regeneration, and Musculoskeletal Repair: A Scoping Review',
  journal: 'Applied Sciences',
  year: 2026,
  url: 'https://www.mdpi.com/2076-3417/16/12/6202',
}
const POISON_STEPS: BlogCitation = {
  authors: 'Roodepoort Record',
  title: 'Poisoning: what to do, with the Griffon Poison Centre number',
  journal: 'Caxton Local Media',
  year: 2019,
  url: 'https://roodepoortrecord.co.za/2019/10/30/01novrraspoison',
}
const GRIFFON_LISTING: BlogCitation = {
  authors: 'FMC South Africa',
  title: 'Contact us: emergency and poisoning contact, Griffon Poison Information Centre (24 hours)',
  journal: 'FMC',
  year: 2026,
  url: 'https://ag.fmc.com/za/en/contact',
}

const PUBLISHED = '2026-12-27'

/* PSA037 */
const LEGAL: BlogArticle = {
  slug: 'are-peptides-legal-for-pets-south-africa',
  ideaId: 'PSA037',
  title: 'Are Peptides Legal for Pets in South Africa?',
  metaDescription:
    'It depends on the product and what it is sold for. How South African rules treat animal medicines, stock remedies and research vials, and what your vet can apply for.',
  keywords: ['are peptides legal for pets in South Africa', 'peptides for dogs legal', 'SAHPRA veterinary peptides'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 4,
  heroImage: '/hero-dog.webp',
  heroWidth: 1280,
  heroHeight: 1920,
  heroAlt: 'A golden-coated dog looking out over a garden fence',
  heroPosition: '50% 24%',
  category: 'South Africa Guides',
  excerpt:
    'It depends on the product and what it is sold for. Here is where medicines, stock remedies, supplements and research vials each stand.',
  relatedProducts: [],
  releaseDisclaimer: true,
  meaningBox: {
    title: 'What this means for your pet',
    body: 'If you want treatment for your dog or cat, start with a vet. Only a vet can diagnose the problem, choose a registered medicine, or apply for one that is not registered here.',
  },
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      paragraphs: [
        'It depends on the product and what it is sold for. SAHPRA, the medicines regulator, says any product meant to treat, prevent or alter bodily functions must be registered before it can be sold in South Africa.{{cite:1}} It regulates medicines for animals as well as people.{{cite:2}}',
        'Most peptides sold online are not registered medicines. None of the peptide vials in our shop is registered as a veterinary medicine.',
      ],
    },
    {
      id: 'four-groups',
      heading: 'Four kinds of product that get mixed up',
      paragraphs: ['The word “peptide” describes a type of molecule. It does not tell you the legal status.'],
      table: {
        headers: ['Product', 'What it means for a pet owner'],
        rows: [
          ['Registered animal medicine', 'SAHPRA has assessed it. Your vet can tell you whether one exists for the problem.'],
          ['Stock remedy', 'Used to prevent or treat conditions in animals, and registered under a separate law, Act 36 of 1947.{{cite:3}}'],
          ['Unregistered medicine for one animal', 'Your vet can ask SAHPRA for permission under Section 21.{{cite:2}}'],
          ['Research vial', 'Not a registered medicine. The label says what the seller supplies it for. It is not an approval.'],
        ],
      },
    },
    {
      id: 'named',
      heading: 'Which peptides does SAHPRA name?',
      paragraphs: [
        'SAHPRA’s public page lists BPC-157, TB-500, Melanotan II, CJC-1295, ipamorelin, PT-141, AOD-9604, Selank and Semax as examples of illegally marketed peptides.{{cite:1}} The page is written for people and does not discuss pets separately.',
        'We sell BPC-157, and a blend of BPC-157 and TB-500, as sealed research vials. We say so here because you should know it before you order. Read [what the dog research shows](/blog/bpc-157-south-africa) as well.',
      ],
    },
    {
      id: 'section-21',
      heading: 'What your vet can do that you cannot',
      paragraphs: [
        'When registered options have failed, been ruled out or are not available, the vet responsible for your pet can apply to SAHPRA to use an unregistered medicine for that animal.{{cite:2}} In a March 2024 notice, SAHPRA said complete applications would be processed within 3 working days.{{cite:4}}',
        'Buying a vial online does not give you that permission, and neither does a prescription on its own.',
      ],
    },
    {
      id: 'check',
      heading: 'How to check a product before you pay',
      paragraphs: [],
      steps: [
        'Ask the seller whether the exact product is registered in South Africa, and for the registration number.',
        'Check that number with SAHPRA or your vet.',
        'Read the claim. A promise to heal or cure your pet means it is being sold as a medicine.',
        'Use our [checklist for pet peptide sellers](/blog/check-pet-peptide-seller-south-africa) for the lab report, price and delivery.',
      ],
    },
    {
      id: 'where-we-stand',
      heading: 'Where Peptides4Pets stands',
      paragraphs: [
        'Our peptide vials are sold as research material, and each product page states what has and has not been studied in animals. [Mobility Collagen](/product/mobility-collagen) is different: it is a nutritional supplement, not a medicine.',
        'Not sure what is behind a change in your dog? Our [dog owner guide](/dog-owners) lists the signs worth raising with a vet.',
      ],
    },
  ],
  faq: [
    { q: 'Is BPC-157 legal for dogs in South Africa?', a: 'It is not a registered medicine, and SAHPRA names it among its examples of illegally marketed peptides. A vet can apply to SAHPRA to use an unregistered medicine for a specific animal.' },
    { q: 'Does “research use only” mean a peptide is approved for pets?', a: 'No. The label says what the seller supplies the product for. It is not a registration or an approval.' },
    { q: 'Can my vet prescribe peptides?', a: 'Your vet can prescribe registered medicines. For an unregistered one, the vet applies to SAHPRA under Section 21.' },
    { q: 'Who do I ask about a specific product?', a: 'Ask your vet or SAHPRA’s Veterinary Medicines Unit. For a legal opinion, ask a lawyer. This page is general information.' },
  ],
  citations: [
    SAHPRA_PEPTIDES,
    SAHPRA_VET_S21,
    {
      authors: 'South African Government',
      title: 'Register a stock remedy',
      journal: 'gov.za',
      year: 2026,
      url: 'https://www.gov.za/services/fertilizers-farm-feeds-agricultural-remedies/register-stock-remedy',
    },
    SAHPRA_VET_NOTICE,
  ],
}

/* PSA038: replaces the earlier article at this address */
const BPC157_DOGS_SA: BlogArticle = {
  slug: 'bpc-157-south-africa',
  ideaId: 'PSA038',
  title: 'BPC-157 for Dogs in South Africa: Evidence, Status and Price',
  metaDescription:
    'BPC-157 has been studied in beagles, but no trial we found shows it heals injured pet dogs. What is known, its status in South Africa, the price and what to ask your vet.',
  keywords: ['BPC-157 for dogs South Africa', 'BPC-157 South Africa', 'BPC-157 dogs', 'peptides for dogs South Africa'],
  publishDate: '2026-07-25',
  modifiedDate: PUBLISHED,
  readMinutes: 4,
  heroImage: '/dog-portrait-2.png',
  heroWidth: 500,
  heroHeight: 750,
  heroAlt: 'Two dogs playing in the sea at sunset',
  heroPosition: '50% 40%',
  category: 'South Africa Guides',
  excerpt:
    'Your dog is limping and someone has recommended BPC-157. Here is what has been tested in dogs, what has not, and what to do first.',
  relatedProducts: [],
  orderProduct: 'bpc-157',
  releaseDisclaimer: true,
  meaningBox: {
    title: 'What this means for your dog',
    body: 'The dog research shows how BPC-157 moves through a dog’s body. It does not show that BPC-157 heals a sore joint, a torn ligament or a bad stomach. A limp or stomach trouble needs a diagnosis first.',
  },
  sections: [
    {
      id: 'short-answer',
      heading: 'Does BPC-157 work for dogs?',
      paragraphs: [
        'Nobody has shown that yet. BPC-157 has been studied in healthy laboratory beagles, but we found no controlled trial showing that it heals an injury or illness in pet dogs.',
        'You can buy it in South Africa as a research vial. It is not a registered animal medicine, and there is no approved dose for dogs.',
      ],
    },
    {
      id: 'dog-research',
      heading: 'What was tested in dogs',
      paragraphs: [
        'In 2022, researchers gave BPC-157 to beagles and measured how much reached the blood and how quickly it cleared. After injection into muscle, 45% to 51% reached the blood, and half was gone in under 30 minutes. The researchers saw no visible signs of toxicity.{{cite:1}}',
        'That answers “what happens to it in a dog?” It does not answer “will it help my dog?” The study did not treat injured pets or follow them over the long term.',
      ],
    },
    {
      id: 'wider-research',
      heading: 'Why people think it might help',
      paragraphs: [
        'In rat studies, BPC-157 affected the way tendon cells grow and move.{{cite:2}} That is a reason to study it further. A 2026 review noted that BPC-157 still has no approved formulation, no validated dose and no completed Phase II clinical trial.{{cite:3}}',
        'Recovery videos can be moving, but rest, surgery and other medicine may explain the change. We cover this in [what dog recovery videos can and cannot tell you](/blog/bpc-157-dog-recovery-videos-south-africa).',
      ],
    },
    {
      id: 'status',
      heading: 'Is BPC-157 approved for dogs here?',
      paragraphs: [
        'No. SAHPRA lists BPC-157 among its examples of illegally marketed peptides.{{cite:4}} If a vet believes an unregistered medicine is justified for a particular animal, the vet can apply to SAHPRA to use it.{{cite:5}} Our guide to [pet peptides and the law](/blog/are-peptides-legal-for-pets-south-africa) explains how that works.',
      ],
    },
    {
      id: 'vet-first',
      heading: 'What to ask your vet first',
      paragraphs: ['Take a short video of the limp and a list of everything your dog already gets. Then ask:'],
      steps: [
        'What is causing the pain, limp or stomach trouble?',
        'Which registered treatments suit my dog’s age, weight and other conditions?',
        'Would rest, rehabilitation or weight loss help?',
        'Is there any reason BPC-157 would be a bad idea for my dog, such as a history of cancer or other medicine?',
        'When should we check progress, and what would make us change the plan?',
      ],
    },
    {
      id: 'price',
      heading: 'What does it cost?',
      paragraphs: [
        'Our [BPC-157 vial](/product/bpc-157) is R895. The [price page](/blog/bpc-157-for-dogs-price-south-africa) shows the delivered price and what to compare between sellers. For signs that should not wait, see the [dog owner guide](/dog-owners).',
      ],
    },
  ],
  faq: [
    { q: 'Is BPC-157 safe for dogs?', a: 'Researchers saw no visible signs of toxicity in a small beagle study, but it did not cover long-term use, sick dogs or puppies. Ask a vet who knows your dog’s history.' },
    { q: 'What is the BPC-157 dose for dogs?', a: 'There is no approved dose for dogs, so we do not give one. A dose used in a laboratory study is not a treatment plan for a pet.' },
    { q: 'Can I give my own BPC-157 to my dog?', a: 'Do not share your products with a pet. Call your vet if your dog has already been given some, and take the label with you.' },
    { q: 'How much is BPC-157 in South Africa?', a: 'Our research vial is R895. Delivery is R89, or free on orders from R1,500.' },
  ],
  citations: [
    BEAGLE_STUDY,
    {
      authors: 'Chang CH, Tsai WC, Lin MS, Hsu YH, Pang JH',
      title:
        'The promoting effect of pentadecapeptide BPC 157 on tendon healing involves tendon outgrowth, cell survival, and cell migration',
      journal: 'Journal of Applied Physiology',
      year: 2011,
      url: 'https://pubmed.ncbi.nlm.nih.gov/21030672/',
    },
    BPC_REVIEW,
    SAHPRA_PEPTIDES,
    SAHPRA_VET_S21,
  ],
}

/* PSA039 */
const SELLER_CHECK: BlogArticle = {
  slug: 'check-pet-peptide-seller-south-africa',
  ideaId: 'PSA039',
  title: 'How to Check a Pet Peptide Seller in South Africa',
  metaDescription:
    'Seven checks before you pay for a pet peptide online: contents, price, lab report, claims, status, contact details and delivery. Includes our own answers.',
  keywords: ['pet peptide seller South Africa', 'buy peptides for dogs South Africa', 'peptides for pets South Africa'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 4,
  heroImage: '/hero-owner-dog.webp',
  heroWidth: 1536,
  heroHeight: 967,
  heroAlt: 'A smiling owner hugging a Labrador',
  category: 'South Africa Guides',
  excerpt: 'Seven checks that take ten minutes, plus how we score on each one, including the ones we have not finished.',
  relatedProducts: [],
  releaseDisclaimer: true,
  meaningBox: {
    title: 'The one that matters most',
    body: 'Walk away from any seller who promises to heal your pet or gives you a dose over chat. They have not examined your animal, and a wrong amount can cause harm.',
  },
  sections: [
    {
      id: 'why',
      heading: 'Why check first?',
      paragraphs: [
        'You cannot see what is in a vial by looking at it. SAHPRA warns that unregistered peptide products may be counterfeit or contaminated.{{cite:1}} These checks cannot make a product a registered medicine, but they will rule out many poor sellers.',
      ],
    },
    {
      id: 'seven-checks',
      heading: 'Seven checks before you pay',
      paragraphs: [],
      steps: [
        'Contents: does the listing name the exact peptide and the milligrams in the vial?',
        'Price: is it in rand, with the delivery cost shown before you pay?',
        'Lab report: is there one for this product, with a lab name, a date and a batch number that matches the vial?',
        'Claims: does the seller separate studies in dogs from studies in rats or people?',
        'Status: does the seller say plainly that the product is not a registered animal medicine?',
        'Contact: can you reach a person before you order, and are the returns terms published?',
        'Delivery: does the parcel come from within South Africa, or could it be held at customs?',
      ],
    },
    {
      id: 'lab-report',
      heading: 'How to read a lab report',
      paragraphs: [
        'Match the batch number on the report to the one on the vial. If they differ, the report describes a different batch. Then contact the lab, using details from its own website, and ask whether the report is genuine.',
        'A purity figure tells you how much of the tested sample was the named peptide. It does not tell you that the product is sterile, that it works or that it is safe for your dog.',
      ],
    },
    {
      id: 'our-answers',
      heading: 'How we answer the same checks',
      paragraphs: ['Checked on 27 December 2026.'],
      table: {
        headers: ['Check', 'Peptides4Pets'],
        rows: [
          ['Contents', 'Each product page names the peptide. The product photos show 10 mg on the BPC-157 and Recovery Blend labels.'],
          ['Price', 'In rand on every product page. Delivery is R89, or free from R1,500.'],
          ['Lab report', 'Not finished. The certificates on our [verify page](/verify) are marked as samples and do not describe the vial you would receive. Ask us for the current report before you pay.'],
          ['Claims', 'Each product page separates studies in dogs from studies in other animals.'],
          ['Status', 'Our peptide vials are not registered animal medicines.'],
          ['Contact', 'WhatsApp and email, with a published [returns policy](/returns).'],
          ['Delivery', 'Orders are sent from within South Africa, and we deliver nationwide.'],
        ],
      },
    },
    {
      id: 'next',
      heading: 'Your next step',
      paragraphs: [
        'Write down the problem you want to solve and take it to your vet before you compare sellers. The [dog owner guide](/dog-owners) helps you prepare. If you are buying for research, compare our [BPC-157 vial](/product/bpc-157) and [Recovery Blend](/product/recovery-blend) against the same seven checks.',
      ],
    },
  ],
  faq: [
    { q: 'Where can I buy peptides for dogs in South Africa?', a: 'Several online stores sell them, including ours. None of our peptide vials is a registered animal medicine, so speak to your vet about treatment first.' },
    { q: 'Does a certificate prove a pet peptide is safe?', a: 'No. It reports the tests done on one sample. It does not show that the product works or is safe for an animal.' },
    { q: 'Do you deliver outside Cape Town?', a: 'Yes. We deliver nationwide, and orders are sent from within South Africa.' },
    { q: 'What is the clearest warning sign?', a: 'A promise to cure your pet, or a dose from someone who has not examined it.' },
  ],
  citations: [SAHPRA_PEPTIDES],
}

/* PSA040 */
const VIAL_STORAGE: BlogArticle = {
  slug: 'pet-peptide-vial-storage-vet-questions',
  ideaId: 'PSA040',
  title: 'Pet Peptide Vials: What Is Inside, Storage and Vet Questions',
  metaDescription:
    'What a peptide vial for pets contains, how to keep it safely away from animals and children, and what to ask your vet. We do not give mixing amounts, and here is why.',
  keywords: ['pet peptide vial storage', 'peptide powder for dogs', 'BAC water for dogs peptides'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 4,
  heroImage: '/blog/images/pet-peptide-evidence-1200x675.webp',
  heroWidth: 1200,
  heroHeight: 675,
  heroAlt: 'Illustration of a dog and cat beside research papers',
  category: 'Practical Guides',
  excerpt: 'A small vial of dry powder raises big questions. Here is what it is, where to keep it and who should answer the rest.',
  relatedProducts: [],
  releaseDisclaimer: true,
  meaningBox: {
    title: 'Why we do not give mixing amounts',
    body: 'The amount of liquid decides how strong the mixture is. For an animal, a mistake can mean many times the intended amount, and these peptides have no approved dose for pets. That decision belongs to a vet who has examined your animal.',
  },
  sections: [
    {
      id: 'inside',
      heading: 'What comes in the vial?',
      paragraphs: [
        'A sealed glass vial with a small amount of dry powder. It can look like a thin film or a loose cake, and it may seem almost empty. That is normal for a few milligrams of freeze-dried peptide.',
        'The vial does not include liquid, syringes or instructions for use in an animal. It is sold as research material.',
      ],
    },
    {
      id: 'bac-water',
      heading: 'Do you need BAC water for a dog?',
      paragraphs: [
        'We cannot answer that for your dog. BAC water is sterile water with a small amount of preservative, used to dissolve powders in a laboratory or clinic. Whether anything should be mixed for an animal, with what and how much, is a question for your vet.',
        'Calculators and guides written for people do not fix this. They do not account for your pet’s species, weight, illness or other medicine.',
      ],
    },
    {
      id: 'storage',
      heading: 'How to store a sealed vial',
      paragraphs: ['Follow the label on the product you receive first. Beyond that:'],
      steps: [
        'Keep the vial sealed, dry and out of direct light.',
        'Keep it in its box so that the name and batch number stay with it.',
        'Put it in a closed container that a pet cannot chew open, out of reach of children.',
        'Keep it apart from your pet’s own medicine, especially insulin. Pet Poison Helpline has reported cases of diabetic pets being given a person’s injection by mistake.{{cite:1}}',
        'Do not use a vial that arrives cracked, wet or with a loose cap. Photograph it and contact us.',
      ],
    },
    {
      id: 'liquid',
      heading: 'Why dry powder and liquid are different',
      paragraphs: [
        'Peptides are often unstable once they are dissolved in water, which is one reason they are supplied dry.{{cite:2}} A storage time quoted for a dry vial does not apply after liquid has been added.',
      ],
    },
    {
      id: 'vet-questions',
      heading: 'What to ask your vet',
      paragraphs: ['Take the vial or a clear photo of the label. Ask:'],
      steps: [
        'What is the diagnosis, and is there a registered medicine for it?',
        'Has this peptide been tested in my pet’s species for this problem?',
        'Could it clash with my pet’s medicine, or with a condition such as diabetes, cancer or pregnancy?',
        'If you think an unregistered medicine is justified, would you apply to SAHPRA to use it?{{cite:3}}',
        'What side effects should I watch for, and what is your after-hours number?',
      ],
    },
    {
      id: 'accident',
      heading: 'If your pet chews a vial',
      paragraphs: [
        'Call your vet or the nearest emergency animal hospital straight away, and check your pet’s mouth for glass only if it is safe to do so. Do not make your pet vomit. The Griffon Poison Information Centre lists a 24-hour number, 082 446 8946.{{cite:4}}{{cite:5}}',
      ],
    },
    {
      id: 'next',
      heading: 'Compare before you order',
      paragraphs: [
        'See the [BPC-157 vial](/product/bpc-157), or prepare for the vet visit with our [dog owner guide](/dog-owners).',
      ],
    },
  ],
  faq: [
    { q: 'How much BAC water do I use for my dog?', a: 'We do not give mixing amounts for animals. A mistake can multiply the amount your dog receives. Ask your vet.' },
    { q: 'Why does the vial look empty?', a: 'A few milligrams of freeze-dried powder can be a thin film at the bottom of the glass. If the seal is broken, do not use it and contact us.' },
    { q: 'Can I store it with my dog’s medicine?', a: 'Keep them apart. Pets have been given a person’s injection by mistake when both were kept together.' },
    { q: 'Does the vial come with a dosing guide?', a: 'No. It is research material, and there is no approved dose for pets.' },
  ],
  citations: [
    {
      authors: 'Pet Poison Helpline',
      title: 'Are Pets Being Poisoned with Ozempic?',
      journal: 'Pet Poison Helpline',
      year: 2025,
      url: 'https://www.petpoisonhelpline.com/toxintails/are-pets-being-poisoned-with-ozempic',
    },
    {
      authors: 'Nugrahadi PP, Hinrichs WLJ, Frijlink HW, et al.',
      title: 'Designing Formulation Strategies for Enhanced Stability of Therapeutic Peptides in Aqueous Solutions: A Review',
      journal: 'Pharmaceutics',
      year: 2023,
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10056213/',
    },
    SAHPRA_VET_S21,
    POISON_STEPS,
    GRIFFON_LISTING,
  ],
}

/* PSA041 */
const GLP1_PETS: BlogArticle = {
  slug: 'retatrutide-tirzepatide-dogs-cats',
  ideaId: 'PSA041',
  title: 'Can Dogs or Cats Have Retatrutide or Tirzepatide?',
  metaDescription:
    'No, do not give either to a dog or cat. What is known about these weight-loss drugs in pets, what to do if your pet gets into a vial or pen, and safer ways to help.',
  keywords: ['retatrutide for dogs', 'tirzepatide for dogs', 'tirzepatide for cats', 'dog ate weight loss injection'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 4,
  heroImage: '/cat-portrait-1.png',
  heroWidth: 500,
  heroHeight: 750,
  heroAlt: 'A ginger cat sitting by a window',
  category: 'Pet Safety',
  excerpt: 'No. We do not sell either for pets. If your pet has already had some, start with the emergency steps.',
  relatedProducts: [],
  releaseDisclaimer: true,
  meaningBox: {
    title: 'If your pet is diabetic',
    body: 'Treat any mix-up as urgent. Two diabetic pets given semaglutide, a related drug, instead of insulin needed hospital care for low blood sugar. Both recovered.',
  },
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer: no',
      paragraphs: [
        'Do not give retatrutide or tirzepatide to a dog or cat. Tirzepatide was developed for people. Retatrutide is still being tested in people. We found no approval of either for pets, and we do not sell them for pets.',
        'If your pet has already chewed a vial or pen, or been injected by mistake, go to the steps below now.',
      ],
    },
    {
      id: 'emergency',
      heading: 'What to do if your pet gets into a vial or pen',
      paragraphs: [],
      steps: [
        'Move your pet away and pick up the vial, pen, needle and any glass.',
        'Call your vet or the nearest emergency animal hospital straight away, even if your pet looks well.',
        'If you cannot reach a vet, call the Griffon Poison Information Centre, listed as 24 hours, on 082 446 8946.{{cite:1}}{{cite:2}}',
        'Say what the product was, how much is missing, when it happened, your pet’s weight and whether your pet is diabetic.',
        'Do not make your pet vomit, and do not give food, medicine or home remedies unless the vet tells you to.',
        'Take the packaging with you.',
      ],
    },
    {
      id: 'signs',
      heading: 'What signs might you see?',
      paragraphs: [
        'Most of what is known comes from semaglutide, a related drug. Pet Poison Helpline says a single exposure most often causes stomach upset. In its reports of repeated exposure, a dog was vomiting and lethargic, and a cat was almost comatose with very low blood sugar. Both pets were diabetic.{{cite:3}}',
        'Collapse, seizures, severe weakness or repeated vomiting is an emergency. Do not wait to see whether it passes.',
      ],
    },
    {
      id: 'research',
      heading: 'Are weight-loss drugs being tested in pets?',
      paragraphs: [
        'Yes, but different ones. In 2026, researchers reported a 12-week study of three experimental drugs from the same broad family in 16 healthy male cats. One reduced how much the cats ate. None of the three was approved for animals.{{cite:4}}',
        'A 2024 veterinary review said drugs such as tirzepatide might one day be useful in pets, but that studies of their safety and effect in companion animals were still needed.{{cite:5}}',
      ],
    },
    {
      id: 'safer',
      heading: 'A safer way to help an overweight pet',
      paragraphs: [],
      steps: [
        'Ask your vet to check for illness and set a target weight.',
        'Measure every meal and count treats as food.',
        'Add exercise gradually, especially for an older or stiff dog.',
        'For a cat, follow a vet’s plan. Do not cut its food sharply on your own.',
        'Weigh your pet regularly and take the record to the next visit.',
      ],
    },
    {
      id: 'prevent',
      heading: 'Prevent a mix-up at home',
      paragraphs: [
        'Keep your own injections in a closed container, apart from your pet’s insulin, and show any pet sitter which is which. Our [vial storage guide](/blog/pet-peptide-vial-storage-vet-questions) has more. If your dog is slowing down as well as gaining weight, the [dog owner guide](/dog-owners) lists signs to raise with your vet.',
      ],
    },
  ],
  faq: [
    { q: 'Can I give my dog a small amount of tirzepatide?', a: 'No. It is not approved for dogs, and no safe amount has been established. Ask your vet for a weight plan.' },
    { q: 'Can cats have retatrutide?', a: 'No. Retatrutide is still being tested in people, and we found no approval for cats.' },
    { q: 'My dog licked a leaking pen. What now?', a: 'Call your vet straight away and say how much is missing. Do not make your dog vomit.' },
    { q: 'Do you sell weight-loss peptides for pets?', a: 'No.' },
  ],
  citations: [
    POISON_STEPS,
    GRIFFON_LISTING,
    {
      authors: 'Pet Poison Helpline',
      title: 'Are Pets Being Poisoned with Ozempic?',
      journal: 'Pet Poison Helpline',
      year: 2025,
      url: 'https://www.petpoisonhelpline.com/toxintails/are-pets-being-poisoned-with-ozempic',
    },
    {
      authors: 'Coppock Crossley K',
      title: 'Investigational drug shows promise for treating feline obesity',
      journal: 'dvm360',
      year: 2026,
      url: 'https://www.dvm360.com/view/investigational-drug-shows-promise-for-treating-feline-obesity',
    },
    {
      authors: 'Zomer HD, Cooke PS',
      title: 'Advances in Drug Treatments for Companion Animal Obesity',
      journal: 'Biology',
      year: 2024,
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11117622/',
    },
  ],
}

/* PSA042 */
const BPC_PRICE: BlogArticle = {
  slug: 'bpc-157-for-dogs-price-south-africa',
  ideaId: 'PSA042',
  title: 'BPC-157 for Dogs: Price in South Africa',
  metaDescription:
    'Our BPC-157 research vial is R895, plus R89 delivery or free delivery from R1,500. See the delivered price, what is not included and what to check with your vet first.',
  keywords: ['BPC-157 for dogs price', 'BPC-157 price South Africa', 'BPC-157 for dogs South Africa'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 3,
  heroImage: '/dog-portrait-1.png',
  heroWidth: 500,
  heroHeight: 333,
  heroAlt: 'A large dog resting its head on a stone floor',
  category: 'Prices',
  excerpt: 'R895 a vial, or R984 delivered. Here is what that covers and what to compare.',
  relatedProducts: [],
  orderProduct: 'bpc-157',
  releaseDisclaimer: true,
  meaningBox: {
    title: 'Before you spend R895',
    body: 'If your dog is limping or in pain, put the money towards a vet visit first. BPC-157 has not been shown to heal injuries in pet dogs, and it has no approved dose for them.',
  },
  sections: [
    {
      id: 'price',
      heading: 'What does BPC-157 cost?',
      paragraphs: ['Our BPC-157 research vial costs R895. This is what you would pay in total:'],
      table: {
        headers: ['Order', 'Products', 'Delivery', 'Total'],
        rows: [
          ['1 vial', 'R895', 'R89', 'R984'],
          ['2 vials', 'R1,790', 'Free', 'R1,790'],
        ],
      },
    },
    {
      id: 'included',
      heading: 'What do you get for the price?',
      paragraphs: [
        'One sealed vial of freeze-dried BPC-157 powder. The label in our product photo shows 10 mg, which works out at R89.50 a milligram. The order is sent from within South Africa.',
        'It does not include liquid, syringes, a dosing guide or a vet consultation. See [what is inside a vial](/blog/pet-peptide-vial-storage-vet-questions).',
      ],
    },
    {
      id: 'compare',
      heading: 'How to compare prices fairly',
      paragraphs: [],
      steps: [
        'Divide the price by the milligrams in the vial. A cheaper vial with less in it can cost more.',
        'Add delivery, and customs charges if it comes from overseas.',
        'Check whether you are looking at a single peptide or a blend.',
        'Ask each seller, including us, for the current lab report for that product.',
        'Do not compare a powder vial with a pet chew or drops by price alone. They are different products.',
      ],
    },
    {
      id: 'worth-it',
      heading: 'What has been shown in dogs?',
      paragraphs: [
        'A 2022 study measured how BPC-157 moves through the bodies of beagles.{{cite:1}} It did not test whether the peptide heals an injury. SAHPRA also lists BPC-157 among its examples of illegally marketed peptides, so it is not a registered medicine for your dog.{{cite:2}}',
        'Our article on [BPC-157 for dogs](/blog/bpc-157-south-africa) explains the research and the questions to take to your vet. The [dog owner guide](/dog-owners) covers signs that should not wait.',
      ],
    },
    {
      id: 'order',
      heading: 'How to order',
      paragraphs: [
        'Open the [BPC-157 product page](/product/bpc-157), add the vial and pay by EFT using the order reference you are given. We prepare the order once the payment has been matched. If you also want TB-500, compare the [Recovery Blend price](/blog/recovery-blend-dogs-price-south-africa).',
      ],
    },
  ],
  faq: [
    { q: 'How much is BPC-157 for dogs in South Africa?', a: 'Our research vial is R895. With R89 delivery, one vial comes to R984.' },
    { q: 'Is delivery free?', a: 'Delivery is free when the products in your order come to R1,500 or more. Below that it is R89.' },
    { q: 'How long will one vial last my dog?', a: 'We cannot say, because there is no approved dose for dogs. Ask your vet before you buy.' },
    { q: 'Is there a lab report?', a: 'The certificates on our site are marked as samples. Ask us for the current report before you pay.' },
  ],
  citations: [BEAGLE_STUDY, SAHPRA_PEPTIDES],
}

/* PSA043 */
const RECOVERY_PRICE: BlogArticle = {
  slug: 'recovery-blend-dogs-price-south-africa',
  ideaId: 'PSA043',
  title: 'Recovery Blend (BPC-157 + TB-500): Price in South Africa',
  metaDescription:
    'Our BPC-157 and TB-500 Recovery Blend is R1,195 a vial, or R1,284 delivered. How it compares with BPC-157 alone, and what has been tested in dogs.',
  keywords: ['BPC-157 TB-500 for dogs price', 'TB-500 for dogs South Africa', 'Recovery Blend price'],
  publishDate: PUBLISHED,
  modifiedDate: PUBLISHED,
  readMinutes: 3,
  heroImage: '/dog-owners-senior-walk-v1.webp',
  heroWidth: 1600,
  heroHeight: 1066,
  heroAlt: 'A senior dog walking with its owner in a garden',
  category: 'Prices',
  excerpt: 'R1,195 a vial, which is R300 more than BPC-157 alone. Here is what the extra peptide adds, and what it does not.',
  relatedProducts: [],
  orderProduct: 'recovery-blend',
  releaseDisclaimer: true,
  meaningBox: {
    title: 'What this means for your dog',
    body: 'Two peptides do not mean twice the proof. We found no trial of this blend in dogs. If your dog is recovering from surgery or an injury, follow your vet’s plan.',
  },
  sections: [
    {
      id: 'price',
      heading: 'What does the Recovery Blend cost?',
      paragraphs: ['One vial costs R1,195. Here is the delivered price, next to BPC-157 alone:'],
      table: {
        headers: ['Vial', 'Price', 'Delivery', 'Total'],
        rows: [
          ['Recovery Blend', 'R1,195', 'R89', 'R1,284'],
          ['BPC-157 alone', 'R895', 'R89', 'R984'],
        ],
      },
    },
    {
      id: 'inside',
      heading: 'What is in the vial?',
      paragraphs: [
        'Freeze-dried BPC-157 and TB-500 in one sealed vial. The label in our product photo shows 10 mg. The listing does not say how that is split between the two peptides, so ask us before you order if you need the exact amounts.',
        'It does not include liquid, syringes or a dosing guide.',
      ],
    },
    {
      id: 'evidence',
      heading: 'What has been tested in dogs?',
      paragraphs: [],
      table: {
        headers: ['Peptide', 'What we found'],
        rows: [
          ['BPC-157', 'A 2022 study measured how it moves through a beagle’s body. It did not test healing.{{cite:1}}'],
          ['TB-500', 'A 2026 review found that most of the research was on a related molecule, thymosin beta-4, and not on TB-500 itself.{{cite:2}} We found no trial in pet dogs.'],
          ['The blend', 'We found no trial in dogs.'],
        ],
      },
    },
    {
      id: 'status',
      heading: 'Is it approved for pets?',
      paragraphs: [
        'No. SAHPRA names both BPC-157 and TB-500 among its examples of illegally marketed peptides.{{cite:3}} Read [how the rules work for pets](/blog/are-peptides-legal-for-pets-south-africa).',
      ],
    },
    {
      id: 'which',
      heading: 'Blend or BPC-157 alone?',
      paragraphs: [
        'There is no dog study showing that the blend does more, so the extra R300 buys a second peptide, not a proven better result. For research on one peptide at a time, the [BPC-157 vial](/product/bpc-157) is simpler and costs less.',
        'If you need both peptides in one vial, choose the [Recovery Blend](/product/recovery-blend). You pay by EFT, and orders are sent from within South Africa.',
      ],
    },
    {
      id: 'vet',
      heading: 'If your dog is recovering now',
      paragraphs: [
        'Ask your vet about pain control, rest, rehabilitation and weight before adding anything. Our [dog owner guide](/dog-owners) helps you prepare for the visit.',
      ],
    },
  ],
  faq: [
    { q: 'How much is the Recovery Blend?', a: 'R1,195 a vial. With R89 delivery, one vial comes to R1,284. Delivery is free on orders from R1,500.' },
    { q: 'Is TB-500 proven for dogs?', a: 'No. We found no trial of TB-500 in pet dogs.' },
    { q: 'What dose do I give my dog?', a: 'There is no approved dose for dogs, so we do not give one. Speak to your vet.' },
    { q: 'Is there a lab report for the blend?', a: 'The certificates on our site are marked as samples. Ask us for the current report before you pay.' },
  ],
  citations: [BEAGLE_STUDY, TB500_REVIEW, SAHPRA_PEPTIDES],
}

export const petSearchArticles: BlogArticle[] = [
  BPC157_DOGS_SA,
  BPC_PRICE,
  RECOVERY_PRICE,
  LEGAL,
  SELLER_CHECK,
  VIAL_STORAGE,
  GLP1_PETS,
]
