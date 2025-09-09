import type { Course, SidebarLink } from '../types';
import { FileDown, BookOpen, Star, ClipboardList, MonitorPlay, Layers, Milestone, Video, FileText, BotMessageSquare, Info, LogOut } from 'lucide-react';

// Base64 encoded VTT subtitle file for demonstration
const sampleSubtitles = `data:text/vtt;base64,V0VCVlRUCgpLVUVELS0+IDAwOjAwOjAzLjUwMCAtLT4gMDA6MDA6MDguNTAwCkhlbGxvIHN0dWRlbnRzISBXZWxjb21lIHRvIHRoZSBmb3VuZGF0aW9uIG9mIHlvdXIgdGhyaWZ0IGJ1c2luZXNzIGtub3dsZWRnZS4KCjAwOjAwOjA5LjAwMCAtLT4gMDA6MDA6MTIuNTAwCkxlYXJuaW5nIGFib3V0IHRoZSBzdXBwbHkgY2hhaW4gaXMgeW91ciBtYXAgdG8gc3VjY2Vzcy4=`;

export const sidebarLinks: SidebarLink[] = [
  { name: 'My Progress', icon: Milestone },
  { name: 'Introduction', icon: Info },
  { name: 'Course Outline', icon: Layers },
  { name: 'Modules', icon: BotMessageSquare },
  { name: 'Quizzes', icon: Star },
  { name: "Assignments", icon: ClipboardList },
  { name: 'Notes', icon: FileText },
  { name: 'Videos', icon: Video },
  { name: 'Live QA Sessions', icon: MonitorPlay },
  { name: 'Glossary', icon: BookOpen },
];

export const courseData: Course = {
  introduction: {
    title: "Welcome, Future Thrift Boss!",
    p1: `You have 5 days to change your financial story. This course is your roadmap. The pre-owned clothing business (often called "Okirika," "Bend Down Select," or "Tokunbo") is a thriving sector in Nigeria.`,
    whyTitle: "Why This Business Works in Nigeria:",
    points: [
      "High Demand: Many Nigerians want quality foreign brands but cannot afford them new.",
      "Low Startup Capital: You can start with as little as ₦10,000.",
      "Flexibility: Perfect for students and moms. Run it from anywhere.",
      "High Profit Margins: Buy in bulk at low cost, sell individually for a significant markup.",
    ],
    storyTitle: "Success Story:",
    storyP1: "Meet Ngozi, a stay-at-home mom in Aba who started with ₦15,000 selling kids' clothes from her living room via WhatsApp. In 6 months, she now makes an average profit of ₦40,000 monthly, supplementing her family's income.",
  },
  days: [
  {
    day: 1,
    title: 'Foundations & Market Research (The "Why" and "Who")',
    subtitle: 'Okrika Goldmine',
    progress: 0,
    modules: [
      {
        id: 'module1-1',
        title: 'Module 1.1: Understanding the Thrift Ecosystem',
        completed: false,
        video: {
            url: 'https://storage.googleapis.com/web-dev-assets/video-dark.mp4',
            subtitlesUrl: sampleSubtitles,
        },
        content: {
          description: "The Journey of a Thrift Item: From Foreign Land to Your Customer's Wardrobe.",
          points: [
            "The Global Supply Chain: From donation in the West to distribution in Nigerian markets.",
            "Key Terminology: Master terms like Bale (A/B Grade), Tokunbo, Bend Down Select, & Pick-n-Pay.",
          ],
          successStories: [
              "The Legal Landscape: Confirming the legality and legitimacy of the thrift business in Nigeria.",
              "This knowledge prevents scams and helps you explain the value of your items to customers."
          ]
        },
        detailedContent: `
Hello students! Welcome to the foundation of your thrift business knowledge. Before you start spending your money, you need to understand the entire landscape. Think of this module as your map. You wouldn't start a journey without a map, would you? Knowing how the thrift ecosystem works will prevent you from getting lost, scammed, or confused. It will also help you explain the value of your business to customers.

**1. The Global Supply Chain: Where Does "Tokunbo" Come From?**
The clothes don't just magically appear in Balogun/Ariaria or any other Nigerian Market. They have a long journey.
- **Step 1: Donation & Collection in Western Countries (USA, UK, Canada):** People in these countries donate their used clothes to charity bins (e.g., Goodwill, Salvation Army). Some organizations also collect unsold new items from stores.
- **Step 2: Sorting & Baling:** These charities hire companies to sort the massive piles. The highest quality items are bundled together into giant compressed cubes called BALES.
- **Step 3: Export:** These bales are then sold by weight to international exporters, who ship them in large containers to countries like Nigeria.
- **Step 4: Import & Distribution in Nigeria:** Nigerian importers buy these containers and clear them at the ports. They then sell the bales to wholesalers in major markets.
- **Step 5: Your Turn - The Retailer:** This is where YOU come in. You go to these markets to buy either a full bale or "pick-n-pay" from a retailer who has already opened bales.

**2. Key Terminology Every "Thrift Boss" MUST Know:**
- **Bale:** A tightly compressed bundle of clothes.
  - **A Grade (or "First Grade"):** The highest quality bale. Most expensive.
  - **B Grade (or "Second Grade"):** Lower quality with minor faults. Cheaper.
- **Tokunbo / Okirika:** General terms for imported used goods.
- **Bend Down Select:** The classic market style where items are spread on the ground for customers to sort through.
- **Pick-n-Pay:** Buying individual items already sorted by someone else. Less risky, lower profit margin per item.

**3. The Legal Landscape: Is This Business Legal?**
The simple answer is YES, the importation and selling of used clothing is a legal and legitimate business in Nigeria. It is recognized by the government and import duties are paid. Your role as a retailer is just as legal as someone selling new clothes.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        quiz: {
          title: 'Module 1.1: Thrift Ecosystem Quiz',
          questions: [
            { question: 'What is the main difference between an A Grade and a B Grade bale?', options: ["A Grade is for men, B Grade is for women", "A Grade has higher quality items with fewer faults", "B Grade is more expensive than A Grade"], correctAnswerIndex: 1 },
            { question: 'The term "Tokunbo" originates from a Yoruba phrase meaning what?', options: ["Beautiful clothing", "It came from overseas", "Second-hand item"], correctAnswerIndex: 1 },
            { question: 'Where in Nigeria are the major hubs for thrift wholesale?', options: ["Only in Abuja", "Markets in Lagos and Onitsha", "Online only"], correctAnswerIndex: 1 },
            { question: 'True or False: The importation and selling of used clothing is illegal in Nigeria.', options: ["True", "False"], correctAnswerIndex: 1 },
            { question: 'What does the term "Pick-n-Pay" mean?', options: ["Buying a sealed bale of clothing", "Selecting and paying for individual items already sorted by someone else", "A method of bargaining"], correctAnswerIndex: 1 },
          ]
        },
        assignment: {
            title: 'Assignment 1.1: Trace the Journey',
            instructions: "1. Imagine you have a beautiful denim jacket in your hands.\n2. Write a short paragraph (3-4 sentences) tracing its fictional journey from the original owner in the United States to you, a thrift retailer in Nigeria.\n3. Use at least THREE of the key terms learned in this module (e.g., donate, bale, exporter, importer, wholesaler, pick-n-pay).",
            example: "A woman in California donated the jacket to a local charity. It was sorted and packed into an A Grade bale of jackets by an exporter. The bale was shipped to Lagos and bought by a wholesaler in Balogun Market, where I purchased it individually using the pick-n-pay method."
        }
      },
      {
        id: 'module1-2',
        title: 'Module 1.2: Finding Your Niche & Target Audience',
        completed: false,
        content: {
          description: "Who are your potential customers? Identifying profitable niches and understanding local demand.",
          points: [
            "Why specializing is better than selling everything.",
            "Popular Niches: Corporate wear, children's clothing, vintage, activewear.",
            "Understanding your Target Audience: Students, professionals, mothers, fashionistas.",
            "Analyzing local demand and seasonal trends."
          ],
        },
        detailedContent: `
**Why Specializing is Better**
Instead of selling a little bit of everything, focusing on a niche (like 'corporate wear for women' or 'vintage denim') makes you a specialist. Customers looking for specific items will find you more easily, and you'll build a reputation as the go-to person for that style. This leads to more loyal, repeat customers.

**Popular Niches in Nigeria**
- **Corporate Wear:** High demand from young professionals in cities like Lagos, Abuja, and Port Harcourt. (Blazers, trousers, shirts, blouses)
- **Children's Clothing:** Parents are always looking for affordable, quality clothing for their fast-growing kids.
- **Vintage & Retro:** Unique items from the 80s and 90s are very popular with fashion-forward youth.
- **Activewear:** Gym and fitness culture is growing, creating a market for branded sportswear.
- **Designer Finds:** High-end brands at a fraction of the price. This requires a good eye but offers high profit margins.

**Understanding Your Target Audience**
- **Students:** They are on a budget but want to be trendy. They shop on Instagram and are influenced by TikTok.
- **Professionals:** They need work-appropriate clothing that is high-quality but affordable. They value convenience and clear presentation.
- **Mothers:** They buy for their children and themselves. They look for durability, good condition, and value for money.

**Assignment Task:** Think about your own interests and the people around you. What do they need? Who can you sell to most easily? This will help you define your niche and your ideal customer.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        images: [
          'https://images.unsplash.com/photo-1596637846285-45452a23a787?q=80&w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?q=80&w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1506891536236-3e07852d8bf7?q=80&w=400&auto=format&fit=crop',
        ],
        quiz: {
          title: 'Module 1.2: Niche & Audience Quiz',
          questions: [
            { question: "Why is specializing in a niche better than selling everything?", options: ["It's more work", "It attracts a specific, loyal customer base", "It's required by law"], correctAnswerIndex: 1 },
            { question: "Which of these is a profitable niche in Nigeria?", options: ["Winter snow jackets", "Corporate wear", "Used electronics"], correctAnswerIndex: 1 },
            { question: "Who is a potential target audience for thrift sellers?", options: ["Only wealthy individuals", "Students, professionals, and mothers", "Only fashion models"], correctAnswerIndex: 1 },
          ]
        },
        assignment: {
            title: 'Assignment 1.2: Define Your Niche',
            instructions: "1. Based on your interests and potential customer base, choose ONE niche you would like to focus on (e.g., Children's Wear, Men's Corporate Shirts, Vintage Dresses).\n2. Describe your ideal customer for this niche in 2-3 sentences. (e.g., 'My ideal customer is a young male professional in Lagos, aged 25-35, who needs affordable, high-quality shirts for work.')."
        }
      },
      {
        id: 'module1-3',
        title: 'Module 1.3: Competitor Analysis',
        completed: false,
        content: {
          description: 'How to "spy" on successful thrift vendors on Instagram, Facebook, and TikTok.',
          points: [
            "Identify 3-5 successful vendors in your chosen niche.",
            "Analyze their pricing: What are they charging for similar items?",
            "Analyze their presentation: How do they take photos? What kind of backgrounds do they use?",
            "Analyze their customer engagement: How do they talk to customers in the comments? What kind of captions do they write?"
          ],
        },
        detailedContent: `
**Why 'Spy' on Competitors?**
Market research is not about copying; it's about learning what works. By analyzing successful vendors, you can understand market standards for pricing, see what styles of photography attract customers, and learn how to engage with your audience effectively. This saves you from making rookie mistakes.

**How to 'Spy' Ethically**
1.  **Search on Instagram/TikTok:** Use hashtags related to your niche (e.g., #OkirikaCorporateWear, #VintageNigeria). Find accounts with high engagement (lots of likes and comments).
2.  **Become a Customer (or a Ghost Shopper):** Follow them. Read their captions. Look at how they answer questions in the comments. Send a DM to inquire about an item and see how they respond. Is it professional? Quick? Helpful?
3.  **What to Look For:**
    -   **Pricing:** Are their prices clear? Do they offer bundles or discounts?
    -   **Presentation:** Do they use a model, a mannequin, or a flat lay? Is the lighting good? Is their feed visually appealing?
    -   **Captions:** How do they describe their items? Do they include sizes and measurements? Do they tell a story?
    -   **Customer Service:** How do they handle complaints or questions in public comments?

**Your Goal:** Find 2-3 things they do really well that you can adapt for your own business, and identify any gaps in their service that you can fill to make your business stand out.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
        quiz: {
          title: 'Module 1.3: Competitor Analysis Quiz',
          questions: [
            { question: "What's a key reason to analyze competitors?", options: ["To copy their business name", "To understand their pricing and presentation", "To report them"], correctAnswerIndex: 1 },
            { question: "Which platform is good for 'spying' on successful vendors?", options: ["LinkedIn", "Instagram and TikTok", "Email newsletters"], correctAnswerIndex: 1 },
          ]
        }
      }
    ],
  },
    {
    day: 2,
    title: 'Sourcing & Sorting (The "Where" and "What")',
    subtitle: 'Finding the Gold',
    progress: 0,
    modules: [
      {
        id: 'module2-1',
        title: 'Module 2.1: Sourcing Strategies on a Budget',
        completed: false,
        content: {
          description: "Where to Find the Gold: Smart Sourcing Without Breaking the Bank",
          points: [
            "The Bale Method (High Risk/Reward): Buying sealed bundles from major markets like Idumota & Ariaria.",
            "The Pick-n-Pay Method (Low Risk/Reward): Selecting individual items from vendors, ideal for beginners with ₦10k.",
            "How to Not Get Scammed: Vet suppliers, inspect bales, and start small to test quality.",
            "The 'Jumbo' Connection: Source high-quality items from friends/family traveling from abroad."
          ]
        },
        detailedContent: `
Hello Thrift Boss! Welcome to the most exciting part of the business: the treasure hunt! Sourcing is all about finding the hidden gems that your customers will love.

**Path A: The Bale Method (The "Mystery Box")**
This is the traditional method. You're buying a wholesale bundle directly from major markets like Idumota (Lagos) or Ariaria (Aba).
- **How it Works:** You find a bale supplier, negotiate, and buy a full or half bale of a specific category (e.g., Ladies' Tops). You take it home, open it, and sort the contents.
- **How to Not Get Scammed:**
    - Don't go alone for the first time.
    - Vet the supplier; ask for recommendations.
    - Inspect the bale's exterior for damage. Ask to see a sample.
    - Start small with a half-bale to test the supplier.

**Path B: The Pick-n-Pay Method (The "Fruit Picking")**
This is the #1 recommended method for beginners with a small budget. You are buying from someone who has already taken the risk of opening the bale.
- **How it Works:** You find a larger thrift vendor (in a market or on Instagram), browse their sorted items, and 'pick' what you want to 'pay' for individually.
- **Why it's Smart for Beginners:**
    - **Zero Risk:** You only buy what you see. No bad surprises.
    - **Builds Relationships:** You can build a good relationship with a reliable supplier.
    - **Perfect for Testing:** Buy a few different items to see what sells fastest in your niche.
- **How to Find Suppliers:** Search Instagram for hashtags like #OkirikaWholesaleNG or #BaleSupplierLagos.

**Action Plan:**
- **If you have ₦10,000:** Start with Pick-n-Pay. Carefully select 8-10 high-quality items.
- **If you have ₦20,000+:** You can try a half-bale of a specific item or buy a larger quantity using Pick-n-Pay.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        quiz: {
            title: 'Module 2.1: Sourcing Strategies Quiz',
            questions: [
                { question: "The 'Pick-n-Pay' method is best described as:", options: ["Buying a sealed mystery box of clothes.", "Selecting and paying for individual items you can see.", "A way to pay for clothes in installments."], correctAnswerIndex: 1 },
                { question: "What is the biggest advantage of the Pick-n-Pay method for a beginner?", options: ["It has the highest potential profit.", "It has very low risk.", "It requires a large amount of capital."], correctAnswerIndex: 1 },
                { question: "True or False: When buying a bale, you should always inspect it and ask the supplier for a sample before paying.", options: ["True", "False"], correctAnswerIndex: 0 },
                { question: "If a friend is coming from the UK with a suitcase of selected thrift items for you, this is commonly called:", options: ["A delivery", "A jumbo", "A wholesale order"], correctAnswerIndex: 1 },
                { question: "With a startup capital of ₦10,000, the most practical sourcing method is:", options: ["Buying a full A-grade bale.", "Using the Pick-n-Pay method.", "Importing clothes yourself."], correctAnswerIndex: 1 },
            ]
        },
        assignment: {
            title: 'Assignment 2.1: Create Your Sourcing Plan',
            instructions: "Let's turn theory into action. Based on your budget, complete the plan below:\n1. My Startup Budget is: ₦ _______\n2. My Chosen Sourcing Method is: (Bale Method / Pick-n-Pay Method)\n3. My Action Steps:\nIf BALE METHOD: Which market will you go to? What type of bale? What will you do to avoid scams?\nIf PICK-N-PAY METHOD: Name one potential Instagram supplier. Draft a message to inquire about prices."
        }
      },
      {
        id: 'module2-2',
        title: 'Module 2.2: The Art of Selection & Sorting',
        completed: false,
        content: {
          description: "How to Spot Gold in a Pile of Clothes! Develop the 'Thrift Eye' to quickly judge an item's value.",
          points: [
            "The 'Thrift Eye' Checklist: Check Fabric Quality (touch test), Brand Labels (jackpot brands vs. quality no-names), and Condition (zippers, seams, stains).",
            "The Sorting Process: Create profit tiers by sorting items into Premium (Wow), Standard (Solid), and Budget (Quick Sale) piles.",
            "The Golden Rule: Avoid irreversible damage. A missing button is an easy fix; a large, set-in stain is a deal-breaker.",
          ]
        },
        detailedContent: `
Welcome, future Thrift Boss! Your ability to spot quality is what will make you stand out. Let's develop your "Thrift Eye".

**Part 1: The "Thrift Eye" Checklist**
When you pick up an item, run through this mental checklist in seconds.
1.  **Fabric Quality (The Touch Test):**
    -   **Good Signs (Buy!):** Cotton, denim, linen, thick jersey, wool. They are durable and feel high-quality.
    -   **Bad Signs (Avoid!):** Thin, synthetic, scratchy, or flimsy material.
2.  **Brand Labels (The Brand Check):**
    -   **High-Value Brands (Jackpot!):** Zara, H&M, Marks & Spencer (M&S), Next, Nike, Adidas. A known brand adds significant value.
    -   **Unknown Brands:** Don't dismiss them! Focus on the fabric and construction.
3.  **Construction & Condition (The Damage Inspection):**
    -   **Zippers & Buttons:** Do they work? Are any missing?
    -   **Seams & Hems:** Are they coming apart? Any rips?
    -   **Stains (The Deal-Breaker):** Check carefully under arms and on collars. Avoid large, set-in stains. A small stain you're confident will wash out is acceptable.

**Part 2: The Sorting Process (Creating Your Profit Tiers)**
Sort your items into three piles to help you price strategically.
-   **Premium (The "Wow" Pile):** High-value brands, excellent condition, unique/vintage pieces. Price higher.
-   **Standard (The "Solid" Pile):** Good quality, no-name brands in great condition, or known brands with a very minor, fixable flaw. Price for a standard profit. These are your fast-sellers.
-   **Budget (The "Quick Sale" Pile):** Items with more noticeable but acceptable flaws (e.g., slight fading). Price to sell quickly to recover your cost.

The Bottom Line: Your goal is to maximize the value of every item. A little effort (washing, sewing a button) can turn a Standard item into a Premium one, dramatically increasing your profit.
`,
        actions: [
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
          { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
        assignment: {
            title: 'Assignment 2.2: Become a Sorting Pro',
            instructions: "This is a hands-on exercise. Use three items from your home and evaluate them like a thrift seller.\nFor each item, note its Fabric Quality, Brand, Flaws/Damage, and your Sorting Decision (Premium, Standard, Budget) with your reasoning."
        }
      },
    ]
  },
    {
    day: 3,
    title: 'Pricing, Presentation & Branding (The "How Much" and "How Pretty")',
    subtitle: 'Making it Irresistible',
    progress: 0,
    modules: [
      {
        id: 'module3-1',
        title: 'Module 3.1: Smart Pricing Strategies',
        completed: false,
        content: {
          description: "How to Get Your Money's Worth and Then Some!",
          points: [
            "Cost-Based Pricing: Use the Thrift Boss Formula (Cost + Expenses + Profit Margin = Selling Price).",
            "Value-Based Pricing: Price higher for strong brands, vintage items, or high-demand pieces like corporate wear.",
            "Competitive Pricing: Check competitor prices on Instagram to ensure your price is fair and competitive.",
          ]
        },
        detailedContent: `
Welcome to Profit Day! Pricing is not guesswork; it's a simple formula.

**1. Cost-Based Pricing (The Foundation)**
This is the most important calculation. You must account for every kobo.
> The Thrift Boss Pricing Formula:
> Cost Price + Cost of Cleaning/Repair + Transport Cost + Your Profit Margin = Your Selling Price

**Example:**
- Blouse Cost: ₦1,500
- Washing Cost: ₦100
- Transport Cost: ₦200
- **Total Cost: ₦1,800**

Now, add your profit margin. A good starting margin is **60-100%** of your total cost.
- 60% Profit: 0.60 * ₦1,800 = ₦1,080
- **Your Selling Price:** ₦1,800 + ₦1,080 = **₦2,880** (You can round this to ₦2,900 or ₦3,000).

**2. Value-Based Pricing (The "Jackpot" Pricing)**
Price based on the perceived value to the customer.
- A strong foreign brand (e.g., Zara, Tommy Hilfiger) can command a higher price.
- A unique, vintage, or hard-to-find item can be priced higher.
- **Example:** You find a vintage Levi's denim jacket for ₦2,000. Your cost-based price might be ₦4,000. But because it's vintage and in high demand, you can price it at ₦6,500. That's value-based pricing.

**3. Competitive Pricing (The Market Sense Check)**
Before you finalize your price, quickly check what other Instagram vendors are charging for similar items. This ensures you are not too high (scaring customers away) or too low (leaving money on the table). Your final price should be a smart mix of all three strategies.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        quiz: {
            title: 'Module 3.1: Pricing Strategies Quiz',
            questions: [
                { question: "You bought trousers for ₦2,200. Costs are ₦450. You want a 70% profit margin on your total cost (₦2,650). What is your selling price?", options: ["₦2,650", "₦4,500", "₦4,505"], correctAnswerIndex: 2 },
                { question: "Pricing a vintage Levi's jacket much higher than its cost is an example of:", options: ["Cost-Based Pricing", "Value-Based Pricing", "Random Pricing"], correctAnswerIndex: 1 },
                { question: "Why should you check competitors' prices?", options: ["To always be the cheapest", "To ensure your price is fair and not too high or low", "To start a price war"], correctAnswerIndex: 1 },
            ]
        },
        assignment: {
          title: "Assignment 3.1: The 'From Drab to Fab' Challenge (Part A)",
          instructions: "Source three hypothetical items and price them.\n\n1. Item 1 (Standard): A non-branded blouse. Cost Price: ₦1,200, Cleaning: ₦100, Transport: ₦150. Your Desired Profit Margin: 60%. Calculate the selling price.\n\n2. Item 2 (Premium): A genuine Zara dress. Cost Price: ₦3,000, Cleaning: ₦100, Transport: ₦200. Using Value-Based Pricing, what could you charge? (Check Instagram for similar items)."
        }
      },
      {
        id: 'module3-2',
        title: 'Module 3.2: Cleaning, Repair & Presentation',
        completed: false,
        content: {
          description: "How to Turn 'Tokunbo' to 'Like New'!",
          points: [
            "The Magic of Cleaning: Wash, disinfect (using vinegar), and iron/steam every item to make it look expensive.",
            "Basic Repairs: Fix minor issues like missing buttons or loose hems to turn 'Standard' items into 'Premium'.",
            "The Million-Naira Photos: Use natural light, a clean background, show details, and model the clothes if possible.",
            "Simple Branding: Get a business name and use Canva to create a simple logo for a professional look.",
          ]
        },
        detailedContent: `
In the thrift business, perception is everything. Let's turn 'Tokunbo' to 'Like New'!

**Step 1: The Magic of Cleaning**
You must wash and disinfect every single item.
- **The Nigerian Mama's Hack:** Use detergent and vinegar. Vinegar is a natural disinfectant and fabric softener that kills odours.
- **Iron or Steam:** A well-ironed item looks expensive. A handheld steamer is great for delicate fabrics.

**Step 2: Basic Repairs**
A simple repair can add thousands of Naira to your selling price.
- Sew a missing button (5-minute fix).
- Stitch a loose hem.
- Know when to walk away: Avoid items with irreversible damage like large set-in stains or broken zippers (unless you can replace them easily).

**Step 3: The Million-Naira Photos**
People buy with their eyes. Your photos are your key to sales.
- **Use Natural Light:** Take photos near a large window during the day. It's free and makes colours look vibrant.
- **Use a Clean Background:** A plain white or neutral-coloured wall is perfect. It makes the clothes pop. Avoid busy, distracting backgrounds.
- **Show the Details:** Take clear photos of the entire item, the fabric label (e.g., "100% Cotton"), unique design details, and the price/size tag.
- **Model the Clothes:** If you can, wear the item or have a friend model it. This helps customers see the fit and style, and can double your sales.

**Step 4: Simple Branding**
- **Create a Business Name:** Something simple and memorable.
- **Use Canva:** This free app is your best friend. Create a simple logo and add it to your photos to look professional and trustworthy.
`,
        actions: [
          { label: 'Start Quiz', icon: Star, type: 'quiz' },
          { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        quiz: {
            title: 'Module 3.2: Presentation Quiz',
            questions: [
                { question: "Why is vinegar recommended for washing thrift clothes?", options: ["It adds a nice smell", "It's a natural disinfectant and odour eliminator", "It's expensive"], correctAnswerIndex: 1 },
                { question: "What is the biggest advantage of modeling clothes you sell?", options: ["It saves hanger cost", "It helps customers visualize fit and style", "It makes the photoshoot faster"], correctAnswerIndex: 1 },
                { question: "What is the best background for thrift photos?", options: ["A busy Ankara fabric", "A plain white or neutral wall", "A messy room"], correctAnswerIndex: 1 },
            ]
        },
        assignment: {
          title: "Assignment 3.2: The 'From Drab to Fab' Challenge (Part B)",
          instructions: "1. Find one item of clothing in your home.\n2. Take a 'BEFORE' photo: Crumple it, put it on a messy background, and take a bad photo in dim light.\n3. Now, take an 'AFTER' photo: Wash and iron it. Find a plain background near a window. Take a clear, well-lit photo.\n4. Write one sentence about the difference the presentation makes. (You don't need to upload photos, just describe the difference)."
        }
      },
    ]
  },
    {
    day: 4,
    title: 'Sales & Marketing (The "How to Sell")',
    subtitle: "Let's Get Your Phone Buzzing!",
    progress: 0,
    modules: [
      {
        id: 'module4-1',
        title: 'Module 4.1: Choosing Your Sales Platform',
        completed: false,
        content: {
          description: "Where to Set Up Your Digital Shop",
          points: [
            "WhatsApp Business: The Nigerian Marketplace King (Business Profile, Broadcast Lists, Status).",
            "Instagram & Facebook: Your Advertising Megaphone (Business Account, Hashtags, Reels & Stories).",
            "Offline/School Hostels: The Ground Game for students and moms.",
          ]
        },
        detailedContent: `
Your phone is your shop. Let's break down the best platforms in Nigeria.

**1. WhatsApp Business: The Nigerian Marketplace King**
This is where most of your sales will happen.
- **Create a Business Profile:** Use your business name and logo.
- **Use Broadcast Lists Wisely:** Create a list for interested customers. **CRITICAL RULE:** Only add people who have agreed to be added.
- **Master Your Status:** Your WhatsApp Status is your free 24-hour advertising billboard. Post your best items here with a clear call to action: "DM to buy".

**2. Instagram & Facebook: Your Advertising Megaphone**
This is how you find new customers.
- **Create a Business Account:** It's free. Use a clear bio (e.g., "Affordable Vintage Thrift in Lagos | DM to Order").
- **Hashtags are Your Best Friend:** Use specific Nigerian hashtags: #ThriftNigeria, #OkirikaLagos, #TokunboFashion, #BendDownSelect.
- **Use Reels and Stories:** Post short videos showing outfits or new items. Stories are perfect for flash sales.

**3. Offline/School Hostels: The Ground Game**
- **For Students:** Your hostel is your market. Show items to classmates. Word-of-mouth is powerful.
- **For Moms:** Your church, mosque, or estate WhatsApp group is your first customer base.

Your first customers are your friends, family, and community. Start there!
`,
        actions: [
          { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
      },
      {
        id: 'module4-2',
        title: 'Module 4.2: Marketing on a Zero Naira Budget',
        completed: false,
        content: {
          description: "How to Create Content That Sells",
          points: [
            "Content Creation Ideas: 'Get Ready With Me' Reels, Behind-the-Scenes, and Style Tips.",
            "Customer Engagement: Use polls, respond to DMs quickly, and offer loyalty discounts.",
          ]
        },
        detailedContent: `
You don't need a big budget for marketing; you need creativity. Your goal is to be a stylist, not just a seller.

**1. Content Creation Ideas:**
- **"Get Ready With Me" Reels:** Film a short video of you putting together an outfit from your thrift finds. This shows value and style.
- **Behind-the-Scenes:** Show yourself sorting a new bale or washing clothes. This builds trust.
- **Style Tips:** Post a picture of a basic item and show three different ways to style it.

**2. Customer Engagement (How to Keep Them Coming Back):**
- **Run Polls:** Use Instagram Story polls ("Which item should I restock?").
- **Quick DM Response:** Reply to inquiries fast! A quick response can be the difference between a sale and a lost customer.
- **Loyalty Discounts:** "Your 5th purchase with me gets a 10% discount!" This encourages repeat business.
`,
        actions: [
            { label: 'Start Quiz', icon: Star, type: 'quiz' },
            { label: 'Submit Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        quiz: {
            title: 'Module 4.2: Marketing Quiz',
            questions: [
                { question: "Which is a good content idea for zero-budget marketing?", options: ["'Get Ready With Me' Reels", "Paid Google Ads", "TV Commercials"], correctAnswerIndex: 0 },
                { question: "How should you use hashtags on Instagram for a Nigerian audience?", options: ["Use only one generic hashtag like #Thrift", "Use specific Nigerian hashtags like #OkirikaLagos", "Don't use hashtags"], correctAnswerIndex: 1 },
                { question: "What is a key to good customer engagement?", options: ["Ignoring DMs", "Replying to inquiries fast", "Posting only once a month"], correctAnswerIndex: 1 },
            ]
        },
        assignment: {
            title: 'Assignment 4.2: Create Your 3-Day Marketing Launch Plan',
            instructions: "You are launching this weekend! Plan your content for the next three days by filling out a simple table.\n\nFor each day (Day 1, 2, 3), specify:\n- Platform (e.g., Instagram Story, WhatsApp Status)\n- Content Idea (e.g., 'Meet the Thrift Boss!', 'Flash Sale!')\n- Hashtags to Use (if applicable)\n- A short draft of your caption."
        }
      },
       {
        id: 'module4-3',
        title: 'Module 4.3: Customer Service & Logistics',
        completed: false,
        content: {
          description: "How to Handle Sales & Delivery Like a Pro",
          points: [
            "Customer Service: Be honest about flaws and provide measurements to avoid disputes.",
            "Delivery Options: Use dispatch riders (GIG, Bolt Send), arrange safe meet-ups, or leverage your network.",
            "Payment - THE GOLDEN RULE: Always confirm payment alert BEFORE handing over the item.",
          ]
        },
        detailedContent: `
Professionalism here builds trust and ensures you get paid without stress.

**1. Customer Service: Describe to Avoid Dispute**
- **Be Honest:** If there's a tiny flaw, disclose it. "This dress is beautiful, but just to be transparent, there is a tiny faint mark on the sleeve (see video)." This honesty prevents returns and builds immense trust.
- **Measurements:** Provide key measurements for clothes: bust, waist, length, etc. This reduces the "it doesn't fit" problem.

**2. Delivery Options (The Nigerian Guide):**
- **Dispatch Riders:** Use GIG Logistics, Bolt Send, or Max.ng. They are affordable and reliable.
- **Meet-Up:** For your first sales, you can meet in a safe, public place like a mall or petrol station. Prioritize your safety.
- **Friends & Family:** Leverage your network to help with drop-offs.

**3. Payment: Get Your Money Without Stories**
- **Bank Transfer is King:** Provide your account details.
- **THE GOLDEN RULE:** ALWAYS confirm payment alert on your phone BEFORE you hand over the item or give it to a dispatch rider. No alert, no item. This is non-negotiable.
`,
        actions: [
           { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
      },
    ]
  },
    {
    day: 5,
    title: 'Launch, Scale & Manage (The "Boss Level")',
    subtitle: 'From Side Hustle to Legacy',
    progress: 0,
    modules: [
      {
        id: 'module5-1',
        title: 'Module 5.1: Your Launch Plan',
        completed: false,
        content: {
          description: "The Grand Opening!",
          points: [
            "The 'Soft Launch': Tell your inner circle first and offer a 'Founder's Discount'.",
            "The Official Social Media Launch: Post your story and run a launch giveaway to grow your page quickly.",
            "Non-Negotiable Habit - RECORD KEEPING: Use a notebook or spreadsheet to track sales, profit, and expenses. You can't scale what you don't measure.",
          ]
        },
        detailedContent: `
The preparation is over. It's time to open your doors!

**Step 1: The "Soft Launch" to Your Inner Circle**
Before you tell the world, tell your network.
- Send a personal broadcast: "Hello friends and family! I've officially started [Your Business Name]! I'd be so grateful if you could check out my page."
- Offer them a "Founder's Discount": Give your first 10 customers a special 15% discount to reward their early support.

**Step 2: The Official Social Media Launch**
- **Create a Launch Post/Reel:** Tell your story. "I'm so excited to finally launch [Your Business Name]! My goal is to provide... [state your mission]. My first drop is this Friday!"
- **Run a Launch Giveaway:** This is a powerful way to grow your page quickly. "To celebrate my launch, I'm giving away [item]! To enter: 1. Follow my page. 2. Like this post. 3. Tag 3 friends."

**Step 3: The Non-Negotiable Habit - RECORD KEEPING**
This separates a hobby from a business.
- **The Simple Notebook Method:** Create columns for: Date | Item | Cost Price | Selling Price | Profit | Expenses.
- **The Digital Method (Recommended):** Use a free Excel or Google Sheet on your phone.
- **Why it's CRITICAL:** You will know exactly if you are making a profit and what your best-selling items are.
`,
        actions: [
          { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
      },
      {
        id: 'module5-2',
        title: 'Module 5.2: Reinvesting & Scaling Up',
        completed: false,
        content: {
          description: "How to Turn ₦10,000 into ₦100,000",
          points: [
            "The Reinvestment Cycle: Reinvest at least 80% of your profit back into buying more stock.",
            "Your Scaling Paths: Level up from Pick-n-Pay (Hustler) to buying bales (Manager) to becoming a known brand.",
            "Consistency is key to building a brand and growing your business over time.",
          ]
        },
        detailedContent: `
Your first profit is exciting! But do not make the number one mistake: DO NOT SPEND IT ALL. Your business is a baby that needs to be fed to grow.

**The Reinvestment Cycle:**
1.  Start with your capital (e.g., ₦10,000).
2.  Buy inventory and sell it.
3.  Calculate your profit (e.g., ₦6,200).
4.  **REINVEST** that entire profit (or at least 80% of it) back into buying more stock.
5.  Repeat. Your inventory and profit will get bigger each cycle.

**Your Scaling Paths:**
-   **Level 1 (The Hustler):** You start with Pick-n-Pay.
-   **Level 2 (The Manager):** After a few cycles, you have enough capital to buy a half-bale or full bale, increasing your profit margins.
-   **Level 3 (The Brand):** You become known for your niche. People seek you out. You can then consider a dedicated Instagram page or even a physical stand at a local market.

Remember: Consistency builds a brand. Keep showing up, keep posting quality content, and keep serving your customers well.
`,
        actions: [
          { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
        ],
      },
       {
        id: 'module5-3',
        title: 'Module 5.3: Final Q&A & Course Wrap-up',
        completed: false,
        content: {
          description: "You Are Not Alone! Review your 5-day journey and get ready to launch.",
          points: [
            "Recap: You've learned to find your niche, source, price, present, market, and now, launch.",
            "Final Motivation: The only thing left is to TAKE ACTION. Every successful Thrift Boss started where you are now.",
          ]
        },
        detailedContent: `
This is not goodbye! This is the start of your journey. Let's review:
-   **Day 1:** You found your niche and target customer.
-   **Day 2:** You learned how to source and sort like a pro.
-   **Day 3:** You mastered pricing and presentation.
-   **Day 4:** You built your sales and marketing engine.
-   **Day 5:** You are launching and planning to scale.

**Final Motivational Talk:** You have everything you need. The market is there. The demand is there. You have a step-by-step plan. The only thing left is to **TAKE ACTION.** You will make mistakes, and that's okay. Every successful Thrift Boss started where you are right now. Believe in yourself and start.

**Graduation: You Did It!**
Congratulations! You are now a Certified Thrift Boss! You will receive your digital certificate after submitting your final assignment. Go forth and conquer!
`,
        actions: [
           { label: 'Submit Final Assignment', icon: ClipboardList, type: 'assignment' },
        ],
        assignment: {
            title: 'Final Assignment: The Ultimate Thrift Boss Business Plan',
            instructions: "This is your final exam. This one-page plan is your blueprint for success. Fill it out completely.\n\n1. Business Name & Niche:\n2. Startup Budget & Sourcing Plan:\n3. Pricing Strategy (with an example calculation):\n4. Marketing Plan for Week 1:\n5. Your Goal for Month 1 (Financial & Customer goals):\n6. Your Big, Bold Goal for 6 Months:"
        }
      },
    ]
  },
  {
    day: 6,
    isBonus: true,
    title: 'How to Start with ₦10,000 - ₦20,000',
    subtitle: 'The Practical, Step-by-Step Breakdown',
    progress: 0,
    modules: [
      {
        id: 'bonus-module-1',
        title: 'The Practical, Step-by-Step Breakdown',
        completed: false,
        content: {
          description: "You have the fire in your belly and a small amount of capital. That's all you need! This section will show you exactly how to turn your ₦10,000 or ₦20,000 into a growing, profitable business.",
          points: [
            "The ₦10,000 Strategy (Pick-n-Pay): A breakdown of an ₦8k inventory budget to generate ~₦8k profit. REINVEST!",
            "The ₦20,000 Strategy (Mini-Bale Hustle): A breakdown of a ₦17k inventory budget for a half-bale, aiming for ~₦25k profit.",
            "Pro Tip - The 'Jumbo' Connection: Leverage friends/family traveling from abroad to source high-quality premium inventory.",
            "Mindset is Key: Starting small is about building a system. Master the process, repeat, and scale. Your journey begins now!",
          ]
        },
        detailedContent: `
You have the fire in your belly and a small amount of capital. That's all you need!

**The ₦10,000 Strategy (The "Pick-n-Pay Starter Pack")**
This is the safest way to start because it eliminates risk.
- **Budget Breakdown:**
  - Capital for Clothes: ₦8,000
  - Transportation: ₦1,000
  - Cleaning & Prep: ₦1,000
- **Sourcing Plan:** Use the Pick-n-Pay method to carefully select 8-10 individual high-quality items in your niche.
- **Profit Calculation:**
  - Aim to sell each item for an average of ₦1,800.
  - Total Sales: 10 items x ₦1,800 = ₦18,000
  - **Profit: ₦18,000 - ₦10,000 = ₦8,000**
- **THE GOLDEN RULE:** REINVEST this ₦8,000 profit to buy more stock!

**The ₦20,000 Strategy (The "Mini-Bale Hustle")**
For those ready for a bigger challenge and higher rewards.
- **Budget Breakdown:**
  - Capital for Clothes: ₦17,000 (for a half-bale)
  - Transportation: ₦2,000
  - Cleaning & Prep: ₦1,000
- **Sourcing Plan:** Go to a major market like Idumota (Lagos) and buy a "half-bale" of your specific niche. It could contain 25-35 items.
- **Profit Calculation:**
  - You now have approx. 30 items.
  - Aim to sell each item for an average of ₦1,500.
  - Total Sales: 30 items x ₦1,500 = ₦45,000
  - **Profit: ₦45,000 - ₦20,000 = ₦25,000**
- **YOUR NEXT MOVE:** Reinvest ₦20,000 of that profit to buy an even larger bale.

**A Word on Mindset**
Starting small is about building a system. Learn the process, understand your customer, and master your craft. That first profit is proof that your system works. Your job is to repeat and scale that system.
`,
        actions: [
            { label: 'Read Full Lesson', icon: BookOpen, type: 'read_lesson' },
            { label: 'Download Budget Template', icon: FileDown, type: 'ppt' },
        ],
      }
    ]
  }
]};
