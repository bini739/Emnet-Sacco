export type Language = 'en' | 'am';

export type ProgramCategory = 'all' | 'personal' | 'women_youth' | 'business_mobility' | 'interest_free';

export interface SaccoProgram {
  id: string;
  index: string;
  category: Exclude<ProgramCategory, 'all'>;
  name: { en: string; am: string };
  summary: { en: string; am: string };
  minSavingPct: number;
  loanMultiplier: number;
  interestNote: { en: string; am: string };
  minMonthlyEtb: number;
  featured?: boolean;
}

export interface BranchInfo {
  id: string;
  name: { en: string; am: string };
  address: { en: string; am: string };
  landmark: { en: string; am: string };
  hours: { en: string; am: string };
  phones: string[];
}

export const SACCO_PROGRAMS: SaccoProgram[] = [
  {
    id: 'regular-savings',
    index: '01',
    category: 'personal',
    name: {
      en: 'Emnet Regular Savings',
      am: 'እምነት መደበኛ ቁጠባ',
    },
    summary: {
      en: 'Core cooperative passbook account that builds steady savings discipline and unlocks up to 4x loan access once your 25% threshold is met.',
      am: 'ቋሚ የቁጠባ ልምድን የሚገነባ እና 25% በመቆጠብ እስከ 4 እጥፍ የብድር አገልግሎት የሚያስገኝ መደበኛ የአባልነት ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Annual cooperative dividend + interest', am: 'ዓመታዊ የትርፍ ድርሻ እና ወለድ' },
    minMonthlyEtb: 500,
    featured: true,
  },
  {
    id: 'voluntary-movable',
    index: '02',
    category: 'personal',
    name: {
      en: 'Voluntary & Movable Savings',
      am: 'የፍላጎት እና ተንቀሳቃሽ ቁጠባ',
    },
    summary: {
      en: 'Flexible deposits and withdrawals designed for daily traders, households, and active members managing cash flow without lock-ins.',
      am: 'ለዕለታዊ ነጋዴዎች እና ቤተሰቦች ያለ ገደብ በፈለጉት ጊዜ ገቢ እና ወጪ ለማድረግ የተዘጋጀ ተንቀሳቃሽ የቁጠባ ሂሳብ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'On-demand liquidity', am: 'በማንኛውም ጊዜ ተንቀሳቃሽ' },
    minMonthlyEtb: 300,
  },
  {
    id: 'etege-women',
    index: '03',
    category: 'women_youth',
    name: {
      en: "Etege Women's Savings",
      am: 'እቴጌ የሴቶች ቁጠባ',
    },
    summary: {
      en: 'Dedicated savings and enterprise capital tailored for women entrepreneurs, market merchants, and household leaders.',
      am: 'ለሴት ስራ ፈጣሪዎች፣ ነጋዴዎች እና የቤተሰብ መሪዎች በተለይ የተዘጋጀ የቁጠባ እና የካፒታል ብድር አገልግሎት።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Priority micro-business credit', am: 'ቅድሚያ የሚሰጠው የሴቶች ብድር' },
    minMonthlyEtb: 500,
  },
  {
    id: 'birtat-loan',
    index: '04',
    category: 'business_mobility',
    name: {
      en: 'Birtat Loan-Linked Savings',
      am: 'ብርታት የብድር ቁጠባ',
    },
    summary: {
      en: 'Structured pre-loan accumulation plan engineered for merchants and growing enterprises scaling inventory or working capital.',
      am: 'ንግዳቸውን ለማስፋፋት ለሚፈልጉ ነጋዴዎች በ25% ቁጠባ ፈጣን የስራ ማስኬጃ ብድር የሚያስገኝ የብድር ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Fast-track 4x working capital', am: 'ፈጣን 4 እጥፍ የስራ ካፒታል' },
    minMonthlyEtb: 1500,
    featured: true,
  },
  {
    id: 'interest-free',
    index: '05',
    category: 'interest_free',
    name: {
      en: 'Interest-Free Savings',
      am: 'ከወለድ ነፃ ቁጠባ',
    },
    summary: {
      en: 'Ethical, zero-interest cooperative saving and financing window managed in dedicated accounts for members seeking non-interest banking.',
      am: 'ከወለድ ነፃ የቁጠባ እና የብድር አገልግሎት ለሚፈልጉ አባላት በተለየ አሰራር የሚቀርብ ሙሉ በሙሉ ከወለድ ነፃ አገልግሎት።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: '0% Interest · Ethical Cooperative', am: '0% ወለድ · ከወለድ ነፃ አሰራር' },
    minMonthlyEtb: 500,
  },
  {
    id: 'motorcycle-driver',
    index: '06',
    category: 'business_mobility',
    name: {
      en: 'Motorcycle & Driver Savings',
      am: 'የሞተር ሳይክል እና የሹፌር ቁጠባ',
    },
    summary: {
      en: 'Asset-backed savings pathway helping transport operators and drivers finance motorcycles, three-wheelers, and mobility livelihoods.',
      am: 'ለሞተር ሳይክል እና ተንቀሳቃሽ ሹፌሮች የራሳቸውን ተሽከርካሪ እና የስራ መሳሪያ እንዲያፈሩ የተዘጋጀ ልዩ ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Asset & mobility financing', am: 'የተሽከርካሪ እና የስራ መሳሪያ ብድር' },
    minMonthlyEtb: 1000,
  },
  {
    id: 'children-savings',
    index: '07',
    category: 'personal',
    name: {
      en: "Children's Future Savings",
      am: 'የህፃናት ቁጠባ',
    },
    summary: {
      en: 'Long-term custodian savings account helping parents build dedicated education and milestone reserves for their children.',
      am: 'ወላጆች ለልጆቻቸው የትምህርት እና የወደፊት ህይወት መሰረት የሚጥሉበት የረጅም ጊዜ የህፃናት ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Education milestone growth', am: 'ለትምህርት እና ለወደፊት ዋስትና' },
    minMonthlyEtb: 300,
  },
  {
    id: 'adult-savings',
    index: '08',
    category: 'personal',
    name: {
      en: 'Adult & Household Savings',
      am: 'የጎልማሶች ቁጠባ',
    },
    summary: {
      en: 'Steady personal wealth accumulation for salaried employees, artisans, and families planning home or family investments.',
      am: 'ለሰራተኞች እና ለቤተሰቦች የቤት ግንባታ እና ዘላቂ የኑሮ ዕቅዶችን ለማሳካት የሚያግዝ የጎልማሶች ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Planned household reserve', am: 'የተደራጀ የቤተሰብ ሀብት' },
    minMonthlyEtb: 750,
  },
  {
    id: 'efoita-short-term',
    index: '09',
    category: 'business_mobility',
    name: {
      en: 'Efoita Short-Term Savings',
      am: 'እፎይታ የአጭር ጊዜ ቁጠባ',
    },
    summary: {
      en: 'Goal-focused short-cycle saving plan for seasonal trade stock, school fees, or upcoming family commitments.',
      am: 'ለወቅታዊ ንግድ፣ ለትምህርት ቤት ክፍያ እና ለአጭር ጊዜ የፋይናንስ ፍላጎቶች የተዘጋጀ የአጭር ጊዜ ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: '3–12 month goal cycle', am: 'የ3–12 ወር አጭር ዑደት' },
    minMonthlyEtb: 600,
  },
  {
    id: 'young-women-credit',
    index: '10',
    category: 'women_youth',
    name: {
      en: "Young Women's Credit Savings",
      am: 'የወጣት ሴቶች የብድር ቁጠባ',
    },
    summary: {
      en: 'Starter cooperative credit path designed for young women launching shops, salons, tailoring, or agribusiness ventures.',
      am: 'አዲስ ስራ ለሚጀምሩ ወጣት ሴቶች የመጀመሪያ ካፒታል እና የብድር ዕድል የሚፈጥር የወጣት ሴቶች ቁጠባ።',
    },
    minSavingPct: 25,
    loanMultiplier: 4,
    interestNote: { en: 'Starter business support', am: 'የመነሻ ካፒታል ድጋፍ' },
    minMonthlyEtb: 400,
  },
];

export const SOCIAL_LINKS = {
  tiktok:
    'https://www.tiktok.com/@emnet_sacco?_r=1&_d=e6ldb6l55189kh&sec_uid=MS4wLjABAAAALF9xMiMycRv55Rw6KZtNwfhgGx96KPwpFUa0JUML2bPRpKzIOMRH-khjOmduGpv4&share_author_id=7149872358474990598&sharer_language=en&source=h5_m&u_code=dm8242f27a60bg&timestamp=1796038159&user_id=7042307186413257734&sec_user_id=MS4wLjABAAAAim4OBt0ardDg-gHTm_-09rppD7E9BlAxkvJ5pnfhiAoQ6cuH_WPwEmaf5_k89E1C&item_author_type=2&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7604542243801794325&share_link_id=e843f176-56df-47b5-9bad-2be368c6bc9a&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b6880%2Cb5836&social_share_type=5&enable_checksum=1',
  facebook: 'https://www.facebook.com/profile.php?id=10007632582547',
} as const;

export const OFFICIAL_PHONES = ['0900 464 747', '046 131 5800', '046 131 5700'] as const;

export const BRANCHES: BranchInfo[] = [
  {
    id: 'dilla-main',
    name: {
      en: 'Dilla Main Branch',
      am: 'ዲላ ዋና ቅርንጫፍ',
    },
    address: {
      en: 'Dilla, Jamal Temam Building, 1st Floor',
      am: 'ዲላ፣ ጀማል ተማም ህንፃ 1ኛ ፎቅ',
    },
    landmark: {
      en: 'Central Dilla commercial district · Member passbook & credit desk',
      am: 'ዲላ ከተማ መሃል · የቁጠባ ደብተር እና የብድር አገልግሎት ቢሮ',
    },
    hours: {
      en: 'Mon – Sat · 8:00 AM – 5:30 PM',
      am: 'ከሰኞ – ቅዳሜ · 2:00 – 11:30 ሰዓት',
    },
    phones: ['0900 464 747', '046 131 5800', '046 131 5700'],
  },
  {
    id: 'taiwan-shema',
    name: {
      en: 'Taiwan Shema Tera Branch',
      am: 'ታይዋን ሸማ ተራ ቅርንጫፍ',
    },
    address: {
      en: 'Dilla, Taiwan Shema Tera, 1st Floor',
      am: 'ዲላ፣ ታይዋን ሸማ ተራ 1ኛ ፎቅ',
    },
    landmark: {
      en: 'Serving market traders, mobility drivers & surrounding neighborhoods',
      am: 'ለገበያ ነጋዴዎች፣ ለሹፌሮች እና ለአካባቢው ነዋሪዎች ቅርብ አገልግሎት',
    },
    hours: {
      en: 'Mon – Sat · 8:00 AM – 5:30 PM',
      am: 'ከሰኞ – ቅዳሜ · 2:00 – 11:30 ሰዓት',
    },
    phones: ['0900 464 747', '046 131 5800', '046 131 5700'],
  },
];

export const UI_COPY = {
  en: {
    nav: {
      savings: 'Savings',
      calculator: 'Calculator',
      about: 'Our Office',
      branches: 'Branches',
      cta: 'Open Account',
    },
    hero: {
      kicker: 'We Work in Trust, We Grow Together · በእምነት እንሰራለን በጋራ እናድጋለን',
      headline: 'Save 25%, Unlock 4x Financing for Your Future.',
      subhead:
        'We work in trust, we grow together. Save time, save cost with regulated cooperative savings accounts and accessible microfinance credit in Dilla for families, women, youth, and drivers.',
      primaryCta: 'Open a Savings Account',
      secondaryCta: 'Simulate Your Loan',
      videoCaption: 'Inside Emnet Sacco · Dilla Main Office',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      lightMode: 'Light',
      darkMode: 'Dark',
      stats: [
        { value: '25%', label: 'Minimum Savings to Qualify for Credit' },
        { value: '10', label: 'Dedicated Savings & Loan Programs' },
        { value: '17.9K+', label: 'Community Followers on TikTok (@emnet_sacco)' },
        { value: '0%', label: 'Interest-Free Account Option' },
      ],
    },
    programs: {
      kicker: 'Cooperative Accounts',
      title: 'Ten Savings Pathways Built Around Real Life',
      subtitle:
        'Every Emnet Sacco account converts steady discipline into credit access. Select any program below to preview your 25% saving requirement in the simulator.',
      filters: [
        { id: 'all', label: 'All Programs' },
        { id: 'personal', label: 'Personal & Family' },
        { id: 'women_youth', label: 'Women & Youth' },
        { id: 'business_mobility', label: 'Business & Mobility' },
        { id: 'interest_free', label: 'Interest-Free' },
      ] as const,
      minDepositLabel: 'Min. Monthly',
      thresholdLabel: 'Loan Access',
      selectPlan: 'Simulate Plan',
      selectedPlan: 'Selected in Simulator',
    },
    calculator: {
      kicker: '25% Rule Simulator',
      title: 'Calculate Your Savings Threshold & Loan Access',
      subtitle:
        'Save just 25% of your target financing amount to qualify for Emnet Sacco credit services—four times your accumulated savings.',
      programLabel: 'Savings & Credit Program',
      targetLoanLabel: 'Target Financing Amount (ETB)',
      monthlySavingLabel: 'Your Monthly Saving Contribution (ETB)',
      termLabel: 'Loan Repayment Term',
      monthsSuffix: 'Months',
      requiredSavingsLabel: 'Required 25% Savings Deposit',
      monthsToQualifyLabel: 'Time to Reach 25% Threshold',
      eligibleLoanLabel: 'Total Loan Access (4x Savings)',
      monthlyInstallmentLabel: 'Estimated Monthly Repayment',
      interestFreeBadge: 'Zero-interest cooperative financing schedule',
      standardRateBadge: 'Cooperative microfinance estimate (14% p.a.)',
      barSavings: '25% Member Savings',
      barFinancing: '75% Emnet Financing',
      applyCta: 'Apply With This Plan',
    },
    heritage: {
      kicker: 'Save Time, Save Cost',
      title: 'Rooted in Community Trust Across Dilla',
      subtitle:
        'Emnet Saving and Credit Cooperative Society (እምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር) brings transparent passbook banking, respectful face-to-face advisory, and fast local decisions to every member.',
      photoCaption: 'Member consultation at Emnet Sacco Dilla Main Branch',
      logoCaption: 'Official Emnet Sacco Ltd Cooperative Identity',
      pillars: [
        {
          index: '01',
          title: 'Member-Owned Transparency',
          desc: 'Every member holds an official Emnet passbook with clear deposit records, dividend eligibility, and fair cooperative governance.',
        },
        {
          index: '02',
          title: '25% Saving to 4x Credit',
          desc: 'No impossible collateral barriers. Consistent saving builds your 25% stake and unlocks credit four times your saved balance.',
        },
        {
          index: '03',
          title: 'Inclusive & Interest-Free Options',
          desc: 'Dedicated accounts for women entrepreneurs, motorcycle drivers, children, and members seeking 0% interest-free finance.',
        },
      ],
    },
    contact: {
      kicker: 'Visit & Join',
      title: 'Open Your Emnet Account in Dilla',
      subtitle:
        'Visit either of our two Dilla branches with your Kebele ID, call our direct lines for more information, or follow us on TikTok and Facebook.',
      directPhonesTitle: 'Direct Member Support Lines (ለበለጠ መረጃ)',
      hoursLabel: 'Service Hours',
      socialTitle: 'Connect With Emnet Sacco Online',
      tiktokCta: 'Watch More on TikTok (@emnet_sacco)',
      facebookCta: 'Visit Official Facebook Page',
      formTitle: 'Membership & Account Inquiry',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Abebe Kebede',
      phone: 'Phone Number',
      phonePlaceholder: 'e.g. 0911 00 00 00',
      branch: 'Preferred Branch',
      program: 'Selected Program',
      monthlyTarget: 'Planned Monthly Saving (ETB)',
      submitBtn: 'Request Account Opening',
      successTitle: 'Membership Request Received',
      successBody:
        'Thank you. Our branch officer will call you shortly to schedule your passbook registration.',
      resetBtn: 'Submit Another Inquiry',
      nameError: 'Please enter your full name.',
      phoneError: 'Please enter a valid Ethiopian phone number (e.g. 09xxxxxxxx).',
    },
    footer: {
      tagline: 'We work in trust, we grow together · Save time, save cost.',
      copyright: 'Emnet Saving and Credit Cooperative Society Ltd. All rights reserved.',
    },
  },
  am: {
    nav: {
      savings: 'የቁጠባ አይነቶች',
      calculator: 'የብድር ማስያ',
      about: 'ስለ እምነት',
      branches: 'ቅርንጫፎች',
      cta: 'ሂሳብ ይክፈቱ',
    },
    hero: {
      kicker: 'በእምነት እንሰራለን በጋራ እናድጋለን · ዲላ',
      headline: '25% በመቆጠብ 4 እጥፍ የብድር አገልግሎት ተጠቃሚ ይሁኑ።',
      subhead:
        'በእምነት እንሰራለን በጋራ እናድጋለን። ጊዜዎን እና ወጪዎን ይቆጥቡ፤ እምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር በዲላ ከተማ ለቤተሰቦች፣ ለሴቶች፣ ለወጣቶች፣ ለነጋዴዎች እና ለሹፌሮች አስተማማኝ የቁጠባ እና የብድር አገልግሎት ይሰጣል።',
      primaryCta: 'የቁጠባ ሂሳብ ይክፈቱ',
      secondaryCta: 'ብድርዎን ያስሉ',
      videoCaption: 'የእምነት ቁጠባ እና ብድር ዋና ቢሮ · ዲላ',
      soundOn: 'ድምፅ በርቷል',
      soundOff: 'ድምፅ ጠፍቷል',
      lightMode: 'ብርሃን',
      darkMode: 'ጨለማ',
      stats: [
        { value: '25%', label: 'ለብድር የሚያበቃ ዝቅተኛ ቁጠባ' },
        { value: '10', label: 'ልዩ የቁጠባ እና የብድር አገልግሎቶች' },
        { value: '17.9K+', label: 'የቲክቶክ ተከታዮች (@emnet_sacco)' },
        { value: '0%', label: 'ከወለድ ነፃ የቁጠባ አማራጭ' },
      ],
    },
    programs: {
      kicker: 'የአገልግሎት ዓይነቶች',
      title: 'ለህይወትዎ እና ለስራዎ የተዘጋጁ 10 የቁጠባ አማራጮች',
      subtitle:
        'ከእርስዎ የሚጠበቀው 25% ብቻ በመቆጠብ የነዚህን አገልግሎቶች ተጠቃሚ መሆን ነው። ከታች አንዱን ይምረጡና በብድር ማስያው ይሞክሩ።',
      filters: [
        { id: 'all', label: 'ሁሉም አገልግሎቶች' },
        { id: 'personal', label: 'የግል እና የቤተሰብ' },
        { id: 'women_youth', label: 'የሴቶች እና የወጣቶች' },
        { id: 'business_mobility', label: 'የንግድ እና የሹፌር' },
        { id: 'interest_free', label: 'ከወለድ ነፃ' },
      ] as const,
      minDepositLabel: 'ዝቅተኛ ወርሃዊ',
      thresholdLabel: 'የብድር አቅም',
      selectPlan: 'በማስያው ይሞክሩ',
      selectedPlan: 'በማስያው ተመርጧል',
    },
    calculator: {
      kicker: 'የ25% ቁጠባ ማስያ',
      title: 'የቁጠባ መጠንዎን እና የብድር አቅምዎን ያስሉ',
      subtitle:
        'የሚፈልጉትን የብድር መጠን 25% ብቻ በመቆጠብ ከእምነት ቁጠባ እና ብድር 4 እጥፍ ብድር ማግኘት ይችላሉ።',
      programLabel: 'የቁጠባ እና ብድር ዓይነት',
      targetLoanLabel: 'የሚፈልጉት የብድር መጠን (ብር)',
      monthlySavingLabel: 'ወርሃዊ የቁጠባ አቅምዎ (ብር)',
      termLabel: 'የብድር መመለሻ ጊዜ',
      monthsSuffix: 'ወራት',
      requiredSavingsLabel: 'መቆጠብ ያለብዎት 25% ቁጠባ',
      monthsToQualifyLabel: '25% ለመድረስ የሚፈጅ ጊዜ',
      eligibleLoanLabel: 'የሚያገኙት ጠቅላላ ብድር (4 እጥፍ)',
      monthlyInstallmentLabel: 'ወርሃዊ የብድር ክፍያ ግምት',
      interestFreeBadge: 'ሙሉ በሙሉ ከወለድ ነፃ አሰራር',
      standardRateBadge: 'የህብረት ስራ ማህበር መደበኛ ግምት (14% ዓመታዊ)',
      barSavings: '25% የአባል ቁጠባ',
      barFinancing: '75% የእምነት ብድር',
      applyCta: 'በዚህ ዕቅድ ይመዝገቡ',
    },
    heritage: {
      kicker: 'Save Time, Save Cost',
      title: 'በዲላ ማህበረሰብ እምነት ላይ የተገነባ አገልግሎት',
      subtitle:
        'እምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር ግልፅ የሆነ የቁጠባ ደብተር አሰራር፣ ቀጥተኛ የምክር አገልግሎት እና ፈጣን የብድር ውሳኔ ይሰጣል።',
      photoCaption: 'በዲላ ዋና ቅርንጫፍ ለአባላት የሚሰጥ አገልግሎት',
      logoCaption: 'የእምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር ኦፊሴላዊ አርማ',
      pillars: [
        {
          index: '01',
          title: 'በአባላት ባለቤትነት የሚመራ ግልፅነት',
          desc: 'እያንዳንዱ አባል ትክክለኛ የቁጠባ ደብተር፣ ዓመታዊ የትርፍ ድርሻ እና ግልፅ የህብረት ስራ አስተዳደር ያገኛል።',
        },
        {
          index: '02',
          title: 'በ25% ቁጠባ 4 እጥፍ ብድር',
          desc: 'ያለ ውስብስብ ዋስትና የቁጠባዎን 25% ሲያሟሉ የቁጠባዎን አራት እጥፍ ብድር ማግኘት ይችላሉ።',
        },
        {
          index: '03',
          title: 'ሁሉን አቀፍ እና ከወለድ ነፃ አማራጭ',
          desc: 'ለሴቶች፣ ለሞተር ሳይክል ሹፌሮች፣ ለህፃናት እና ከወለድ ነፃ አገልግሎት ለሚፈልጉ አባላት የተዘጋጁ ሂሳቦች።',
        },
      ],
    },
    contact: {
      kicker: 'ይጎብኙን እና ይመዝገቡ',
      title: 'በዲላ የእምነት ቁጠባ ሂሳብዎን ይክፈቱ',
      subtitle:
        'የቀበሌ መታወቂያዎን ይዘው ወደ ቅርንጫፎቻችን ይምጡ፣ ለበለጠ መረጃ ይደውሉ ወይም በቲክቶክ እና በፌስቡክ ይከታተሉን።',
      directPhonesTitle: 'ለበለጠ መረጃ ቀጥተኛ የስልክ መስመሮች',
      hoursLabel: 'የስራ ሰዓት',
      socialTitle: 'በማህበራዊ ሚዲያ ይከታተሉን',
      tiktokCta: 'በቲክቶክ ተጨማሪ ይመልከቱ (@emnet_sacco)',
      facebookCta: 'ኦፊሴላዊ የፌስቡክ ገፅን ይጎብኙ',
      formTitle: 'የአባልነት እና የሂሳብ መክፈቻ መጠይቅ',
      fullName: 'ሙሉ ስም',
      fullNamePlaceholder: 'ምሳሌ፡ አበበ ከበደ',
      phone: 'ስልክ ቁጥር',
      phonePlaceholder: 'ምሳሌ፡ 0911 00 00 00',
      branch: 'የሚመርጡት ቅርንጫፍ',
      program: 'የተመረጠው አገልግሎት',
      monthlyTarget: 'ወርሃዊ የቁጠባ ዕቅድ (ብር)',
      submitBtn: 'መረጃውን ይላኩ',
      successTitle: 'ጥያቄዎ በተሳካ ሁኔታ ተልኳል',
      successBody:
        'እናመሰግናለን። የቅርንጫፍ ሰራተኛችን የቁጠባ ደብተር ምዝገባዎን ለማጠናቀቅ በቅርቡ ይደውልልዎታል።',
      resetBtn: 'ሌላ ጥያቄ ይላኩ',
      nameError: 'እባክዎ ሙሉ ስምዎን ያስገቡ።',
      phoneError: 'እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ (09xxxxxxxx)።',
    },
    footer: {
      tagline: 'በእምነት እንሰራለን በጋራ እናድጋለን · Save time, save cost.',
      copyright: 'እምነት ቁጠባ እና ብድር ህብረት ስራ ማህበር። መብቱ በህግ የተጠበቀ ነው።',
    },
  },
} as const;
