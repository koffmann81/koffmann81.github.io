// Add questions by category below. Keep each id unique.
// Each question needs: id, prompt, options (4 strings), answer (zero-based index), and explanation.
window.QUIZ_CONTENT = [
  {
    id: "general",
    title: "General knowledge",
    shortTitle: "General",
    symbol: "✳",
    questions: [
      { id: "general-mercury", prompt: "Which planet has the shortest year?", options: ["Mars", "Mercury", "Venus", "Earth"], answer: 1, explanation: "Mercury circles the Sun in about 88 Earth days, the shortest orbit of any planet." },
      { id: "general-plants", prompt: "Which gas do plants take in from the air during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, explanation: "Plants use carbon dioxide, water, and light to make sugars. They release oxygen as a by-product." },
      { id: "general-ocean", prompt: "Which ocean contains the Mariana Trench, the deepest known oceanic trench?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, explanation: "The Mariana Trench lies in the western Pacific Ocean." },
      { id: "general-resistance", prompt: "What is the SI unit of electrical resistance?", options: ["Watt", "Volt", "Ohm", "Ampere"], answer: 2, explanation: "Electrical resistance is measured in ohms, named after physicist Georg Ohm." },
      { id: "general-octopus", prompt: "How many hearts does an octopus have?", options: ["One", "Two", "Three", "Four"], answer: 2, explanation: "An octopus has three hearts: two pump blood to the gills and one pumps it to the rest of the body." },
      { id: "general-atmosphere", prompt: "Which gas makes up most of Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], answer: 1, explanation: "Nitrogen makes up about 78% of the atmosphere; oxygen is about 21%." },
      { id: "general-prime", prompt: "Which number is prime?", options: ["87", "91", "97", "99"], answer: 2, explanation: "97 has no positive divisors other than 1 and itself. The others are composite: 87 = 3 × 29, 91 = 7 × 13, and 99 = 9 × 11." },
      { id: "general-liver", prompt: "What is the largest internal organ in the human body?", options: ["Liver", "Lung", "Brain", "Stomach"], answer: 0, explanation: "The liver is the largest internal organ. It performs hundreds of functions, including processing nutrients and producing bile." }
    ]
  },
  {
    id: "fixed-income",
    title: "Fixed income",
    shortTitle: "Fixed income",
    symbol: "↗",
    questions: [
      { id: "fi-rates-price", prompt: "If market interest rates rise, what usually happens to the price of an existing fixed-rate bond?", options: ["It rises", "It falls", "It stays exactly the same", "It becomes its face value"], answer: 1, explanation: "New bonds now offer higher rates, so an older fixed-rate bond generally needs a lower price to compete. The relationship is usually inverse. Source: Investor.gov." , source: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86" },
      { id: "fi-discount", prompt: "A bond with a face value of $1,000 is trading for $950. It is trading…", options: ["At par", "At a premium", "At a discount", "At maturity"], answer: 2, explanation: "A price below face value is called a discount. A price above face value is a premium." },
      { id: "fi-coupon", prompt: "A bond has a 4% annual coupon rate and a $1,000 face value. Assuming annual payments, how much is one year's coupon?", options: ["$4", "$40", "$400", "$1,040"], answer: 1, explanation: "4% of $1,000 is $40. The coupon rate is applied to face value, even if the bond trades at a different price." },
      { id: "fi-duration", prompt: "All else equal, what does a higher bond duration generally indicate?", options: ["Greater sensitivity to interest-rate changes", "Lower sensitivity to interest-rate changes", "A higher credit rating", "A shorter time to maturity in every case"], answer: 0, explanation: "Duration is a measure of interest-rate sensitivity. A higher duration generally means the bond's price will move more for a given change in yields." , source: "https://syndication.finra.org/content/duration-what-interest-rate-hike-could-do-your-bond-portfolio" },
      { id: "fi-spread", prompt: "A corporate bond's credit spread is most commonly measured against…", options: ["A comparable government bond yield", "The stock market's daily return", "The bond's face value", "The inflation rate from ten years ago"], answer: 0, explanation: "A spread compares the bond's yield with a benchmark yield of similar maturity. It can reflect credit risk and other factors, including liquidity." },
      { id: "fi-callable", prompt: "What can happen when an issuer calls a callable bond?", options: ["The investor must extend its maturity", "The issuer repays it early, leaving the investor to reinvest", "Its coupon automatically doubles", "It can no longer be sold"], answer: 1, explanation: "A call lets the issuer repay the bond before its stated maturity. The investor then has to decide what to do with the returned principal; this is called reinvestment risk." , source: "https://www.investor.gov/introduction-investing/investing-basics/glossary/callable-or-redeemable-bonds" },
      { id: "fi-inflation", prompt: "Why can inflation hurt someone receiving fixed coupon payments?", options: ["It can reduce what those fixed payments buy", "It guarantees the issuer will default", "It changes the bond's face value every day", "It removes interest-rate risk"], answer: 0, explanation: "If prices rise while payments stay fixed, each payment may buy less. This is purchasing-power, or inflation, risk." },
      { id: "fi-credit-risk", prompt: "What is credit risk for a bond?", options: ["The risk that the issuer cannot make promised payments", "The risk that inflation stays at zero", "The risk that the bond matures early by schedule", "The risk that coupon payments are paid in a different currency"], answer: 0, explanation: "Credit risk is the possibility that the issuer misses or cannot make interest or principal payments. It is distinct from interest-rate risk." }
    ]
  },
  {
    id: "capitals",
    title: "Difficult capitals",
    shortTitle: "Capitals",
    symbol: "⌖",
    questions: [
      { id: "capital-palau", prompt: "What is the capital of Palau?", options: ["Koror", "Ngerulmud", "Majuro", "Hagåtña"], answer: 1, explanation: "Ngerulmud is Palau's capital, on Babeldaob island. Koror is the country's largest city." },
      { id: "capital-cote-divoire", prompt: "What is the political capital of Côte d'Ivoire?", options: ["Abidjan", "Bouaké", "Yamoussoukro", "San-Pédro"], answer: 2, explanation: "Yamoussoukro is the political capital. Abidjan remains the country's largest city and main economic centre." },
      { id: "capital-belize", prompt: "What is the capital of Belize?", options: ["Belize City", "Belmopan", "San Ignacio", "Orange Walk"], answer: 1, explanation: "Belmopan became Belize's capital in 1970, after a hurricane severely damaged Belize City." },
      { id: "capital-bhutan", prompt: "What is the capital of Bhutan?", options: ["Paro", "Punakha", "Thimphu", "Phuntsholing"], answer: 2, explanation: "Thimphu is Bhutan's capital and largest city." },
      { id: "capital-tonga", prompt: "What is the capital of Tonga?", options: ["Nuku'alofa", "Apia", "Suva", "Port Vila"], answer: 0, explanation: "Nuku'alofa is on the island of Tongatapu and is Tonga's capital." },
      { id: "capital-kyrgyzstan", prompt: "What is the capital of Kyrgyzstan?", options: ["Dushanbe", "Bishkek", "Tashkent", "Almaty"], answer: 1, explanation: "Bishkek is Kyrgyzstan's capital. Almaty, one of the distractors, is in neighbouring Kazakhstan." },
      { id: "capital-brunei", prompt: "What is the capital of Brunei?", options: ["Bandar Seri Begawan", "Kota Kinabalu", "Miri", "Kuching"], answer: 0, explanation: "Bandar Seri Begawan is Brunei's capital, on the island of Borneo." },
      { id: "capital-madagascar", prompt: "What is the capital of Madagascar?", options: ["Toamasina", "Antsirabe", "Mahajanga", "Antananarivo"], answer: 3, explanation: "Antananarivo, often shortened to Tana, is Madagascar's capital and largest city." }
    ]
  },
  {
    id: "math",
    title: "A math problem",
    shortTitle: "Math",
    symbol: "＋",
    questions: [
      { id: "math-product", prompt: "What is 18 × 24?", options: ["412", "422", "432", "442"], answer: 2, explanation: "18 × 24 = 18 × (20 + 4) = 360 + 72 = 432." },
      { id: "math-order", prompt: "What is 84 ÷ 7 + 6 × 3?", options: ["30", "54", "18", "42"], answer: 0, explanation: "Do division and multiplication before addition: 84 ÷ 7 = 12 and 6 × 3 = 18, so the total is 30." },
      { id: "math-fraction", prompt: "What is 3/5 of 45?", options: ["18", "27", "30", "36"], answer: 1, explanation: "First divide 45 by 5 to get 9; then multiply 9 by 3. The answer is 27." },
      { id: "math-sequence", prompt: "What number comes next? 3, 7, 15, 31, …", options: ["47", "55", "62", "63"], answer: 3, explanation: "Each number is doubled and then increased by 1: 3 → 7 → 15 → 31 → 63." },
      { id: "math-perimeter", prompt: "A rectangle is 12 cm long and 7 cm wide. What is its perimeter?", options: ["19 cm", "38 cm", "84 cm", "168 cm"], answer: 1, explanation: "Perimeter = 2 × (length + width) = 2 × (12 + 7) = 38 cm." },
      { id: "math-discount", prompt: "A $150 item is reduced by 20%. What is the new price?", options: ["$120", "$125", "$130", "$135"], answer: 0, explanation: "20% of $150 is $30. Subtract the discount: $150 − $30 = $120." },
      { id: "math-equation", prompt: "If 2x + 9 = 31, what is x?", options: ["9", "10", "11", "20"], answer: 2, explanation: "Subtract 9 from both sides: 2x = 22. Divide by 2: x = 11." },
      { id: "math-die", prompt: "You roll a fair six-sided die. What is the probability of rolling an even number?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, explanation: "Three of the six equally likely outcomes (2, 4, and 6) are even, so the probability is 3/6 = 1/2." }
    ]
  }
];
