import { useState } from "react";

const days = [
  {
    day: "Monday",
    meals: {
      breakfast: { name: "Coconut Scramble", desc: "3 eggs scrambled in coconut oil with spinach, garlic, and cherry tomatoes.", time: "10 min", serves: "1", ingredients: ["3 large eggs","1 tbsp coconut oil","1 large handful baby spinach","2 garlic cloves, minced","6–8 cherry tomatoes, halved","Sea salt & black pepper"], steps: ["Heat coconut oil in a non-stick pan over medium heat.","Add minced garlic and sauté 30 seconds until fragrant.","Add cherry tomatoes and cook 1–2 min until they begin to soften.","Add spinach and stir until wilted, about 1 min.","Crack in eggs, season with salt and pepper, and scramble gently until just set.","Serve immediately with black coffee or ginger tea."] },
      lunch: { name: "Power Salad", desc: "Mixed greens, grilled chicken thigh, avocado, cucumber, pumpkin seeds, olive oil + ACV dressing.", time: "20 min", serves: "1", ingredients: ["1 boneless skin-on chicken thigh","3 large handfuls mixed greens","½ avocado, sliced","½ cucumber, sliced","2 tbsp pumpkin seeds","2 tbsp extra virgin olive oil","1 tbsp apple cider vinegar","Sea salt, black pepper, garlic powder"], steps: ["Season chicken with salt, pepper, and garlic powder on both sides.","Cook chicken skin-side down 6–7 min until golden. Flip and cook 5–6 min more. Rest 3 min, then slice.","Whisk olive oil, ACV, salt, and pepper for the dressing.","Arrange greens, avocado, cucumber, and pumpkin seeds in a bowl.","Top with sliced chicken and drizzle dressing over everything."] },
      dinner: { name: "Garlic Butter Salmon", desc: "Wild salmon pan-seared in garlic butter, with roasted broccoli and a side of sauerkraut.", time: "25 min", serves: "1–2", ingredients: ["1–2 wild-caught salmon fillets","2 tbsp butter","3 garlic cloves, minced","Juice of ½ lemon","1 head broccoli, cut into florets","2 tbsp olive oil","Sea salt & black pepper","¼ cup sauerkraut (to serve)"], steps: ["Preheat oven to 425°F (220°C). Toss broccoli with olive oil, salt, and pepper. Roast 18–20 min.","Pat salmon dry and season with salt and pepper.","Heat butter in a pan. Add garlic and stir 30 seconds. Cook salmon 3–4 min per side, basting with butter.","Squeeze lemon over salmon in the final minute.","Plate with broccoli and sauerkraut on the side."] },
      snack: { name: "Olives + Cheese", desc: "A handful of mixed olives and 2 slices of hard cheese.", time: "2 min", serves: "1", ingredients: ["Small handful mixed olives","2 slices aged cheddar or gouda"], steps: ["Serve together. No cooking required."] },
    },
  },
  {
    day: "Tuesday",
    meals: {
      breakfast: { name: "Kefir Bowl", desc: "Plain full-fat kefir with blueberries, crushed walnuts, and cinnamon.", time: "5 min", serves: "1", ingredients: ["¾ cup plain full-fat kefir","Small handful fresh blueberries","2 tbsp crushed walnuts","Pinch of cinnamon"], steps: ["Pour kefir into a bowl.","Top with blueberries and crushed walnuts.","Dust with cinnamon and serve."] },
      lunch: { name: "Tuna Lettuce Wraps", desc: "Wild tuna mixed with mayo, celery, and lemon, wrapped in romaine with avocado.", time: "10 min", serves: "1", ingredients: ["1 can wild tuna, drained","1½ tbsp sugar-free mayonnaise","1 celery stalk, finely diced","Juice of ½ lemon","Sea salt & black pepper","4 large romaine lettuce leaves","½ avocado, sliced"], steps: ["Drain and flake tuna into a bowl.","Mix in mayo, diced celery, and lemon juice. Season with salt and pepper.","Spoon tuna mixture into romaine leaves.","Top with sliced avocado and an extra squeeze of lemon."] },
      dinner: { name: "Ginger Beef Stir-Fry", desc: "Grass-fed beef strips stir-fried with broccoli, bok choy, ginger, garlic, and coconut aminos.", time: "20 min", serves: "2", ingredients: ["300g grass-fed beef, sliced thin","1 head broccoli, florets","1 head bok choy, chopped","3 garlic cloves, minced","1 tbsp fresh ginger, grated","2 tbsp coconut aminos","1 tbsp sesame oil","1 tbsp coconut oil","Sea salt & black pepper"], steps: ["Slice beef thin and season lightly.","Heat coconut oil in a wok over high heat. Cook beef 2–3 min, set aside.","Add garlic and ginger — stir 30 seconds. Add broccoli, stir-fry 3–4 min. Add bok choy 2 min more.","Return beef to pan, add coconut aminos, toss well.","Drizzle sesame oil over. Serve immediately."] },
      snack: { name: "Hard-Boiled Eggs", desc: "2 hard-boiled eggs with sea salt and hot sauce.", time: "12 min", serves: "1", ingredients: ["2 large eggs","Sea salt","Sugar-free hot sauce"], steps: ["Place eggs in a pot, cover with cold water by 1 inch.","Simmer 10 min. Transfer to ice water, peel, and serve."] },
    },
  },
  {
    day: "Wednesday",
    meals: {
      breakfast: { name: "Bacon & Egg Cups", desc: "Bacon-lined muffin cups filled with eggs and baked until set.", time: "25 min", serves: "2", ingredients: ["6 slices nitrate-free bacon","6 large eggs","Sea salt & black pepper","Optional: diced peppers or spinach"], steps: ["Preheat oven to 375°F (190°C). Grease a muffin tin.","Line each cup with a slice of bacon.","Add optional fillings, crack one egg into each cup. Season.","Bake 15–18 min until whites are set."] },
      lunch: { name: "Greek Bowl", desc: "Ground lamb or beef over cauliflower rice with cucumber, olives, feta, and olive oil.", time: "25 min", serves: "2", ingredients: ["300g ground lamb or beef","½ head cauliflower, riced","3 garlic cloves, minced","1 tsp dried oregano","½ tsp cumin","½ cucumber, diced","¼ cup mixed olives","50g feta cheese","2 tbsp olive oil","Juice of ½ lemon"], steps: ["Sauté cauliflower rice in olive oil 5 min. Set aside.","Brown ground meat with garlic, oregano, and cumin.","Mix cucumber, olives, olive oil, and lemon.","Assemble: cauliflower rice, meat, cucumber-olive mix, crumbled feta."] },
      dinner: { name: "Lemon Herb Chicken Thighs", desc: "Baked chicken thighs with garlic, lemon, and rosemary. Side of roasted zucchini and mushrooms.", time: "45 min", serves: "2", ingredients: ["4 bone-in skin-on chicken thighs","4 garlic cloves, minced","Zest and juice of 1 lemon","2 sprigs rosemary","3 tbsp olive oil","2 zucchini, sliced","200g mushrooms, halved","Sea salt & black pepper"], steps: ["Preheat oven to 425°F (220°C).","Mix garlic, lemon zest, lemon juice, rosemary, olive oil, salt, pepper into a paste. Rub over chicken.","Toss vegetables with olive oil, salt, pepper. Nestle chicken skin-side up among vegetables.","Roast 35–40 min until golden and cooked through."] },
      snack: { name: "Almond Butter Celery", desc: "Celery sticks with natural almond butter.", time: "3 min", serves: "1", ingredients: ["3–4 celery stalks","1–2 tbsp natural almond butter"], steps: ["Cut celery into sticks. Spread almond butter. Eat."] },
    },
  },
  {
    day: "Thursday",
    meals: {
      breakfast: { name: "Smoked Salmon Eggs", desc: "Poached eggs over smoked salmon with capers, red onion, and lemon.", time: "15 min", serves: "1", ingredients: ["2 large eggs","80g smoked salmon","1 tbsp capers","¼ red onion, thinly sliced","Juice of ½ lemon","Fresh dill (optional)","1 tsp white vinegar"], steps: ["Bring water to a gentle simmer with white vinegar.","Poach eggs 3–4 min for runny yolk.","Arrange smoked salmon on plate with capers and red onion.","Place poached eggs on top, squeeze lemon over everything."] },
      lunch: { name: "Cauliflower Soup", desc: "Roasted cauliflower blended with chicken broth, garlic, and coconut cream. Topped with pumpkin seeds.", time: "40 min", serves: "2", ingredients: ["1 head cauliflower, florets","1 whole head garlic","2 cups chicken broth","½ cup coconut cream","2 tbsp olive oil","Sea salt & black pepper","2 tbsp pumpkin seeds","Pinch of nutmeg"], steps: ["Roast cauliflower and wrapped garlic head at 400°F for 30 min.","Squeeze roasted garlic out of skins.","Blend cauliflower, garlic, and broth until smooth.","Stir in coconut cream and nutmeg. Heat through. Top with pumpkin seeds."] },
      dinner: { name: "Pork Belly & Kimchi", desc: "Slow-roasted pork belly with fermented kimchi and sautéed bok choy.", time: "2.5 hrs", serves: "2–3", ingredients: ["500g skin-on pork belly","Sea salt, black pepper, garlic powder","1 cup fermented kimchi (raw)","1 head bok choy, halved","3 garlic cloves, minced","1 tbsp sesame oil","1 tbsp coconut oil"], steps: ["Score pork skin. Rub with sea salt. Season underside with salt, pepper, garlic powder.","Roast at 325°F for 2 hours. Crank to 450°F for 20–30 min to crackle.","Sauté bok choy in coconut oil with garlic 3–4 min. Drizzle sesame oil.","Serve with kimchi on the side — don't heat it, keep it raw."] },
      snack: { name: "Walnuts + Blueberries", desc: "A small handful of walnuts and fresh blueberries.", time: "1 min", serves: "1", ingredients: ["Small handful walnuts","Small bowl fresh blueberries"], steps: ["Combine in a bowl. No prep needed."] },
    },
  },
  {
    day: "Friday",
    meals: {
      breakfast: { name: "Veggie Omelette", desc: "3-egg omelette with mushrooms, peppers, spinach, and goat cheese.", time: "15 min", serves: "1", ingredients: ["3 large eggs","1 tbsp butter","½ cup mushrooms, sliced","¼ bell pepper, diced","Handful baby spinach","30g goat cheese","Sea salt & black pepper"], steps: ["Whisk eggs with salt and pepper.","Sauté mushrooms, peppers, spinach in butter. Set aside.","Pour eggs into pan, pull edges in. Add vegetables and goat cheese to one half.","Fold omelette over and slide onto a plate."] },
      lunch: { name: "Steak Salad", desc: "Sliced flank steak over arugula with parmesan, walnuts, olive oil, and ACV.", time: "20 min", serves: "1–2", ingredients: ["200g flank steak","3 large handfuls arugula","Shaved parmesan","2 tbsp walnuts, chopped","3 tbsp extra virgin olive oil","1 tbsp apple cider vinegar","1 tsp Dijon mustard","Sea salt & black pepper"], steps: ["Season steak generously. Cook in hot pan 3–4 min per side for medium-rare. Rest 5 min.","Whisk olive oil, ACV, and Dijon for dressing.","Slice steak thin against the grain over arugula.","Top with walnuts and parmesan. Drizzle dressing."] },
      dinner: { name: "Coconut Curry Shrimp", desc: "Shrimp in coconut milk curry with ginger, garlic, turmeric, and zucchini over cauliflower rice.", time: "30 min", serves: "2", ingredients: ["300g wild shrimp, peeled and deveined","1 can (400ml) full-fat coconut milk","2 zucchini, diced","4 garlic cloves, minced","1 tbsp fresh ginger, grated","1 tsp turmeric","1 tsp cumin","1 tbsp coconut oil","Juice of ½ lime","Fresh cilantro","— Cauliflower Rice —","1 small head cauliflower (or 2 cups pre-riced)","1 tbsp coconut oil","2 garlic cloves, minced (optional)","Pinch of sea salt"], steps: ["Cauliflower rice first: cut cauliflower into florets and pulse in a food processor until it resembles rice-sized crumbles. Don't over-process — you want texture, not mush. Alternatively, use a box grater.","Heat 1 tbsp coconut oil in a pan over medium-high heat. Add optional garlic and stir 30 seconds. Add riced cauliflower and a pinch of salt. Sauté 5–6 min, stirring occasionally, until tender and lightly golden. Set aside and keep warm.","In a separate deep pan, heat remaining coconut oil over medium heat. Add garlic and ginger, cook 1 min until fragrant.","Add turmeric and cumin. Stir 30 seconds until fragrant.","Add zucchini and cook 3–4 min, stirring occasionally.","Pour in coconut milk. Bring to a simmer and cook 5 min.","Add shrimp and cook 3–4 min until pink and just cooked through. Don't overcook — shrimp go rubbery fast.","Squeeze lime juice over the curry. Taste and adjust seasoning.","Serve curry over a bed of cauliflower rice. Garnish generously with fresh cilantro."] },
      snack: { name: "Cheese + Pepperoni", desc: "2 oz hard cheese with nitrate-free pepperoni slices.", time: "2 min", serves: "1", ingredients: ["2 oz aged cheddar or gouda","A few slices nitrate-free pepperoni"], steps: ["Slice and serve. No prep required."] },
    },
  },
  {
    day: "Saturday",
    meals: {
      breakfast: { name: "Full Keto Fry-Up", desc: "Bacon, eggs, sautéed mushrooms, tomatoes, and wilted spinach.", time: "20 min", serves: "1–2", ingredients: ["3–4 slices nitrate-free bacon","2–3 eggs","1 cup mushrooms, sliced","6–8 cherry tomatoes","2 large handfuls spinach","1 tbsp butter or coconut oil"], steps: ["Cook bacon until crispy. Keep fat in pan.","Sauté mushrooms until golden. Add tomatoes 2 min. Add spinach and wilt.","Fry or scramble eggs in a separate pan.","Plate everything together."] },
      lunch: { name: "Avocado Chicken Bowl", desc: "Shredded rotisserie chicken with avocado, lime, cilantro, and jalapeño.", time: "10 min", serves: "1–2", ingredients: ["1.5 cups shredded rotisserie chicken","1 ripe avocado, diced","Juice of 1 lime","Fresh cilantro, chopped","½ jalapeño, finely diced","2 tbsp olive oil","Sea salt & black pepper"], steps: ["Shred chicken into bite-sized pieces.","Combine chicken, avocado, jalapeño, and cilantro.","Drizzle with olive oil and lime juice. Season. Toss gently."] },
      dinner: { name: "Herb Crusted Rack of Lamb", desc: "Lamb rack with garlic-herb crust, roasted asparagus, and Greek yogurt garlic dip.", time: "45 min", serves: "2", ingredients: ["1 rack of lamb (frenched)","3 garlic cloves, minced","2 tbsp fresh rosemary, chopped","1 tbsp fresh thyme","2 tbsp olive oil","Sea salt & black pepper","1 bunch asparagus","½ cup plain Greek yogurt","1 garlic clove, grated","Juice of ¼ lemon"], steps: ["Make herb paste: garlic, rosemary, thyme, olive oil, salt, pepper. Rub over lamb.","Sear lamb fat-side down 2–3 min. Transfer to 425°F oven, roast 15–18 min.","Rest 10 min. Roast asparagus 10–12 min alongside.","Mix yogurt, grated garlic, lemon for dip. Serve alongside."] },
      snack: { name: "Greek Yogurt", desc: "Plain full-fat Greek yogurt with coconut oil and cinnamon.", time: "3 min", serves: "1", ingredients: ["½ cup plain full-fat Greek yogurt","1 tsp coconut oil, melted","Pinch of cinnamon"], steps: ["Spoon yogurt into a bowl. Drizzle coconut oil and dust with cinnamon."] },
    },
  },
  {
    day: "Sunday",
    meals: {
      breakfast: { name: "Chia Coconut Pudding", desc: "Chia seeds soaked overnight in coconut milk with vanilla and cinnamon. Topped with blueberries.", time: "5 min + overnight", serves: "1", ingredients: ["3 tbsp chia seeds","¾ cup full-fat coconut milk","¼ tsp vanilla extract","½ tsp cinnamon","Pinch of sea salt","Small handful blueberries"], steps: ["Mix chia seeds, coconut milk, vanilla, cinnamon, and salt. Stir twice.","Refrigerate overnight.","In the morning, stir and top with blueberries."] },
      lunch: { name: "Sardine & Egg Plate", desc: "Sardines in olive oil with hard-boiled eggs, cucumber, cherry tomatoes, and sea salt.", time: "12 min", serves: "1", ingredients: ["1 can sardines in olive oil","2 hard-boiled eggs","½ cucumber, sliced","Handful cherry tomatoes, halved","Sea salt & black pepper","Squeeze of lemon"], steps: ["Boil eggs if not done (10 min simmer, peel).","Arrange sardines on a plate with their oil.","Add cucumber, tomatoes, halved eggs. Season with salt, pepper, lemon."] },
      dinner: { name: "Sunday Roast Chicken", desc: "Whole roasted chicken with garlic butter under the skin, with roasted cauliflower, carrots, and Brussels sprouts.", time: "1 hr 30 min", serves: "3–4", ingredients: ["1 whole chicken (~1.5kg)","4 tbsp butter, softened","4 garlic cloves, minced","1 tbsp rosemary or thyme","1 lemon, halved","1 head cauliflower, florets","3–4 carrots, halved","300g Brussels sprouts, halved","3 tbsp olive oil","Sea salt & black pepper"], steps: ["Mix butter, garlic, herbs. Push under skin and rub over outside. Season generously.","Stuff lemon halves inside cavity.","Toss vegetables with olive oil, salt, pepper in a roasting pan.","Place chicken on top. Roast at 425°F for ~80 min. Rest 15 min before carving."] },
      snack: { name: "Pumpkin Seed Mix", desc: "Roasted pumpkin seeds with sea salt and macadamia nuts.", time: "2 min", serves: "1", ingredients: ["2 tbsp roasted pumpkin seeds","Small handful macadamia nuts","Pinch of sea salt"], steps: ["Combine in a small bowl. Serve."] },
    },
  },
];

const snacks = [
  { name: "Good Protein All-in-One Shake", emoji: "🥤", badge: "✅ Antifungal Approved", badgeColor: "#166534", badgeBg: "#DCFCE7", time: "2 min", calories: "170", protein: "21g", sugar: "0g", desc: "Zero sugar, plant-based, and loaded with antifungal ingredients including coconut milk powder (caprylic acid), maitake & shiitake mushrooms, chlorella, and the probiotic Bacillus subtilis.", highlights: [{ icon: "🥥", text: "Coconut milk powder — caprylic acid actively fights fungal cell walls" },{ icon: "🍄", text: "Maitake & shiitake mushroom — powerful immune + antifungal support" },{ icon: "🌿", text: "Chlorella, spinach, kale, broccoli — alkalizing greens" },{ icon: "🫐", text: "Camu camu, aronia, sea buckthorn — high antioxidant load" },{ icon: "🦠", text: "Bacillus subtilis — probiotic strain that competes against fungal overgrowth" }], howToUse: ["Mix 1 rounded scoop with 400ml cold water or unsweetened coconut/almond milk","Best used as a breakfast swap or post-workout snack","Do NOT mix with fruit juice or sweetened milk","Can blend with a handful of spinach and some blueberries for a full antifungal smoothie"], warning: "Processed in a facility with wheat, milk, eggs, fish, soy, peanuts, tree nuts, and sesame." },
  { name: "Olives + Hard Cheese", emoji: "🫒", badge: "⚡ Quick & Easy", badgeColor: "#92400E", badgeBg: "#FEF3C7", time: "2 min", calories: "~180", protein: "8g", sugar: "0g", desc: "Olives provide oleic acid which inhibits fungal growth, while hard aged cheeses are very low in lactose.", highlights: [{ icon: "🫒", text: "Oleic acid in olives inhibits fungal transformation" },{ icon: "🧀", text: "Aged cheese is very low lactose — easier on gut than fresh cheese" }], howToUse: ["Grab a small handful of mixed olives","Pair with 2 slices of aged cheddar, gouda, or manchego"], warning: null },
  { name: "Hard-Boiled Eggs + Hot Sauce", emoji: "🥚", badge: "💪 High Protein", badgeColor: "#1D4ED8", badgeBg: "#DBEAFE", time: "12 min", calories: "~140", protein: "12g", sugar: "0g", desc: "Simple, portable, and loaded with choline and complete protein. Prep a batch at the start of the week.", highlights: [{ icon: "🥚", text: "Complete protein with all essential amino acids" },{ icon: "🌶️", text: "Capsaicin in hot sauce has mild antifungal properties" }], howToUse: ["Boil a batch of 6 eggs at start of week (simmer 10 min, ice bath, peel, refrigerate)","Grab 2 eggs when you need a snack","Season with sea salt and sugar-free hot sauce"], warning: null },
  { name: "Almond Butter + Celery", emoji: "🥜", badge: "🌱 Plant-Based", badgeColor: "#065F46", badgeBg: "#D1FAE5", time: "3 min", calories: "~160", protein: "5g", sugar: "1g", desc: "Crunchy and filling. Choose brands with zero added sugar or oil.", highlights: [{ icon: "🌿", text: "Celery is alkalizing and anti-inflammatory" },{ icon: "🥜", text: "Almond butter provides vitamin E, magnesium, and healthy monounsaturated fats" }], howToUse: ["Cut 3–4 celery stalks into sticks","Dip or spread 1–2 tbsp natural almond butter","Check label: ingredients should be almonds only, or almonds + salt"], warning: "Avoid peanut butter — peanuts are high in aflatoxins which can worsen fungal issues." },
  { name: "Greek Yogurt + Coconut Oil + Cinnamon", emoji: "🥛", badge: "🦠 Probiotic", badgeColor: "#6B21A8", badgeBg: "#F3E8FF", time: "3 min", calories: "~150", protein: "15g", sugar: "4g", desc: "Plain full-fat Greek yogurt is one of the best daily probiotic sources. Coconut oil adds caprylic acid and cinnamon has natural antifungal properties.", highlights: [{ icon: "🦠", text: "Live cultures actively compete with Candida and fungal overgrowth" },{ icon: "🥥", text: "Caprylic acid in coconut oil disrupts fungal cell membranes" },{ icon: "🌿", text: "Cinnamon has documented antifungal activity" }], howToUse: ["Use ONLY plain, full-fat Greek yogurt","Spoon ½ cup into a bowl","Drizzle 1 tsp melted coconut oil and dust with cinnamon"], warning: "Avoid any yogurt with added fruit, honey, or granola — the sugar negates the benefits." },
  { name: "Pumpkin Seeds + Macadamia Nuts", emoji: "🌰", badge: "🧄 Antifungal", badgeColor: "#92400E", badgeBg: "#FEF3C7", time: "1 min", calories: "~200", protein: "7g", sugar: "1g", desc: "Pumpkin seeds are one of the most antifungal snacks available — rich in zinc and cucurbitin.", highlights: [{ icon: "🌰", text: "Cucurbitin in pumpkin seeds has direct antifungal and anti-parasitic action" },{ icon: "⚡", text: "High zinc content supports immune function and skin/nail health" }], howToUse: ["2 tbsp raw or roasted pumpkin seeds (no sugar coating)","Small handful macadamia nuts","Season with sea salt if plain"], warning: null },
  { name: "Walnuts + Fresh Blueberries", emoji: "🫐", badge: "🧠 Brain Food", badgeColor: "#1D4ED8", badgeBg: "#DBEAFE", time: "1 min", calories: "~180", protein: "4g", sugar: "5g", desc: "Walnuts reduce the inflammation that allows fungal infections to thrive. Blueberries are the lowest-sugar fruit.", highlights: [{ icon: "🧠", text: "Walnuts are richest nut source of omega-3 ALA — reduces systemic inflammation" },{ icon: "🫐", text: "Blueberries: lowest GI of any fruit, high in pterostilbene which has antifungal action" }], howToUse: ["Small handful (7–8) walnut halves","Small bowl of fresh blueberries","Eat together — no prep needed"], warning: "Keep portions controlled — even low-sugar fruits add up." },
];

const fiberSnacks = [
  {
    name: "Chia Seed Gut Pudding",
    emoji: "🌱",
    fiber: "10g",
    time: "5 min + 2 hrs",
    calories: "~180",
    sugar: "1g",
    badge: "🏆 Highest Fiber",
    badgeColor: "#166534",
    badgeBg: "#DCFCE7",
    desc: "Chia seeds are the single most fiber-dense food on this plan. 2 tbsp delivers 10g of soluble fiber — the kind that absorbs water, swells into a gel, and physically moves things through your gut. This is your constipation fix #1.",
    why: ["Soluble fiber forms a gel that lubricates and moves stool through the colon","Chia swells to 10x its size — keeps things moving without cramping","Coconut milk adds fat that stimulates the gut motility reflex","No sugar — safe for antifungal protocol"],
    howToUse: ["Combine 2 tbsp chia seeds + ¾ cup full-fat coconut milk + pinch of cinnamon in a jar","Stir well, wait 5 min, stir again","Refrigerate at least 2 hours or overnight","Eat cold — the gelled texture is what works. Top with a few blueberries."],
    tip: "Drink a full glass of water immediately after eating chia — the fiber needs water to activate. Without it, the opposite can happen.",
    warning: null,
  },
  {
    name: "Avocado + Pumpkin Seed Bowl",
    emoji: "🥑",
    fiber: "9g",
    time: "3 min",
    calories: "~280",
    sugar: "1g",
    badge: "💧 Gut Lubricant",
    badgeColor: "#065F46",
    badgeBg: "#D1FAE5",
    desc: "Half an avocado is one of the best constipation foods — it contains both soluble AND insoluble fiber plus healthy fat that literally lubricates your digestive tract. Add pumpkin seeds for crunch and extra magnesium (nature's laxative mineral).",
    why: ["Avocado has ~6–7g fiber per half, both soluble and insoluble","Healthy fats in avocado stimulate bile production which moves the bowel","Magnesium in pumpkin seeds relaxes intestinal muscles — a natural laxative effect","Zero sugar, fully antifungal-safe"],
    howToUse: ["Halve an avocado and remove the pit","Sprinkle 2 tbsp pumpkin seeds directly into the hollow","Add a squeeze of lemon, pinch of sea salt, and a drizzle of olive oil","Eat with a spoon straight from the skin"],
    tip: "Eat this daily until things normalize. Avocado every day is not too much on this plan — the fat is your friend right now.",
    warning: null,
  },
  {
    name: "Flaxseed ACV Water",
    emoji: "💧",
    fiber: "5g",
    time: "3 min",
    calories: "~60",
    sugar: "0g",
    badge: "⚡ Fast Acting",
    badgeColor: "#1D4ED8",
    badgeBg: "#DBEAFE",
    desc: "Ground flaxseed is one of the fastest-acting natural laxatives available. Combined with your daily ACV dose, this drink pulls double duty — antifungal AND digestive rescue. Most people feel results within 12–24 hours.",
    why: ["Ground flaxseed has both soluble fiber (mucilage gel) and insoluble fiber (bulking)","The mucilage layer coats the gut wall and helps stool slide through","ACV stimulates stomach acid and digestive enzyme production","Must be ground — whole flaxseeds pass through undigested"],
    howToUse: ["Add 1 tbsp ground flaxseed (not whole) to a large glass","Add 1 tbsp raw ACV","Fill with 300ml room-temperature water","Stir well and drink immediately before it thickens","Drink another full glass of plain water right after","Take first thing in the morning on an empty stomach for best results"],
    tip: "Buy whole flaxseeds and grind them yourself in a coffee grinder — pre-ground flaxseed loses potency quickly. Store ground flax in the freezer.",
    warning: "Start with 1 tbsp and work up. Too much too fast can cause cramping. Always follow with a full glass of water.",
  },
  {
    name: "Warm Coconut Almond Fiber Bomb",
    emoji: "🥥",
    fiber: "7g",
    time: "5 min",
    calories: "~220",
    sugar: "1g",
    badge: "🌙 Evening Snack",
    badgeColor: "#6B21A8",
    badgeBg: "#F3E8FF",
    desc: "A warm, satisfying evening snack with serious fiber from three sources: almond butter, chia, and coconut. Warm fats taken in the evening stimulate the gastrocolic reflex overnight — many people find things moving by morning.",
    why: ["Triple fiber source: almond butter (3g) + chia (5g) + coconut (2g)","Warm fat stimulates the gastrocolic reflex — the 'move things along' signal","Magnesium in almonds relaxes smooth muscle in the intestines","Cinnamon reduces gut inflammation that can slow motility"],
    howToUse: ["Warm ¾ cup unsweetened coconut milk in a small saucepan — don't boil","Stir in 1 tbsp almond butter until melted and smooth","Add 1 tbsp chia seeds, ½ tsp cinnamon, pinch of sea salt","Pour into a mug and drink warm, stirring occasionally as it thickens slightly","Drink before bed — let it work overnight"],
    tip: "This doubles as a calming evening drink. The magnesium and warm fat combination also supports sleep.",
    warning: null,
  },
  {
    name: "Cucumber + Sauerkraut Crunch Plate",
    emoji: "🥒",
    fiber: "4g",
    time: "2 min",
    calories: "~60",
    sugar: "2g",
    badge: "🦠 Probiotic + Fiber",
    badgeColor: "#9D174D",
    badgeBg: "#FCE7F3",
    desc: "Sauerkraut doesn't just provide probiotics — raw fermented cabbage is also a fiber-rich prebiotic that feeds the good bacteria in your gut. Combined with cooling cucumber, this is a light snack that works on constipation from two angles at once.",
    why: ["Fermented cabbage fiber feeds beneficial gut bacteria that improve motility","Probiotics in raw sauerkraut directly compete with pathogenic gut microbes","Cucumber is 95% water — hydration is essential for fiber to work","This is the lowest-calorie highest-impact option on the list"],
    howToUse: ["Slice ½ cucumber into rounds or sticks","Place ¼ cup raw sauerkraut alongside (refrigerated, not pasteurized)","Drizzle 1 tsp olive oil over the sauerkraut","Eat together — the tangy sauerkraut with cool cucumber is genuinely refreshing","Do NOT heat the sauerkraut — kills the probiotics"],
    tip: "Make sure your sauerkraut says 'raw', 'unpasteurized', or 'naturally fermented' — the shelf-stable jarred kind has no live cultures and minimal benefit.",
    warning: null,
  },
  {
    name: "Psyllium Husk Ginger Flush",
    emoji: "🌿",
    fiber: "7g",
    time: "2 min",
    calories: "~25",
    sugar: "0g",
    badge: "🚨 Emergency Option",
    badgeColor: "#7C2D12",
    badgeBg: "#FEF9C3",
    desc: "Psyllium husk is the active ingredient in Metamucil — but without the sugar, artificial flavouring, or orange dye. Pure psyllium husk from the health food store is the most concentrated soluble fiber supplement available. Ginger calms gut spasms and speeds motility. Use this when you need results today.",
    why: ["Psyllium husk forms a thick gel that absorbs water and dramatically increases stool bulk","It's the most researched fiber supplement for constipation — works within 12–24 hours","Ginger actively speeds gastric emptying and reduces gut inflammation","Zero sugar, completely antifungal-safe"],
    howToUse: ["Add 1 tsp psyllium husk powder to a large glass (start with 1 tsp — not a tablespoon)","Add ½ tsp fresh grated ginger or a pinch of ginger powder","Fill with 300ml room-temperature water","Stir immediately and drink fast — it gels within 30 seconds","Follow with another full glass of water right away","Take away from meals and medications (at least 1 hour)"],
    tip: "Find psyllium husk at any health food store or Bulk Barn. Buy the plain powder, not capsules — much cheaper and faster acting.",
    warning: "Always take with a LARGE glass of water. Psyllium without enough water can actually worsen constipation. Never take dry.",
  },
];

const drinks = [
  {
    category: "🍵 Brewed Teas",
    categoryDesc: "Your home turf. These are crafted blends that hit harder than anything in a box.",
    items: [
      {
        name: "The Dark Licorice Storm",
        emoji: "🖤",
        vibe: "Bold · Earthy · Beer Replacement",
        badge: "🍺 Beer Alternative",
        badgeColor: "#1e3a5f",
        badgeBg: "#DBEAFE",
        temp: "Hot or Iced",
        brewTime: "8 min",
        antifungal: "High",
        desc: "Your go-to when you miss reaching for a cold one. Deep, complex, and slightly bitter — licorice root gives it that satisfying malty depth that feels like a craft beer without any of the sugar or yeast.",
        ingredients: ["1 tsp licorice root (dried)","1 tsp roasted dandelion root","½ tsp fennel seeds, lightly crushed","1 star anise","2 cups filtered water","Optional: a thin slice of fresh ginger"],
        steps: ["Add all ingredients to a small saucepan with 2 cups cold water.","Bring to a gentle boil, then reduce to a simmer for 8 min.","Strain through a fine mesh strainer into a mug or over ice.","For iced: pour over a big glass of ice immediately — it chills fast and the flavour deepens.","No sweetener needed — the licorice root provides natural sweetness."],
        tips: "Dandelion root is roasted and earthy — it mimics the malt notes in dark beer. Find it at any health food store.",
        warning: "Licorice root can raise blood pressure if consumed in very large quantities. 1–2 cups per day is fine for most people.",
      },
      {
        name: "Hibiscus Sunset Brew",
        emoji: "🌺",
        vibe: "Tart · Floral · Refreshing",
        badge: "⚡ Antioxidant Bomb",
        badgeColor: "#9D174D",
        badgeBg: "#FCE7F3",
        temp: "Hot or Iced",
        brewTime: "10 min",
        antifungal: "High",
        desc: "Brilliant deep red, tangy as a sour beer, and absolutely loaded with antioxidants. Hibiscus creates a natural acidity that fungi hate. Stunning served over ice.",
        ingredients: ["2 tbsp dried hibiscus flowers (jamaica)","1 cinnamon stick","3 whole cloves","Peel of ½ orange (no white pith)","2 cups boiling water","Optional: 1 slice fresh ginger","Optional: squeeze of lime to serve"],
        steps: ["Place hibiscus, cinnamon, cloves, and orange peel in a teapot or heatproof jug.","Pour boiling water over and steep 10 min. The longer it steeps, the more tart and intense it becomes.","Strain and serve hot, or pour over ice for the most stunning drink you've had since your last beer.","Finish with a squeeze of lime if serving iced — it brightens everything."],
        tips: "Buy dried hibiscus flowers in bulk from a Latin grocery (sold as 'jamaica') — way cheaper than tea bags and far more flavourful.",
        warning: null,
      },
      {
        name: "Cinnamon Fire Chai",
        emoji: "🔥",
        vibe: "Warm · Spiced · Grounding",
        badge: "🧄 Antifungal Powerhouse",
        badgeColor: "#7C2D12",
        badgeBg: "#FEF3C7",
        temp: "Hot",
        brewTime: "12 min",
        antifungal: "Very High",
        desc: "This isn't a sugary coffee-shop chai. This is a real spiced brew with every ingredient chosen because it fights fungal overgrowth. Cinnamon, ginger, cloves, and black pepper are among the most antifungal spices known.",
        ingredients: ["2 cinnamon sticks","4 green cardamom pods, crushed","5 whole cloves","½ tsp black peppercorns","1 tbsp fresh ginger, sliced thin","1 black tea bag (optional — skip for caffeine-free)","2 cups water","Splash of unsweetened coconut milk (to serve)"],
        steps: ["Crack open cardamom pods and lightly crush peppercorns using the bottom of a mug.","Add all spices and ginger to a small saucepan with 2 cups cold water.","Bring to a boil, reduce to a simmer for 10 min.","Add tea bag if using. Steep 2 more min, then remove bag.","Strain into mug. Add a generous splash of unsweetened coconut milk — it turns golden and beautiful."],
        tips: "Make a big batch of the spice brew and refrigerate for 3 days. Just reheat a cup and add coconut milk when you want it.",
        warning: null,
      },
      {
        name: "Licorice & Mint Cold Brew",
        emoji: "🌿",
        vibe: "Cool · Clean · Minty",
        badge: "🧊 Iced Favourite",
        badgeColor: "#065F46",
        badgeBg: "#D1FAE5",
        temp: "Iced Only",
        brewTime: "8 hrs (cold brew)",
        antifungal: "Medium",
        desc: "The cold brew approach extracts a completely different — smoother, less bitter — flavour from licorice root. Paired with fresh mint, this is your summer patio drink.",
        ingredients: ["1½ tsp licorice root (dried)","Small handful fresh mint leaves (about 10 leaves)","1 green tea bag","2 cups cold filtered water","Ice to serve","Optional: slice of cucumber to garnish"],
        steps: ["Add licorice root, mint leaves, and green tea bag to a jar or pitcher.","Pour cold water over everything.","Cover and refrigerate 8 hours or overnight. No heat needed.","Strain through a fine mesh strainer. Discard the solids.","Pour over a glass of ice. Add a cucumber slice if you want to feel fancy."],
        tips: "The overnight cold brew method is effortless — set it up before bed and it's ready with breakfast.",
        warning: null,
      },
      {
        name: "Golden Warrior Turmeric Tonic",
        emoji: "✨",
        vibe: "Earthy · Warming · Anti-inflammatory",
        badge: "💛 Golden Milk",
        badgeColor: "#92400E",
        badgeBg: "#FEF9C3",
        temp: "Hot",
        brewTime: "5 min",
        antifungal: "Very High",
        desc: "Golden milk meets antifungal tonic. Turmeric's curcumin is one of the most researched anti-inflammatory compounds, and the black pepper in this recipe activates it by up to 2000%. Ginger and cinnamon back it up hard.",
        ingredients: ["1 tsp turmeric powder (or 1 tbsp fresh, grated)","½ tsp cinnamon","¼ tsp ginger powder (or 1 tsp fresh grated)","Pinch of black pepper (do not skip this)","1 cup unsweetened coconut milk","½ cup hot water","Optional: ½ tsp coconut oil for extra richness"],
        steps: ["Warm coconut milk and water in a small saucepan over medium heat — do not boil.","Whisk in turmeric, cinnamon, ginger, black pepper, and coconut oil if using.","Heat 2–3 min, whisking constantly, until smooth and fragrant.","Pour into a mug and serve immediately.","For a frothy version: transfer to a blender and blend 20 seconds before serving."],
        tips: "Turmeric stains everything — use a dedicated mug or rinse immediately after drinking.",
        warning: null,
      },
    ],
  },
  {
    category: "🫧 Sparkling & Mocktails",
    categoryDesc: "For when you want something in a glass that feels like a real drink. These are social-occasion worthy.",
    items: [
      {
        name: "Hibiscus Sour Spritz",
        emoji: "🍷",
        vibe: "Tart · Bubbly · Wine-Like",
        badge: "🍷 Wine Alternative",
        badgeColor: "#9D174D",
        badgeBg: "#FCE7F3",
        temp: "Iced",
        brewTime: "15 min + chill",
        antifungal: "High",
        desc: "Looks like a glass of rosé. Tastes like a sour cocktail. Completely alcohol-free. This is the drink you serve at a BBQ and nobody asks why you're not having a beer.",
        ingredients: ["4 tbsp dried hibiscus flowers","1 cinnamon stick","Juice of 1 lime","1 cup boiling water (to brew)","1 cup sparkling water (to top)","Ice","Fresh mint sprig and lime wheel to garnish"],
        steps: ["Steep hibiscus and cinnamon stick in 1 cup boiling water for 10 min. Let cool.","Strain hibiscus concentrate into a pitcher or jar. Refrigerate until cold.","To serve: fill a large wine glass or highball with ice.","Pour ½ cup hibiscus concentrate over ice. Add lime juice.","Top slowly with sparkling water. It will fizz up beautifully.","Garnish with fresh mint and a lime wheel."],
        tips: "Make a big batch of hibiscus concentrate and keep it in the fridge for up to a week — just top with sparkling water each time.",
        warning: null,
      },
      {
        name: "Ginger Mule (No Mule)",
        emoji: "🫚",
        vibe: "Fiery · Zingy · Refreshing",
        badge: "🍺 Beer Replacement",
        badgeColor: "#1e3a5f",
        badgeBg: "#DBEAFE",
        temp: "Iced",
        brewTime: "10 min",
        antifungal: "Very High",
        desc: "Everything you love about a Moscow Mule — the cold, the fizz, the ginger kick — without the vodka or the copper mug markup. Fresh ginger syrup (made with no sugar) plus sparkling water is dangerously good.",
        ingredients: ["2-inch piece fresh ginger, peeled and sliced thin","Juice of 1 lime","1 cup sparkling water","Ice","Fresh mint leaves (to garnish)","Pinch of sea salt","Optional: a few drops of bitters (check label — sugar-free)"],
        steps: ["Muddle or lightly press ginger slices in the bottom of a glass to release the juice. Or juice the ginger in a juicer and use 1–2 tsp of fresh juice.","Fill glass with ice.","Add lime juice and a pinch of sea salt over ice.","Top with sparkling water and give it a gentle stir.","Garnish with fresh mint and a lime wheel.","Optional: add 1–2 drops sugar-free bitters for a more complex, cocktail-like flavour."],
        tips: "A small hand juicer makes fresh ginger juice effortless. Buy a big piece of ginger, juice it, and store in the fridge for 5 days.",
        warning: null,
      },
      {
        name: "Cinnamon Apple Sparkler",
        emoji: "🍎",
        vibe: "Crisp · Autumnal · Cozy",
        badge: "🍂 Seasonal Favourite",
        badgeColor: "#7C2D12",
        badgeBg: "#FEF3C7",
        temp: "Iced or Warm",
        brewTime: "10 min",
        antifungal: "Medium",
        desc: "Tastes like apple cider without the sugar hit. The trick is using ACV as the 'apple' base — it gives that tangy, apple depth — while cinnamon and sparkling water round it into something genuinely delicious.",
        ingredients: ["1 tbsp raw apple cider vinegar (with the mother)","1 cinnamon stick","3 whole cloves","1 cup sparkling water (for iced) or hot water (for warm)","Ice","Thin slice of apple and cinnamon stick to garnish (optional)"],
        steps: ["Brew: simmer cinnamon stick and cloves in ½ cup water for 5 min. Strain and let cool (for iced version) or keep hot (for warm version).","Add ACV to a glass.","For iced: add ice, pour spiced water over, top with sparkling water.","For warm: pour hot spiced water over ACV in a mug and enjoy as a hot toddy-style drink.","Garnish with a cinnamon stick and thin apple slice."],
        tips: "The ACV doubles as your daily antifungal dose — so this drink is actually medicinal. Feel smug about it.",
        warning: null,
      },
      {
        name: "Licorice Black Fizz",
        emoji: "🖤",
        vibe: "Dark · Complex · Sophisticated",
        badge: "🍺 Beer Alternative",
        badgeColor: "#1e3a5f",
        badgeBg: "#DBEAFE",
        temp: "Iced",
        brewTime: "15 min + chill",
        antifungal: "High",
        desc: "The deepest, most beer-like drink on this list. Cold licorice root brew topped with sparkling water — black, slightly bitter, complex. Serve in a tall glass and it genuinely scratches the beer itch on a hot day.",
        ingredients: ["1½ tsp licorice root (dried)","1 tsp roasted dandelion root","1 star anise","2 cups water","1 cup sparkling water (to top)","Ice","Optional: 2 drops sugar-free bitters"],
        steps: ["Simmer licorice root, dandelion root, and star anise in 2 cups water for 10 min.","Strain and allow to cool completely. Refrigerate until cold.","Fill a tall glass with ice.","Pour cold licorice brew until glass is about ⅔ full.","Top slowly with sparkling water — it will create a slight foam, very beer-like.","Add 2 drops bitters if using. Serve immediately."],
        tips: "This is the closest thing to a dark beer you'll find. The foam on top when you pour sparkling water in is genuinely satisfying.",
        warning: null,
      },
    ],
  },
  {
    category: "🥤 Functional Shots",
    categoryDesc: "One shot a day. These are your daily medicine in concentrated form — drink them fast.",
    items: [
      {
        name: "The Morning Assassin",
        emoji: "💥",
        vibe: "Intense · Warming · Wake-Up",
        badge: "🧄 Daily Ritual",
        badgeColor: "#166534",
        badgeBg: "#DCFCE7",
        temp: "Room Temp or Warm",
        brewTime: "5 min",
        antifungal: "Extreme",
        desc: "Your daily antifungal nuke. Ginger, ACV, turmeric, garlic, and black pepper combined into a 2oz shot. Not pleasant. Deeply effective. You will feel it working within minutes.",
        ingredients: ["1 tbsp raw apple cider vinegar","1 tsp fresh ginger juice (or ¼ tsp ginger powder)","¼ tsp turmeric","1 small garlic clove, pressed or very finely minced","Pinch of black pepper","Juice of ¼ lemon","Optional: pinch of cayenne"],
        steps: ["Press or very finely mince the garlic clove. Let it sit 5 min — this activates the allicin (antifungal compound).","Combine all ingredients in a small glass or shot glass.","Stir or swirl to combine.","Drink in one shot. Chase with a full glass of water.","Take before a meal, ideally breakfast."],
        tips: "Make 3 days' worth at once and keep in a small jar in the fridge. Shake before each use.",
        warning: "Not recommended on an empty stomach for people with acid reflux. Take with or just before food.",
      },
      {
        name: "Hibiscus & Ginger Digestive Shot",
        emoji: "🌺",
        vibe: "Tart · Floral · Digestive",
        badge: "🌿 After Meals",
        badgeColor: "#9D174D",
        badgeBg: "#FCE7F3",
        temp: "Cold",
        brewTime: "15 min + chill",
        antifungal: "High",
        desc: "A beautiful, ruby-red digestive shot. Take this after a big meal to support digestion, reduce bloating, and hit your daily antifungal dose in 2 seconds.",
        ingredients: ["2 tbsp dried hibiscus flowers","1-inch piece fresh ginger, sliced","Juice of ½ lime","½ cup boiling water"],
        steps: ["Steep hibiscus and ginger in ½ cup boiling water for 12 min. The longer the steeper, the more concentrated.","Strain and let cool completely in the fridge.","Add lime juice to the cold concentrate.","Take as a 2–3 oz shot after meals.","Store remainder in the fridge for up to 4 days."],
        tips: "Make a week's worth at once — multiply the recipe by 5 and store in a jar. Pull it out after dinner each night.",
        warning: null,
      },
    ],
  },
];

const shopping = {
  "🥩 Proteins": ["Eggs (2 dozen)","Chicken thighs (2 lbs)","Whole roasting chicken (1)","Rotisserie chicken (1)","Wild-caught salmon fillets (2)","Smoked salmon (1 pack)","Wild tuna (2 cans)","Sardines in olive oil (2 cans)","Grass-fed beef / flank steak (1.5 lbs)","Ground lamb or beef (1 lb)","Bacon (1 pack, nitrate-free)","Pork belly (1 lb)","Shrimp (1 lb, wild-caught)","Rack of lamb (1)","Pepperoni (nitrate-free, 1 pack)"],
  "🥦 Vegetables": ["Spinach (large bag)","Mixed greens / arugula","Broccoli (2 heads)","Cauliflower (2 heads)","Zucchini (3)","Mushrooms (2 packs)","Bok choy (2 heads)","Brussels sprouts (1 bag)","Asparagus (1 bunch)","Celery (1 bunch)","Bell peppers (3 mixed)","Cucumber (3)","Cherry tomatoes (1 pint)","Romaine lettuce (1 head)","Red onion (1)","Jalapeño (2)","Garlic (2 bulbs)","Ginger root (2 large pieces)","Carrots (small bag)"],
  "🥑 Fats & Dairy": ["Avocados (5–6)","Coconut oil (1 jar)","Extra virgin olive oil (1 bottle)","Butter, grass-fed (1 block)","Full-fat coconut milk (2 cans)","Unsweetened coconut milk carton (for drinks)","Coconut cream (1 can)","Plain full-fat Greek yogurt (1 large tub)","Plain full-fat kefir (1 bottle)","Hard cheese — aged cheddar or gouda (block)","Feta cheese (1 pack)","Goat cheese (1 small round)","Sesame oil (small bottle)","Parmesan (small wedge)","Mayonnaise (sugar-free)"],
  "🫙 Pantry & Antifungals": ["Apple cider vinegar (raw, with mother — large bottle)","Coconut aminos","Capers (1 jar)","Olives — mixed (1 jar)","Sauerkraut (1 jar, refrigerated/raw)","Kimchi (1 jar, refrigerated/raw)","Pumpkin seeds","Walnuts (1 bag)","Macadamia nuts (1 small bag)","Almond butter (natural, no sugar)","Chia seeds (1 bag)","Cinnamon (ground + 1 pack of cinnamon sticks)","Turmeric (ground)","Cumin (ground)","Dried oregano","Chili flakes","Dijon mustard (no sugar)","Sea salt + black pepper","Black peppercorns (whole)","Hot sauce (sugar-free)","Vanilla extract (pure)","Nutmeg","Garlic powder","Fennel seeds","Star anise (small pack)","Cardamom pods (green)","Whole cloves"],
  "🌾 Fibre Rescue": ["Psyllium husk powder (plain, bulk or health food store)","Ground flaxseed or whole flaxseeds (to grind)","Chia seeds — extra bag if needed"],
  "🌺 Drinks Pantry": ["Dried hibiscus flowers / jamaica (bulk if possible)","Licorice root (dried, bulk or health food store)","Roasted dandelion root (health food store)","Sparkling water (large case — plain, no flavour)","Green tea bags","Black tea bags (optional)","Fresh mint (1 bunch)","Lemons (6–8)","Limes (6)","Sugar-free bitters (check label)"],
  "🫐 Low-Sugar Fruit & Herbs": ["Blueberries (1–2 pints)","Fresh cilantro","Fresh rosemary","Fresh thyme","Fresh dill (optional)","Fresh parsley (optional)"],
  "☕ Other Drinks": ["Black coffee or cold brew","Ginger tea bags (backup)","Good Protein All-in-One shake (1 bag)"],
};

const mealColors = { breakfast:{bg:"#FFF7ED",border:"#F97316",label:"Breakfast"}, lunch:{bg:"#F0FDF4",border:"#22C55E",label:"Lunch"}, dinner:{bg:"#EFF6FF",border:"#3B82F6",label:"Dinner"}, snack:{bg:"#FAF5FF",border:"#A855F7",label:"Snack"} };

export default function MealPlan() {
  const [activeTab,setActiveTab]             = useState("plan");
  const [expandedDay,setExpandedDay]         = useState(0);
  const [expandedRecipe,setExpandedRecipe]   = useState(null);
  const [expandedSnack,setExpandedSnack]     = useState(null);
  const [expandedFiber,setExpandedFiber]     = useState(null);
  const [expandedDrink,setExpandedDrink]     = useState(null);
  const [checkedItems,setCheckedItems]       = useState({});

  const toggleCheck  = (c,i) => { const k=`${c}::${i}`; setCheckedItems(p=>({...p,[k]:!p[k]})); };
  const toggleRecipe = (d,m) => { const k=`${d}-${m}`; setExpandedRecipe(expandedRecipe===k?null:k); };
  const toggleSnack  = i => setExpandedSnack(expandedSnack===i?null:i);
  const toggleFiber  = i => setExpandedFiber(expandedFiber===i?null:i);
  const toggleDrink  = k => setExpandedDrink(expandedDrink===k?null:k);

  const totalItems   = Object.values(shopping).flat().length;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const tabs=[["plan","📅 Plan"],["snacks","🍎 Snacks"],["drinks","🍵 Drinks"],["shop",`🛒 Shop${checkedCount>0?` (${checkedCount}/${totalItems})`:""}`]];

  return (
    <div style={{fontFamily:"'Georgia','Times New Roman',serif",background:"#FAFAF7",minHeight:"100vh",color:"#1a1a1a"}}>

      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#1a2e1a 0%,#2d4a2d 50%,#1a3320 100%)",padding:"36px 24px 28px",textAlign:"center"}}>
        <div style={{fontSize:11,letterSpacing:4,color:"#86EFAC",textTransform:"uppercase",marginBottom:10,fontStyle:"italic"}}>30-Day Antifungal Reset</div>
        <h1 style={{margin:0,fontSize:28,fontWeight:700,color:"#fff"}}>Week 1 Meal Plan</h1>
        <p style={{margin:"8px 0 0",color:"#86EFAC",fontSize:13}}>Anti-inflammatory · Low-carb · Sugar-free · Antifungal</p>
        <div style={{display:"inline-block",marginTop:14,background:"rgba(134,239,172,.1)",border:"1px solid rgba(134,239,172,.3)",borderRadius:8,padding:"7px 14px",fontSize:11,color:"#86EFAC"}}>
          💧 Daily: 1 tbsp raw ACV in water before a meal
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",background:"#fff",borderBottom:"2px solid #E5E7EB",position:"sticky",top:0,zIndex:10}}>
        {tabs.map(([k,label])=>(
          <button key={k} onClick={()=>setActiveTab(k)} style={{flex:1,padding:"13px 2px",border:"none",background:"none",fontSize:12,fontFamily:"Georgia,serif",fontWeight:activeTab===k?700:400,color:activeTab===k?"#166534":"#6B7280",borderBottom:activeTab===k?"3px solid #166534":"3px solid transparent",cursor:"pointer"}}>
            {label}
          </button>
        ))}
      </div>

      <div style={{maxWidth:680,margin:"0 auto",padding:"0 0 80px"}}>

        {/* ══ MEAL PLAN ══ */}
        {activeTab==="plan" && (
          <div style={{padding:16}}>
            {days.map((day,i)=>(
              <div key={i} style={{background:"#fff",borderRadius:12,marginBottom:12,border:"1px solid #E5E7EB",overflow:"hidden",boxShadow:expandedDay===i?"0 4px 20px rgba(0,0,0,.08)":"0 1px 3px rgba(0,0,0,.04)"}}>
                <button onClick={()=>{setExpandedDay(expandedDay===i?-1:i);setExpandedRecipe(null);}} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",border:"none",background:"none",cursor:"pointer",textAlign:"left"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12}}>
                    <div style={{width:36,height:36,borderRadius:8,background:expandedDay===i?"#166534":"#F3F4F6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:expandedDay===i?"#fff":"#374151",transition:"all .2s"}}>{i+1}</div>
                    <span style={{fontSize:17,fontWeight:700,color:"#111827"}}>{day.day}</span>
                  </div>
                  <span style={{color:"#9CA3AF",fontSize:18,display:"inline-block",transform:expandedDay===i?"rotate(180deg)":"rotate(0)",transition:"transform .2s"}}>▾</span>
                </button>
                {expandedDay===i && (
                  <div style={{padding:"4px 16px 16px"}}>
                    {Object.entries(day.meals).map(([mk,meal])=>{
                      const s=mealColors[mk];const rk=`${i}-${mk}`;const open=expandedRecipe===rk;
                      return (
                        <div key={mk} style={{background:s.bg,border:`1px solid ${s.border}25`,borderLeft:`3px solid ${s.border}`,borderRadius:8,marginBottom:8,overflow:"hidden"}}>
                          <div style={{padding:"12px 14px"}}>
                            <div style={{fontSize:10,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",color:s.border,marginBottom:4}}>{s.label}</div>
                            <div style={{fontSize:15,fontWeight:700,color:"#111827",marginBottom:3}}>{meal.name}</div>
                            <div style={{fontSize:13,color:"#4B5563",lineHeight:1.5}}>{meal.desc}</div>
                            <div style={{display:"flex",gap:14,marginTop:6}}>
                              <span style={{fontSize:11,color:s.border,opacity:.85}}>⏱ {meal.time}</span>
                              <span style={{fontSize:11,color:s.border,opacity:.85}}>👤 {meal.serves}</span>
                            </div>
                            <button onClick={()=>toggleRecipe(i,mk)} style={{marginTop:10,padding:"6px 12px",background:open?s.border:"transparent",border:`1px solid ${s.border}`,borderRadius:6,fontSize:12,fontWeight:600,color:open?"#fff":s.border,cursor:"pointer",fontFamily:"Georgia,serif",transition:"all .15s"}}>
                              {open?"Hide Recipe ▴":"View Recipe ▾"}
                            </button>
                          </div>
                          {open && (
                            <div style={{padding:"0 14px 16px",borderTop:`1px solid ${s.border}18`}}>
                              <div style={{marginTop:14,marginBottom:12}}>
                                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:s.border,marginBottom:10}}>Ingredients</div>
                                {meal.ingredients.map((ing,idx)=>(
                                  <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:6}}>
                                    <span style={{width:5,height:5,borderRadius:"50%",background:s.border,flexShrink:0,marginTop:7}}/>
                                    <span style={{fontSize:13,color:"#374151",lineHeight:1.45}}>{ing}</span>
                                  </div>
                                ))}
                              </div>
                              <div>
                                <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:s.border,marginBottom:10}}>Method</div>
                                {meal.steps.map((step,idx)=>(
                                  <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
                                    <span style={{width:22,height:22,borderRadius:"50%",background:s.border,color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{idx+1}</span>
                                    <span style={{fontSize:13,color:"#374151",lineHeight:1.55}}>{step}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:12,padding:20,marginTop:8,color:"#fff"}}>
              <div style={{fontSize:10,letterSpacing:3,color:"#86EFAC",textTransform:"uppercase",marginBottom:12,fontStyle:"italic"}}>Every Day</div>
              {[["💧","ACV Water","1 tbsp raw ACV in water before one meal"],["🧄","Garlic","Include raw or cooked garlic in at least one meal"],["🥛","Probiotic","Greek yogurt, kefir, sauerkraut, or kimchi once daily"],["🫗","Hydration","2–3 litres of water. No juice, no soda, no alcohol"]].map(([icon,title,desc])=>(
                <div key={title} style={{display:"flex",gap:12,marginBottom:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:18,flexShrink:0}}>{icon}</span>
                  <div><div style={{fontSize:13,fontWeight:700,color:"#D1FAE5"}}>{title}</div><div style={{fontSize:12,color:"#86EFAC",lineHeight:1.4,opacity:.9}}>{desc}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ SNACKS ══ */}
        {activeTab==="snacks" && (
          <div style={{padding:16}}>
            <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:12,padding:"18px 20px",marginBottom:16,color:"#fff"}}>
              <div style={{fontSize:10,letterSpacing:3,color:"#86EFAC",textTransform:"uppercase",marginBottom:8,fontStyle:"italic"}}>Snack Philosophy</div>
              <p style={{margin:0,fontSize:13,color:"#D1FAE5",lineHeight:1.6}}>Every snack here is zero or near-zero sugar, high in protein or healthy fat, and contains at least one antifungal ingredient. Aim for 1 snack per day max.</p>
            </div>
            {/* Fibre Alert Banner */}
            <div style={{background:"#FEF9C3",border:"2px solid #F59E0B",borderRadius:12,padding:"14px 18px",marginBottom:16,display:"flex",gap:12,alignItems:"flex-start"}}>
              <span style={{fontSize:22,flexShrink:0}}>🚨</span>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#92400E",marginBottom:4}}>Constipation on Keto is Common</div>
                <div style={{fontSize:12,color:"#78350F",lineHeight:1.6}}>When you cut bread, pasta, and processed carbs, you lose a lot of the incidental fiber you were getting. The fix is intentional: hit the <strong>🌾 Fibre-Rich Snacks</strong> section below daily until things normalize. Drink 2–3L of water — fiber without water makes it worse.</div>
              </div>
            </div>

            {/* Regular Snacks header */}
            <div style={{fontSize:15,fontWeight:700,color:"#111827",marginBottom:12,paddingBottom:8,borderBottom:"2px solid #E5E7EB"}}>
              ⚡ Approved Snacks
            </div>

            {snacks.map((snack,i)=>{
              const open=expandedSnack===i;const isGP=i===0;
              return (
                <div key={i} style={{background:"#fff",borderRadius:12,marginBottom:12,border:isGP?"2px solid #22C55E":"1px solid #E5E7EB",overflow:"hidden",boxShadow:isGP?"0 4px 16px rgba(34,197,94,.15)":"0 1px 3px rgba(0,0,0,.04)"}}>
                  <div style={{padding:"16px 18px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                      <div style={{display:"flex",alignItems:"center",gap:10}}>
                        <span style={{fontSize:28}}>{snack.emoji}</span>
                        <div>
                          <div style={{fontSize:15,fontWeight:700,color:"#111827",lineHeight:1.2}}>{snack.name}</div>
                          <span style={{display:"inline-block",marginTop:4,padding:"2px 8px",borderRadius:20,background:snack.badgeBg,color:snack.badgeColor,fontSize:10,fontWeight:700}}>{snack.badge}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{display:"flex",gap:10,marginBottom:10}}>
                      {[["Cal",snack.calories],["Protein",snack.protein],["Sugar",snack.sugar],["Time",snack.time]].map(([label,val])=>(
                        <div key={label} style={{background:"#F9FAFB",borderRadius:8,padding:"6px 10px",textAlign:"center",flex:1}}>
                          <div style={{fontSize:11,fontWeight:700,color:"#111827"}}>{val}</div>
                          <div style={{fontSize:9,color:"#9CA3AF",textTransform:"uppercase",letterSpacing:.5}}>{label}</div>
                        </div>
                      ))}
                    </div>
                    <p style={{margin:"0 0 10px",fontSize:13,color:"#4B5563",lineHeight:1.55}}>{snack.desc}</p>
                    <button onClick={()=>toggleSnack(i)} style={{padding:"7px 14px",background:open?"#166534":"transparent",border:"1px solid #166534",borderRadius:6,fontSize:12,fontWeight:600,color:open?"#fff":"#166534",cursor:"pointer",fontFamily:"Georgia,serif",transition:"all .15s"}}>
                      {open?"Hide Details ▴":"View Details ▾"}
                    </button>
                  </div>
                  {open && (
                    <div style={{padding:"0 18px 18px",borderTop:"1px solid #F3F4F6"}}>
                      <div style={{marginTop:14,marginBottom:14}}>
                        <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#166534",marginBottom:10}}>Why It Works</div>
                        {snack.highlights.map((h,idx)=>(
                          <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:7}}>
                            <span style={{fontSize:16,flexShrink:0}}>{h.icon}</span>
                            <span style={{fontSize:13,color:"#374151",lineHeight:1.45}}>{h.text}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{marginBottom:12}}>
                        <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#166534",marginBottom:10}}>How to Use</div>
                        {snack.howToUse.map((step,idx)=>(
                          <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
                            <span style={{width:20,height:20,borderRadius:"50%",background:"#166534",color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{idx+1}</span>
                            <span style={{fontSize:13,color:"#374151",lineHeight:1.5}}>{step}</span>
                          </div>
                        ))}
                      </div>
                      {snack.warning && (
                        <div style={{background:"#FEF9C3",border:"1px solid #FDE047",borderRadius:8,padding:"10px 12px",display:"flex",gap:8,alignItems:"flex-start"}}>
                          <span style={{fontSize:15,flexShrink:0}}>⚠️</span>
                          <span style={{fontSize:12,color:"#713F12",lineHeight:1.5}}>{snack.warning}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* ── FIBRE SNACKS SUBCATEGORY ── */}
            <div style={{marginTop:24}}>
              <div style={{fontSize:15,fontWeight:700,color:"#111827",marginBottom:4,paddingBottom:8,borderBottom:"2px solid #E5E7EB"}}>
                🌾 Fibre-Rich Snacks <span style={{fontSize:12,fontWeight:400,color:"#6B7280",marginLeft:6}}>— Constipation rescue protocol</span>
              </div>
              <p style={{fontSize:13,color:"#6B7280",lineHeight:1.6,margin:"10px 0 14px",fontStyle:"italic"}}>These are specifically chosen to get things moving. Each one is antifungal-safe, sugar-free, and has a fiber source with a clear mechanism. Rotate 1–2 of these daily until you're regular.</p>

              {fiberSnacks.map((snack,i)=>{
                const open=expandedFiber===i;
                return (
                  <div key={i} style={{background:"#fff",borderRadius:12,marginBottom:10,border:"1px solid #D1FAE5",borderLeft:"4px solid #16A34A",overflow:"hidden",boxShadow:"0 1px 3px rgba(0,0,0,.04)"}}>
                    <div style={{padding:"14px 16px"}}>
                      <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
                        <span style={{fontSize:26,flexShrink:0}}>{snack.emoji}</span>
                        <div style={{flex:1}}>
                          <div style={{fontSize:15,fontWeight:700,color:"#111827",marginBottom:2}}>{snack.name}</div>
                          <span style={{display:"inline-block",padding:"2px 8px",borderRadius:20,background:snack.badgeBg,color:snack.badgeColor,fontSize:10,fontWeight:700}}>{snack.badge}</span>
                        </div>
                      </div>
                      {/* Fiber macro pills */}
                      <div style={{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap"}}>
                        {[["🌾 Fiber",snack.fiber],["🔥 Cal",snack.calories],["🍬 Sugar",snack.sugar],["⏱ Time",snack.time]].map(([label,val])=>(
                          <div key={label} style={{background:label.includes("Fiber")?"#DCFCE7":"#F3F4F6",borderRadius:6,padding:"5px 10px",fontSize:11,color:label.includes("Fiber")?"#166534":"#374151",fontWeight:label.includes("Fiber")?700:400,border:label.includes("Fiber")?"1px solid #86EFAC":"none"}}>
                            {label}: <strong>{val}</strong>
                          </div>
                        ))}
                      </div>
                      <p style={{margin:"0 0 10px",fontSize:13,color:"#4B5563",lineHeight:1.55}}>{snack.desc}</p>
                      <button onClick={()=>toggleFiber(i)} style={{padding:"6px 14px",background:open?"#16A34A":"transparent",border:"1px solid #16A34A",borderRadius:6,fontSize:12,fontWeight:600,color:open?"#fff":"#16A34A",cursor:"pointer",fontFamily:"Georgia,serif",transition:"all .15s"}}>
                        {open?"Hide Details ▴":"View Details ▾"}
                      </button>
                    </div>
                    {open && (
                      <div style={{padding:"0 16px 16px",borderTop:"1px solid #DCFCE7"}}>
                        <div style={{marginTop:14,marginBottom:12}}>
                          <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#16A34A",marginBottom:10}}>Why It Works</div>
                          {snack.why.map((w,idx)=>(
                            <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:6}}>
                              <span style={{width:5,height:5,borderRadius:"50%",background:"#16A34A",flexShrink:0,marginTop:7}}/>
                              <span style={{fontSize:13,color:"#374151",lineHeight:1.45}}>{w}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{marginBottom:12}}>
                          <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#16A34A",marginBottom:10}}>How to Use</div>
                          {snack.howToUse.map((step,idx)=>(
                            <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
                              <span style={{width:20,height:20,borderRadius:"50%",background:"#16A34A",color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{idx+1}</span>
                              <span style={{fontSize:13,color:"#374151",lineHeight:1.5}}>{step}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:8,padding:"10px 12px",marginBottom:snack.warning?10:0}}>
                          <span style={{fontSize:11,fontWeight:700,color:"#166534",letterSpacing:.5}}>💡 PRO TIP  </span>
                          <span style={{fontSize:12,color:"#166534",lineHeight:1.5}}>{snack.tip}</span>
                        </div>
                        {snack.warning && (
                          <div style={{background:"#FEF9C3",border:"1px solid #FDE047",borderRadius:8,padding:"10px 12px",display:"flex",gap:8,alignItems:"flex-start",marginTop:10}}>
                            <span style={{fontSize:15,flexShrink:0}}>⚠️</span>
                            <span style={{fontSize:12,color:"#713F12",lineHeight:1.5}}>{snack.warning}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══ DRINKS ══ */}
        {activeTab==="drinks" && (
          <div style={{padding:16}}>
            {/* Intro */}
            <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:12,padding:"18px 20px",marginBottom:16,color:"#fff"}}>
              <div style={{fontSize:10,letterSpacing:3,color:"#86EFAC",textTransform:"uppercase",marginBottom:8,fontStyle:"italic"}}>No Beer, No Problem</div>
              <p style={{margin:0,fontSize:13,color:"#D1FAE5",lineHeight:1.6}}>Every drink here is sugar-free, antifungal, and actually worth looking forward to. Licorice, hibiscus, cinnamon, and ginger are your flavour pillars — and they all happen to fight fungal overgrowth while they're at it.</p>
            </div>

            {drinks.map((cat,ci)=>(
              <div key={ci} style={{marginBottom:24}}>
                {/* Category Header */}
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:18,fontWeight:700,color:"#111827",marginBottom:4}}>{cat.category}</div>
                  <div style={{fontSize:13,color:"#6B7280",lineHeight:1.5,fontStyle:"italic"}}>{cat.categoryDesc}</div>
                </div>

                {cat.items.map((drink,di)=>{
                  const dk=`${ci}-${di}`;const open=expandedDrink===dk;
                  return (
                    <div key={di} style={{background:"#fff",borderRadius:12,marginBottom:10,border:"1px solid #E5E7EB",overflow:"hidden",boxShadow:open?"0 4px 20px rgba(0,0,0,.08)":"0 1px 3px rgba(0,0,0,.04)"}}>
                      <div style={{padding:"16px 18px"}}>
                        {/* Top */}
                        <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:10}}>
                          <span style={{fontSize:32,flexShrink:0}}>{drink.emoji}</span>
                          <div style={{flex:1}}>
                            <div style={{fontSize:15,fontWeight:700,color:"#111827",marginBottom:2}}>{drink.name}</div>
                            <div style={{fontSize:12,color:"#6B7280",fontStyle:"italic",marginBottom:6}}>{drink.vibe}</div>
                            <span style={{display:"inline-block",padding:"2px 10px",borderRadius:20,background:drink.badgeBg,color:drink.badgeColor,fontSize:10,fontWeight:700}}>{drink.badge}</span>
                          </div>
                        </div>
                        {/* Meta pills */}
                        <div style={{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap"}}>
                          {[["🌡️",drink.temp],["⏱",drink.brewTime],["🧄",`Antifungal: ${drink.antifungal}`]].map(([icon,val])=>(
                            <div key={val} style={{background:"#F3F4F6",borderRadius:6,padding:"4px 10px",fontSize:11,color:"#374151",display:"flex",gap:4,alignItems:"center"}}>
                              <span>{icon}</span><span>{val}</span>
                            </div>
                          ))}
                        </div>
                        <p style={{margin:"0 0 12px",fontSize:13,color:"#4B5563",lineHeight:1.6}}>{drink.desc}</p>
                        <button onClick={()=>toggleDrink(dk)} style={{padding:"7px 14px",background:open?"#166534":"transparent",border:"1px solid #166534",borderRadius:6,fontSize:12,fontWeight:600,color:open?"#fff":"#166534",cursor:"pointer",fontFamily:"Georgia,serif",transition:"all .15s"}}>
                          {open?"Hide Recipe ▴":"View Recipe ▾"}
                        </button>
                      </div>

                      {open && (
                        <div style={{padding:"0 18px 18px",borderTop:"1px solid #F3F4F6"}}>
                          {/* Ingredients */}
                          <div style={{marginTop:16,marginBottom:14}}>
                            <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#166534",marginBottom:10}}>Ingredients</div>
                            {drink.ingredients.map((ing,idx)=>(
                              <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:6}}>
                                <span style={{width:5,height:5,borderRadius:"50%",background:"#166534",flexShrink:0,marginTop:7}}/>
                                <span style={{fontSize:13,color:"#374151",lineHeight:1.45}}>{ing}</span>
                              </div>
                            ))}
                          </div>
                          {/* Steps */}
                          <div style={{marginBottom:14}}>
                            <div style={{fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#166534",marginBottom:10}}>Method</div>
                            {drink.steps.map((step,idx)=>(
                              <div key={idx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
                                <span style={{width:22,height:22,borderRadius:"50%",background:"#166534",color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>{idx+1}</span>
                                <span style={{fontSize:13,color:"#374151",lineHeight:1.55}}>{step}</span>
                              </div>
                            ))}
                          </div>
                          {/* Tips */}
                          <div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:8,padding:"10px 14px",marginBottom: drink.warning ? 10 : 0}}>
                            <span style={{fontSize:11,fontWeight:700,color:"#166534",letterSpacing:.5}}>💡 PRO TIP  </span>
                            <span style={{fontSize:12,color:"#166534",lineHeight:1.5}}>{drink.tips}</span>
                          </div>
                          {drink.warning && (
                            <div style={{background:"#FEF9C3",border:"1px solid #FDE047",borderRadius:8,padding:"10px 12px",display:"flex",gap:8,alignItems:"flex-start",marginTop:10}}>
                              <span style={{fontSize:15,flexShrink:0}}>⚠️</span>
                              <span style={{fontSize:12,color:"#713F12",lineHeight:1.5}}>{drink.warning}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* ══ SHOPPING ══ */}
        {activeTab==="shop" && (
          <div style={{padding:16}}>
            <div style={{background:"#fff",borderRadius:12,padding:"16px 20px",marginBottom:16,border:"1px solid #E5E7EB"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontSize:13,color:"#374151",fontWeight:600}}>Shopping Progress</span>
                <span style={{fontSize:13,color:"#166534",fontWeight:700}}>{checkedCount} / {totalItems}</span>
              </div>
              <div style={{height:6,background:"#F3F4F6",borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",background:"linear-gradient(90deg,#166534,#22C55E)",borderRadius:3,width:`${(checkedCount/totalItems)*100}%`,transition:"width .3s ease"}}/>
              </div>
            </div>
            {Object.entries(shopping).map(([cat,items])=>(
              <div key={cat} style={{background:"#fff",borderRadius:12,marginBottom:12,border:"1px solid #E5E7EB",overflow:"hidden"}}>
                <div style={{padding:"12px 20px",background:"#F9FAFB",borderBottom:"1px solid #E5E7EB",fontSize:13,fontWeight:700,color:"#374151"}}>
                  {cat} <span style={{marginLeft:8,fontSize:11,color:"#9CA3AF",fontWeight:400}}>{items.filter(it=>checkedItems[`${cat}::${it}`]).length}/{items.length}</span>
                </div>
                <div style={{padding:"8px 0"}}>
                  {items.map(item=>{
                    const k=`${cat}::${item}`;const checked=!!checkedItems[k];
                    return (
                      <button key={item} onClick={()=>toggleCheck(cat,item)} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"10px 20px",border:"none",background:"none",cursor:"pointer",textAlign:"left",borderBottom:"1px solid #F3F4F6"}}>
                        <div style={{width:20,height:20,borderRadius:4,flexShrink:0,border:checked?"none":"2px solid #D1D5DB",background:checked?"#166534":"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}>
                          {checked && <span style={{color:"#fff",fontSize:11,fontWeight:700}}>✓</span>}
                        </div>
                        <span style={{fontSize:14,color:checked?"#9CA3AF":"#111827",textDecoration:checked?"line-through":"none",lineHeight:1.4}}>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:12,padding:"16px 20px"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#166534",marginBottom:8,letterSpacing:1,textTransform:"uppercase"}}>🌿 Pro Tips</div>
              {["Buy ACV raw and unfiltered — look for 'with the mother' on the label","Get sauerkraut and kimchi from the refrigerated section, not shelf-stable","Dried hibiscus flowers (jamaica) are cheapest in bulk at a Latin grocery store","Licorice root and roasted dandelion root are at health food stores like Nature's Fare","Good Protein shake: mix with water or unsweetened coconut milk only"].map((tip,i)=>(
                <div key={i} style={{fontSize:12,color:"#166534",marginBottom:5,lineHeight:1.5,opacity:.85}}>• {tip}</div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
