// Studio LHB Design Data
// To edit: find the design by name, update its cats array, save and commit.
// Categories: abstract, animal, blender, botanical, coastal, fall, food-kitchen, geometric, holiday, night-sky, origami, rainbow, recreation, spring, summer, vintage-retro, winter, baby-kids
//
const designs = [
  {
    name: "Back to School ABC 123 Apples Books Teacher Classroom",
    img: "Back to School ABC 123 Apples Books Teacher Classroom.jpeg",
    alt: "Back to School ABC 123 Apples Books Teacher Classroom — One way, grid pattern on a table runner by Studio LHB",
    cats: ["baby-kids", "fall"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481682-back-school-abc-123-apples-books-teacher-classroom-by-studiolhb"
  },
  {
    name: "Brick Row Blue Abstract Watercolor Tree of Life",
    img: "Brick Row Blue Abstract Watercolor Tree of Life.jpeg",
    alt: "Brick Row Blue Abstract Watercolor Tree of Life — One way, half drop pattern on wallpaper by Studio LHB",
    cats: ["abstract", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479915-brick-row-abstract-watercolor-tree-life-by-studiolhb"
  },
  {
    name: "Brick Row Watercolor Scalloped Fan Shaped Seashells",
    img: "Brick Row Watercolor Scalloped Fan Shaped Seashells.jpeg",
    alt: "Brick Row Watercolor Scalloped Fan Shaped Seashells — One way, brick row pattern on a tea towel by Studio LHB",
    cats: ["coastal", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480680-brick-row-watercolor-scallop-fan-shaped-seashells-by-studiolhb"
  },
  {
    name: "Celebrate with Champagne Bottles Bubbles and Glass Flutes",
    img: "Celebrate with Champagne Bottles Bubbles and Glass Flutes.jpeg",
    alt: "Celebrate with Champagne Bottles Bubbles and Glass Flutes — Two way pattern on a placemat by Studio LHB",
    cats: ["holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480240-celebrate-champagne-bottles-bubbles-glass-flutes-by-studiolhb"
  },
  {
    name: "Chefcore Kitchen Half Drop Kiwi Fruit Slices",
    img: "Chefcore Kitchen Half Drop Kiwi Fruit Slices.jpeg",
    alt: "Chefcore Kitchen Half Drop Kiwi Fruit Slices — Two way, half drop pattern on napkins by Studio LHB",
    cats: ["food-kitchen", "summer", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481058-chefcore-kitchen-half-drop-kiwi-fruit-slices-by-studiolhb"
  },
  {
    name: "Chefcore Kitchen Two Way Summer Watermelon Slices",
    img: "Chefcore Kitchen Two Way Summer Watermelon Slices.jpeg",
    alt: "Chefcore Kitchen Two Way Summer Watermelon Slices — Two way, half drop pattern on napkins by Studio LHB",
    cats: ["food-kitchen", "summer", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481137-chefcore-kitchen-two-way-summer-watermelon-slices-by-studiolhb"
  },
  {
    name: "Colorful Tossed Japanese Origami Paper Butterflies",
    img: "Colorful Tossed Japanese Origami Paper Butterflies.jpeg",
    alt: "Colorful Tossed Japanese Origami Paper Butterflies — Toss pattern on wallpaper by Studio LHB",
    cats: ["origami", "animals", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479065-colorful-tossed-japanese-origami-paper-butterflies-by-studiolhb"
  },
  {
    name: "Colorful Tossed Rainbow Japanese Origami Paper Hearts",
    img: "Colorful Tossed Rainbow Japanese Origami Paper Hearts.jpeg",
    alt: "Colorful Tossed Rainbow Japanese Origami Paper Hearts — Toss pattern on a standard pillowcase by Studio LHB",
    cats: ["origami", "rainbow", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479061-colorful-tossed-rainbow-japanese-origami-paper-hearts-by-studiolhb"
  },
  {
    name: "Cute Halloween Skull Trio with Hair Bows and Bowties",
    img: "Cute Halloween Skull Trio with Hair Bows and Bowties.jpeg",
    alt: "Cute Halloween Skull Trio with Hair Bows and Bowties — One way, half drop pattern on table runner and napkins by Studio LHB",
    cats: ["holiday", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481948-cute-halloween-skull-trio-hair-bows-bowties-by-studiolhb"
  },
  {
    name: "Delicate Half Drop Powder Blue Snowflake Trio",
    img: "Delicate Half Drop Powder Blue Snowflake Trio.jpeg",
    alt: "Delicate Half Drop Powder Blue Snowflake Trio — Four way, half drop pattern on throw blanket by Studio LHB",
    cats: ["holiday", "winter"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482025-delicate-half-drop-powder-blue-snowflake-trio-by-studiolhb"
  },
  {
    name: "Diamond Layout Beach Rocks and Sea Glass",
    img: "Diamond Layout Beach Rocks and Sea Glass.jpeg",
    alt: "Diamond Layout Beach Rocks and Sea Glass — Four way, diamond layout on table runner and napkins by Studio LHB",
    cats: ["coastal", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479412-diamond-layout-beach-rocks-sea-glass-by-studiolhb"
  },
  {
    name: "Festive Colorful Multicolor Rainbow Polka Dots Half Drop",
    img: "Festive Colorful Multicolor Rainbow Polka Dots Half Drop.jpeg",
    alt: "Festive Colorful Multicolor Rainbow Polka Dots Half Drop — One way, half drop pattern on throw blanket by Studio LHB",
    cats: ["geometric", "baby-kids", "rainbow"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480126-festive-colorful-multicolor-rainbow-polka-dots-half-drop-by-studiolhb"
  },
  {
    name: "Fresh Citrus Oranges Fruit Diamond Geometric",
    img: "Fresh Citrus Oranges Fruit Diamond Geometric.jpeg",
    alt: "Fresh Citrus Oranges Fruit Diamond Geometric — Two way pattern on a table runner by Studio LHB",
    cats: ["food-kitchen", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479093-fresh-citrus-oranges-fruit-diamond-geometric-by-studiolhb"
  },
  {
    name: "Grid Diamond Star Cross Stitch Geometric Blender",
    img: "Grid Diamond Star Cross Stitch Geometric Blender.jpeg",
    alt: "Grid Diamond Star Cross Stitch Geometric Blender — Four way pattern on a throw pillow by Studio LHB",
    cats: ["blender", "geometric", "abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479441-grid-diamond-star-cross-stitch-geometric-blender-by-studiolhb"
  },
  {
    name: "Half Brick Boho Botanical Sprig Leaf Blender",
    img: "Half Brick Boho Botanical Sprig Leaf Blender.jpeg",
    alt: "Half Brick Boho Botanical Sprig Leaf Blender — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["coastal", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479411-half-brick-boho-botanical-sprig-leaf-blender-by-studiolhb"
  },
  {
    name: "Half Drop Abstract Watercolor Tree of Life",
    img: "Half Drop Abstract Watercolor Tree of Life.jpeg",
    alt: "Half Drop Abstract Watercolor Tree of Life — Two way, half drop pattern on throw pillow by Studio LHB",
    cats: ["abstract", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479119-half-drop-abstract-watercolor-tree-life-by-studiolhb"
  },
  {
    name: "Half Drop Botanical Three Green Leaf Clusters",
    img: "Half Drop Botanical Three Green Leaf Clusters.jpeg",
    alt: "Half Drop Botanical Three Green Leaf Clusters — Two way, half drop pattern on a tea towel by Studio LHB",
    cats: ["botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479113-half-drop-botanical-three-green-leaf-clusters-by-studiolhb"
  },
  {
    name: "Half Drop Diamond Star Cross Geometric Blender",
    img: "Half Drop Diamond Star Cross Geometric Blender.jpeg",
    alt: "Half Drop Diamond Star Cross Geometric Blender — Four way pattern on a throw pillow by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479440-half-drop-diamond-star-cross-geometric-blender-by-studiolhb"
  },
  {
    name: "Half Drop Geometric Dots Tonal Blender Quilting Coordinate",
    img: "Half Drop Geometric Dots Tonal Blender Quilting Coordinate.jpeg",
    alt: "Half Drop Geometric Dots Tonal Blender Quilting Coordinate — Four way pattern on throw blanket by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479324-half-drop-geometric-dots-tonal-blender-quilting-coordinate-by-studiolhb"
  },
  {
    name: "Half Drop Iridescent Feathers Blender",
    img: "Half Drop Iridescent Feathers Blender.jpeg",
    alt: "Half Drop Iridescent Feathers Blender — One way, half drop pattern on throw pillow by Studio LHB",
    cats: ["animal", "blender"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479409-half-drop-iridescent-feathers-blender-by-studiolhb"
  },
  {
    name: "Half Drop Irregular Organic Shaped Sea Glass",
    img: "Half Drop Irregular Organic Shaped Sea Glass.jpeg",
    alt: "Half Drop Irregular Organic Shaped Sea Glass — Two way pattern on a throw blanket by Studio LHB",
    cats: ["geometric", "coastal", "blender"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479397-half-drop-irregular-organic-shaped-sea-glass-by-studiolhb"
  },
  {
    name: "Half Drop Ornate Decorative Layered Diamond Brooch",
    img: "Half Drop Ornate Decorative Layered Diamond Brooch.jpeg",
    alt: "Half Drop Ornate Decorative Layered Diamond Brooch — Two way, half drop pattern on wallpaper by Studio LHB",
    cats: ["geometric", "vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479116-half-drop-ornate-decorative-layered-diamond-brooch-by-studiolhb"
  },
  {
    name: "Half Drop Pink Girls Tropical Flamingo Silhouette",
    img: "Half Drop Pink Girls Tropical Flamingo Silhouette.jpeg",
    alt: "Half Drop Pink Girls Tropical Flamingo Silhouette — One way, half drop pattern on wallpaper by Studio LHB",
    cats: ["animal", "summer", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481922-half-drop-pink-girls-tropical-flamingo-silhouette-by-studiolhb"
  },
  {
    name: "Half Drop Cupped Floral Blender Quilting Low Volume Coordinate",
    img: "Half Drop Cupped Floral Blender Quilting Low Volume Coordinate.jpeg",
    alt: "Half Drop Cupped Floral Blender Quilting Low Volume Coordinate — One way, half drop pattern on throw pillow by Studio LHB",
    cats: ["botanical", "blender", "spring", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482036-half-drop-cupped-floral-blender-quilting-low-volume-coordinate-by-studiolhb"
  },
  {
    name: "Half Drop Textured Lily Botanical Blender Low Volume",
    img: "Half Drop Textured Lily Botanical Blender Low Volume.jpeg",
    alt: "Half Drop Textured Lily Botanical Blender Low Volume — One way, half drop pattern on throw pillow by Studio LHB",
    cats: ["botanical", "blender", "spring", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482048-half-drop-textured-lily-botanical-blender-low-volume-by-studiolhb"
  },
  {
    name: "Half Drop Tonal Geranium Botanical Blender Low Volume",
    img: "Half Drop Tonal Geranium Botanical Blender Low Volume.jpeg",
    alt: "Half Drop Tonal Geranium Botanical Blender Low Volume — One way, half drop pattern on throw pillow by Studio LHB",
    cats: ["botanical", "blender", "spring", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482049-half-drop-tonal-geranium-botanical-blender-low-volume-by-studiolhb"
  },
  {
    name: "Half Drop Vintage Victorian Gold Key with Tiny Heart",
    img: "Half Drop Vintage Victorian Gold Key with Tiny Heart.jpeg",
    alt: "Half Drop Vintage Victorian Gold Key with Tiny Heart — One way, half drop pattern on throw blanket by Studio LHB",
    cats: ["vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481935-half-drop-vintage-victorian-gold-key-tiny-heart-by-studiolhb"
  },
  {
    name: "Harlequin Diamond Grid Lattice Bow Tie Blender",
    img: "Harlequin Diamond Grid Lattice Bow Tie Blender.jpeg",
    alt: "Harlequin Diamond Grid Lattice Bow Tie Blender — Two way pattern on napkins by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479447-harlequin-diamond-grid-lattice-bow-tie-blender-by-studiolhb"
  },
  {
    name: "Harlequin Diamond Grid Lattice Geometric Blender",
    img: "Harlequin Diamond Grid Lattice Geometric Blender.jpeg",
    alt: "Harlequin Diamond Grid Lattice Geometric Blender — Four way pattern on a throw pillow by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479442-harlequin-diamond-grid-lattice-geometric-blender-by-studiolhb"
  },
  {
    name: "Harlequin Diamond Grid Lattice Ribbon Bow Blender",
    img: "Harlequin Diamond Grid Lattice Ribbon Bow Blender.jpeg",
    alt: "Harlequin Diamond Grid Lattice Ribbon Bow Blender — One way pattern on napkins by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479446-harlequin-diamond-grid-lattice-ribbon-bow-blender-by-studiolhb"
  },
  {
    name: "Hot Pink Striped Valentines Day Heart Chocolate",
    img: "Hot Pink Striped Valentines Day Heart Chocolate.jpeg",
    alt: "Hot Pink Striped Valentines Day Heart Chocolate — Two way pattern on a table runner by Studio LHB",
    cats: ["food-kitchen", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479046-hot-pink-striped-valentines-day-heart-chocolate-by-studiolhb"
  },
  {
    name: "Illustrated Two Way Homemade Artisan Bread Loaf",
    img: "Illustrated Two Way Homemade Artisan Bread Loaf.jpeg",
    alt: "Illustrated Two Way Homemade Artisan Bread Loaf — Two way pattern on napkins by Studio LHB",
    cats: ["food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480201-illustrated-two-way-homemade-artisan-bread-loaf-by-studiolhb"
  },
  {
    name: "Japanese Origami Geometric Party Dogs and Cats in Birthday Hats",
    img: "Japanese Origami Geometric Party Dogs and Cats in Birthday Hats.jpeg",
    alt: "Japanese Origami Geometric Party Dogs and Cats in Birthday Hats — One way, brick row pattern on a table runner and napkins by Studio LHB",
    cats: ["animal", "origami", "baby-kids", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479078-japanese-origami-geometric-party-dogs-cats-birthday-hats-by-studiolhb"
  },
  {
    name: "Japanese Swimming Koi Fish and Beaded Stripe Lines",
    img: "Japanese Swimming Koi Fish and Beaded Stripe Lines.jpeg",
    alt: "Japanese Swimming Koi Fish and Beaded Stripe Lines — Two way pattern on wallpaper by Studio LHB",
    cats: ["botanical", "animal"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481157-japanese-swimming-koi-fish-beaded-stripe-lines-by-studiolhb"
  },
  {
    name: "Japanese Origami Paper Cranes",
    img: "Japanese Origami Paper Cranes.jpeg",
    alt: "Japanese Origami Paper Cranes — One way, half drop pattern on throw blanket by Studio LHB",
    cats: ["origami", "animals"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479053-japanese-origami-paper-cranes-by-studiolhb"
  },
  {
    name: "Mid Century Modern Folk Art Rustic Botanical Flowers",
    img: "Mid Century Modern Folk Art Rustic Botanical Flowers.jpeg",
    alt: "Mid Century Modern Folk Art Rustic Botanical Flowers — One way, brick row pattern on wallpaper by Studio LHB",
    cats: ["vintage-retro", "botanical", "abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479296-mid-century-modern-folk-art-rustic-botanical-flowers-by-studiolhb"
  },
  {
    name: "Monochromatic Coquette Bows and Hearts Blender",
    img: "Monochromatic Coquette Bows and Hearts Blender.jpeg",
    alt: "Monochromatic Coquette Bows and Hearts Blender — One way pattern on throw pillow by Studio LHB",
    cats: ["baby-kids", "blender"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479384-monochromatic-coquette-bows-hearts-blender-by-studiolhb"
  },
  {
    name: "Multicolored Vintage Retro Paper Admit One Tickets",
    img: "Multicolored Vintage Retro Paper Admit One Tickets.jpeg",
    alt: "Multicolored Vintage Retro Paper Admit One Tickets — One way pattern on tea towel by Studio LHB",
    cats: ["vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479100-multicolored-vintage-retro-paper-admit-one-tickets-by-studiolhb"
  },
  {
    name: "Nursery Woodland Japanese Origami Baby Foxes",
    img: "Nursery Woodland Japanese Origami Baby Foxes.jpeg",
    alt: "Nursery Woodland Japanese Origami Baby Foxes — One way pattern on throw blanket by Studio LHB",
    cats: ["baby-kids", "animal", "origami"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479070-nursery-woodland-japanese-origami-baby-foxes-by-studiolhb"
  },
  {
    name: "Happy Birthday Candles",
    img: "Happy Birthday Candles.jpeg",
    alt: "Happy Birthday Candles — One way pattern on placemat by Studio LHB",
    cats: ["baby-kids", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481688-happy-birthday-candles-by-studiolhb"
  },
  {
    name: "One Way Cute Baby Nursery Whales and Seaweed",
    img: "One Way Cute Baby Nursery Whales and Seaweed.jpeg",
    alt: "One Way Cute Baby Nursery Whales and Seaweed — One way pattern on wallpaper by Studio LHB",
    cats: ["baby-kids", "animal", "coastal"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481995-one-way-cute-baby-nursery-whales-seaweed-by-studiolhb"
  },
  {
    name: "One Way Cute Little Kid Ghosts in Vintage Costumes",
    img: "One Way Cute Little Kid Ghosts in Vintage Costumes.jpeg",
    alt: "One Way Cute Little Kid Ghosts in Vintage Costumes — One way pattern on tea towel by Studio LHB",
    cats: ["baby-kids", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479278-one-way-cute-little-kid-ghosts-vintage-costumes-by-studiolhb"
  },
  {
    name: "One Way Half Drop Berry Crocus Botanical Flower",
    img: "One Way Half Drop Berry Crocus Botanical Flower.jpeg",
    alt: "One Way Half Drop Berry Crocus Botanical Flower — One way pattern on table runner by Studio LHB",
    cats: ["winter", "spring", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479320-one-way-half-drop-berry-crocus-botanical-flower-by-studiolhb"
  },
  {
    name: "One Way Half Drop Monochrome Blender Hearts",
    img: "One Way Half Drop Monochrome Blender Hearts.jpeg",
    alt: "One Way Half Drop Monochrome Blender Hearts — One way, half drop pattern on throw pillow by Studio LHB",
    cats: ["baby-kids", "blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479338-one-way-half-drop-monochrome-blender-hearts-by-studiolhb"
  },
  {
    name: "One Way Half Drop Textured Coffee Bean Chefcore",
    img: "One Way Half Drop Textured Coffee Bean Chefcore.jpeg",
    alt: "One Way Half Drop Textured Coffee Bean Chefcore — One way pattern on napkins by Studio LHB",
    cats: ["food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479417-one-way-half-drop-textured-coffee-bean-chefcore-by-studiolhb"
  },
  {
    name: "One Way Multicolor Festive Christmas Ornaments Baubles",
    img: "One Way Multicolor Festive Christmas Ornaments Baubles.jpeg",
    alt: "One Way Multicolor Festive Christmas Ornaments Baubles — One way pattern on table runner by Studio LHB",
    cats: ["holiday", "winter"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479305-one-way-multicolor-festive-christmas-ornaments-baubles-by-studiolhb"
  },
  {
    name: "One Way Texture Watercolor Blue Mushroom Fungi",
    img: "One Way Texture Watercolor Blue Mushroom Fungi.jpeg",
    alt: "One Way Texture Watercolor Blue Mushroom Fungi — One way pattern on throw blanket by Studio LHB",
    cats: ["food-kitchen", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479315-one-way-texture-watercolor-blue-mushroom-fungi-by-studiolhb"
  },
  {
    name: "Organic Watercolor Night Sky Stars and Dots Toss Blender",
    img: "Organic Watercolor Night Sky Stars and Dots Toss Blender.jpeg",
    alt: "Organic Watercolor Night Sky Stars and Dots Toss Blender — Toss pattern on wallpaper by Studio LHB",
    cats: ["night-sky", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479068-organic-watercolor-night-sky-stars-dots-toss-blender-by-studiolhb"
  },
  {
    name: "Origami Geometric Cats and Dogs",
    img: "Origami Geometric Cats and Dogs.jpeg",
    alt: "Origami Geometric Cats and Dogs — Two way pattern on tea towel by Studio LHB",
    cats: ["animals", "origami", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480256-origami-geometric-cats-dogs-by-studiolhb"
  },
  {
    name: "Origami Kimono and Fans or Sakura Cherry Blossom",
    img: "Origami Kimono and Fans or Sakura Cherry Blossom.jpeg",
    alt: "Origami Kimono and Fans or Sakura Cherry Blossom — One way pattern on table runner by Studio LHB",
    cats: ["origami", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481161-origami-kimono-fans-sakura-cherry-blossom-by-studiolhb"
  },
  {
    name: "Pinball Arcade Toss Retro Game Room",
    img: "Pinball Arcade Toss Retro Game Room.jpeg",
    alt: "Pinball Arcade Toss Retro Game Room — Toss pattern on napkins by Studio LHB",
    cats: ["vintage-retro", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479039-pinball-arcade-toss-retro-game-room-by-studiolhb"
  },
  {
    name: "Pink Green Blue Purple Origami Water Balloon Box",
    img: "Pink Green Blue Purple Origami Water Balloon Box.jpeg",
    alt: "Pink Green Blue Purple Origami Water Balloon Box — One way pattern on table runner and napkins by Studio LHB",
    cats: ["origami", "geometric", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479425-pink-green-blue-purple-origami-water-balloon-box-by-studiolhb"
  },
  {
    name: "Paper Fans with Hearts and Beaded Stripes",
    img: "Paper Fans with Hearts and Beaded Stripes.jpeg",
    alt: "Paper Fans with Hearts and Beaded Stripes — One way pattern on throw pillow by Studio LHB",
    cats: ["origami", "spring"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481114-paper-fans-hearts-beaded-stripes-by-studiolhb"
  },
  {
    name: "Playful Whimsical Diagonal Striped Puffy Clouds",
    img: "Playful Whimsical Diagonal Striped Puffy Clouds.jpeg",
    alt: "Playful Whimsical Diagonal Striped Puffy Clouds — One way pattern on throw pillow by Studio LHB",
    cats: ["night-sky", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479091-playful-whimsical-diagonal-striped-puffy-clouds-by-studiolhb"
  },
  {
    name: "Watercolor Paw Print Toss",
    img: "Watercolor Paw Print Toss.jpeg",
    alt: "Watercolor Paw Print Toss — Toss pattern on throw pillow by Studio LHB",
    cats: ["animals"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479051-watercolor-paw-print-toss-by-studiolhb"
  },
  {
    name: "Red Cherry Fruit, Pink Sakura Cherry Blossoms and Paper Fans",
    img: "Red Cherry Fruit Pink Sakura Cherry Blossoms and Paper Fans.jpeg",
    alt: "Red Cherry Fruit, Pink Sakura Cherry Blossoms and Paper Fans — One way pattern on standard pillowcase by Studio LHB",
    cats: ["botanical", "origami", "food-kitchen", "spring"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479103-red-cherry-fruit-pink-sakura-cherry-blossoms-fans-by-studiolhb"
  },
  {
    name: "Red Cherry Watermelon Apple Strawberry Fruit",
    img: "Red Cherry Watermelon Apple Strawberry Fruit.jpeg",
    alt: "Red Cherry Watermelon Apple Strawberry Fruit — One way pattern on tea towel by Studio LHB",
    cats: ["botanical", "food-kitchen", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480971-red-cherry-watermelon-apple-strawberry-fruit-by-studiolhb"
  },
  {
    name: "Red Orange Yellow Carrot Root Vegetable Garden",
    img: "Red Orange Yellow Carrot Root Vegetable Garden.jpeg",
    alt: "Red Orange Yellow Carrot Root Vegetable Garden — One way pattern on placemat by Studio LHB",
    cats: ["botanical", "food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479435-red-orange-yellow-carrot-root-vegetable-garden-by-studiolhb"
  },
  {
    name: "Retro Vintage Heart Round Floral Coquette Sunglasses",
    img: "Retro Vintage Heart Round Floral Coquette Sunglasses.jpeg",
    alt: "Retro Vintage Heart Round Floral Coquette Sunglasses — One way pattern on throw blanket by Studio LHB",
    cats: ["baby-kids", "vintage-retro", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479138-retro-vintage-heart-round-floral-coquette-sunglasses-by-studiolhb"
  },
  {
    name: "Round Valentines Day Truffles with Sprinkles",
    img: "Round Valentines Day Truffles with Sprinkles.jpeg",
    alt: "Round Valentines Day Truffles with Sprinkles — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["food-kitchen", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479047-round-valentines-day-truffles-sprinkles-by-studiolhb"
  },
  {
    name: "Watercolor Easter Bunnies Silhouettes and Spring Cottagecore",
    img: "Watercolor Easter Bunnies Silhouettes and Spring Cottagecore.jpeg",
    alt: "Watercolor Easter Bunnies Silhouettes and Spring Cottagecore — One way pattern on napkins by Studio LHB",
    cats: ["baby-kids", "holiday", "spring"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479123-watercolor-easter-bunnies-silhouettes-spring-cottagecore-by-studiolhb"
  },
  {
    name: "Throwback to the 90s Vintage Retro Paper Folded Notes",
    img: "Throwback to the 90s Vintage Retro Paper Folded Notes.jpeg",
    alt: "Throwback to the 90s Vintage Retro Paper Folded Notes — One way pattern on throw blanket by Studio LHB",
    cats: ["vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479114-throwback-90s-vintage-retro-paper-folded-notes-by-studiolhb"
  },
  {
    name: "Tiny Dancer Girl Ballet Pointe Shoes with Hearts",
    img: "Tiny Dancer Girl Ballet Pointe Shoes with Hearts.jpeg",
    alt: "Tiny Dancer Girl Ballet Pointe Shoes with Hearts — One way pattern on tea towel by Studio LHB",
    cats: ["baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479121-tiny-dancer-girl-ballet-pointe-shoes-hearts-by-studiolhb"
  },
  {
    name: "Tonal Blender Pansy Quilting Coordinate Low Volume",
    img: "Tonal Blender Pansy Quilting Coordinate Low Volume.jpeg",
    alt: "Tonal Blender Pansy Quilting Coordinate Low Volume — One way pattern on throw pillow by Studio LHB",
    cats: ["botanical", "blender", "spring", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479322-tonal-blender-pansy-quilting-coordinate-low-volume-by-studiolhb"
  },
  {
    name: "Tonal Lily Floral Half Drop Mini Blender",
    img: "Tonal Lily Floral Half Drop Mini Blender.jpeg",
    alt: "Tonal Lily Floral Half Drop Mini Blender — One way pattern on throw pillow by Studio LHB",
    cats: ["botanical", "blender", "spring", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482042-tonal-lily-floral-half-drop-mini-blender-by-studiolhb"
  },
  {
    name: "Toss Overlapping Rainbow Lucky Japanese Origami Stars",
    img: "Toss Overlapping Rainbow Lucky Japanese Origami Stars.jpeg",
    alt: "Toss Overlapping Rainbow Lucky Japanese Origami Stars — Toss pattern on a standard pillowcase by Studio LHB",
    cats: ["origami", "night-sky", "rainbow"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479072-toss-overlapping-rainbow-lucky-japanese-origami-stars-by-studiolhb"
  },
  {
    name: "Toss Retro Pinball Wizard Arcade Gaming Entertainment Version 2",
    img: "Toss Retro Pinball Wizard Arcade Gaming Entertainment Version 2.jpeg",
    alt: "Toss Retro Pinball Wizard Arcade Gaming Entertainment Version 2 — Toss pattern on table runner by Studio LHB",
    cats: ["vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479426-toss-retro-pinball-wizard-arcade-gaming-entertainment-version-2-by-studiolhb"
  },
  {
    name: "Toss Watercolor Cabincore Nature Woodland Forest",
    img: "Toss Watercolor Cabincore Nature Woodland Forest.jpeg",
    alt: "Toss Watercolor Cabincore Nature Woodland Forest — Toss pattern on table runner and napkins by Studio LHB",
    cats: ["botanical", "food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479334-toss-watercolor-cabincore-nature-woodland-forest-by-studiolhb"
  },
  {
    name: "Tossed Cabincore Cozy Woodland Forest Outdoor Botanical",
    img: "Tossed Cabincore Cozy Woodland Forest Outdoor Botanical.jpeg",
    alt: "Tossed Cabincore Cozy Woodland Forest Outdoor Botanical — Toss pattern on wallpaper by Studio LHB",
    cats: ["botanical", "food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479301-tossed-cabincore-cozy-woodland-forest-outdoor-botanical-by-studiolhb"
  },
  {
    name: "Tossed Fall Harvest Pumpkins Gourds and Leaves",
    img: "Tossed Fall Harvest Pumpkins Gourds and Leaves.jpeg",
    alt: "Tossed Fall Harvest Pumpkins Gourds and Leaves — Toss pattern on tea towel by Studio LHB",
    cats: ["botanical", "food-kitchen", "fall"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479287-tossed-fall-harvest-pumpkins-gourds-leaves-by-studiolhb"
  },
  {
    name: "Tossed Harvest Sliced Bartlett Pears Fruit and Leaves",
    img: "Tossed Harvest Sliced Bartlett Pears Fruit and Leaves.jpeg",
    alt: "Tossed Harvest Sliced Bartlett Pears Fruit and Leaves — Toss pattern on tea towel by Studio LHB",
    cats: ["botanical", "food-kitchen", "fall"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482010-tossed-harvest-sliced-bartlett-pears-fruit-leaves-by-studiolhb"
  },
  {
    name: "Tossed Modern Nautical Beach Seashells Sea Glass Coral",
    img: "Tossed Modern Nautical Beach Seashells Sea Glass Coral.jpeg",
    alt: "Tossed Modern Nautical Beach Seashells Sea Glass Coral — Toss pattern on throw pillow by Studio LHB",
    cats: ["botanical", "coastal"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479390-tossed-modern-nautical-beach-seashells-sea-glass-coral-by-studiolhb"
  },
  {
    name: "Tossed Multicolored Badminton Racket Shuttlecock Birdie",
    img: "Tossed Multicolored Badminton Racket Shuttlecock Birdie.jpeg",
    alt: "Tossed Multicolored Badminton Racket Shuttlecock Birdie — Toss pattern on standard pillowcase by Studio LHB",
    cats: ["recreation"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481461-tossed-multicolored-badminton-racket-shuttlecock-birdie-by-studiolhb"
  },
  {
    name: "Tossed Southwest Desert Cactus and Pink Flowers",
    img: "Tossed Southwest Desert Cactus and Pink Flowers.jpeg",
    alt: "Tossed Southwest Desert Cactus and Pink Flowers — Toss pattern on a standard pillowcase by Studio LHB",
    cats: ["botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479283-tossed-southwest-desert-cactus-pink-flowers-by-studiolhb"
  },
  {
    name: "Christmas Bell Mitten Star Holiday Cookies",
    img: "Christmas Bell Mitten Star Holiday Cookies.jpeg",
    alt: "Christmas Bell Mitten Star Holiday Cookies — One way pattern on table runner and napkins by Studio LHB",
    cats: ["food-kitchen", "holiday", "winter"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480104-christmas-bell-mitten-star-holiday-cookies-by-studiolhb"
  },
  {
    name: "Triangle Clustered Scalloped Fan Shaped Seashells",
    img: "Triangle Clustered Scalloped Fan Shaped Seashells.jpeg",
    alt: "Triangle Clustered Scalloped Fan Shaped Seashells — One way pattern on throw pillow by Studio LHB",
    cats: ["coastal", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480697-triangle-clustered-scalloped-fan-shaped-seashells-by-studiolhb"
  },
  {
    name: "Two Directional Compact Bartlett Pear Fruit Rows",
    img: "Two Directional Compact Bartlett Pear Fruit Rows.jpeg",
    alt: "Two Directional Compact Bartlett Pear Fruit Rows — Two way pattern on a placemat by Studio LHB",
    cats: ["botanical", "food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480199-two-direction-compact-bartlett-pear-fruit-rows-by-studiolhb"
  },
  {
    name: "Two Way Blue Gradient Arrows Chevron Geometric Stripe",
    img: "Two Way Blue Gradient Arrows Chevron Geometric Stripe.jpeg",
    alt: "Two Way Blue Gradient Arrows Chevron Geometric Stripe — Two way pattern on curtains by Studio LHB",
    cats: ["geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479118-two-way-blue-gradient-arrows-chevron-geometic-stripe-by-studiolhb"
  },
  {
    name: "Two Way Chefcore Brick Pattern Yellow Banana Fruit",
    img: "Two Way Chefcore Brick Pattern Yellow Banana Fruit.jpeg",
    alt: "Two Way Chefcore Brick Pattern Yellow Banana Fruit — Two way pattern on wallpaper by Studio LHB",
    cats: ["food-kitchen", "botanical", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479094-two-way-chefcore-brick-pattern-yellow-banana-fruit-by-studiolhb"
  },
  {
    name: "Two Way Dramatic Jewel Tulip Flower Bloom",
    img: "Two Way Dramatic Jewel Tulip Flower Bloom.jpeg",
    alt: "Two Way Dramatic Jewel Tulip Flower Bloom — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["botanical", "spring"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479317-two-way-dramatic-jewel-tulip-flower-bloom-by-studiolhb"
  },
  {
    name: "Two Way Festive Christmas Holiday Ornaments Bauble Snowflakes Stars",
    img: "Two Way Festive Christmas Holiday Ornaments Bauble Snowflakes Stars.jpeg",
    alt: "Two Way Festive Christmas Holiday Ornaments Bauble Snowflakes Stars — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["holiday", "winter"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480152-two-way-festive-christmas-holiday-ornaments-bauble-snowflakes-stars-by-studiolhb"
  },
  {
    name: "Geometric Blueberries Fruit",
    img: "Geometric Blueberries Fruit.jpeg",
    alt: "Geometric Blueberries Fruit — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["botanical", "food-kitchen", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481050-geometric-blueberries-fruit-by-studiolhb"
  },
  {
    name: "Two Way Green Bartlett Pear Kiwi Avocado Fruit",
    img: "Two Way Green Bartlett Pear Kiwi Avocado Fruit.jpeg",
    alt: "Two Way Green Bartlett Pear Kiwi Avocado Fruit — Two way pattern on a placemat by Studio LHB",
    cats: ["botanical", "food-kitchen", "fall", "summer"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480939-two-way-green-bartlett-pear-kiwi-avocado-fruit-by-studiolhb"
  },
  {
    name: "Two Way Half Brick Rustic Woodland Cabincore Pinecones",
    img: "Two Way Half Brick Rustic Woodland Cabincore Pinecones.jpeg",
    alt: "Two Way Half Brick Rustic Woodland Cabincore Pinecones — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479314-two-way-half-brick-rustic-woodland-cabincore-pinecones-by-studiolhb"
  },
  {
    name: "Two Way Half Drop Pastel Ice Cream Cone Summer Treat",
    img: "Two Way Half Drop Pastel Ice Cream Cone Summer Treat.jpeg",
    alt: "Two Way Half Drop Pastel Ice Cream Cone Summer Treat — Two way pattern on napkins by Studio LHB",
    cats: ["food-kitchen", "summer", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482030-two-way-half-drop-pastel-ice-cream-cone-summer-treat-by-studiolhb"
  },
  {
    name: "Two Way Half Drop Textured Coffee Bean Chefcore",
    img: "Two Way Half Drop Textured Coffee Bean Chefcore.jpeg",
    alt: "Two Way Half Drop Textured Coffee Bean Chefcore — Two way pattern on napkins by Studio LHB",
    cats: ["food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479373-two-way-half-drop-textured-coffee-bean-chefcore-by-studiolhb"
  },
  {
    name: "Two Way Iridescent Feathers Blender",
    img: "Two Way Iridescent Feathers Blender.jpeg",
    alt: "Two Way Iridescent Feathers Blender — Two way pattern on napkins by Studio LHB",
    cats: ["animal", "blender"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479407-two-way-iridescent-feathers-blender-by-studiolhb"
  },
  {
    name: "Two Way Multicolored Badminton Recreation Sport Racket",
    img: "Two Way Multicolored Badminton Recreation Sport Racket.jpeg",
    alt: "Two Way Multicolored Badminton Recreation Sport Racket — Two way pattern on tea towel by Studio LHB",
    cats: ["recreation"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479109-two-way-multicolored-badminton-recreation-sport-racket-by-studiolhb"
  },
  {
    name: "Two Way Multicolored Badminton Shuttlecock",
    img: "Two Way Multicolored Badminton Shuttlecock.jpeg",
    alt: "Two Way Multicolored Badminton Shuttlecock — Two way pattern on wallpaper by Studio LHB",
    cats: ["recreation"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479111-two-way-multicolored-badminton-shuttlecock-by-studiolhb"
  },
  {
    name: "Two Way Red White Stripe Candy Cane with Green Bow",
    img: "Two Way Red White Stripe Candy Cane with Green Bow.jpeg",
    alt: "Two Way Red White Stripe Candy Cane with Green Bow — Two way pattern on a placemat by Studio LHB",
    cats: ["food-kitchen", "holiday", "winter"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479308-two-way-red-white-stripe-candy-cane-green-bow-by-studiolhb"
  },
  {
    name: "Two Way Watercolor Sea Turtle Geometric Shell",
    img: "Two Way Watercolor Sea Turtle Geometric Shell.jpeg",
    alt: "Two Way Watercolor Sea Turtle Geometric Shell — Two way pattern on standard pillowcase by Studio LHB",
    cats: ["coastal", "animal"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479693-two-way-watercolor-sea-turtle-geometric-blue-shell-by-studiolhb"
  },
  {
    name: "Two Way Whimsical Botanical Carrot Root Vegetable Garden",
    img: "Two Way Whimsical Botanical Carrot Root Vegetable Garden.jpeg",
    alt: "Two Way Whimsical Botanical Carrot Root Vegetable Garden — Two way pattern on napkins by Studio LHB",
    cats: ["food-kitchen", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1480159-two-way-whimsical-botanical-carrot-root-vegetable-garden-by-studiolhb"
  },
  {
    name: "Vintage Retro Cherry Strawberry Glass Jam Jars",
    img: "Vintage Retro Cherry Strawberry Glass Jam Jars.jpeg",
    alt: "Vintage Retro Cherry Strawberry Glass Jam Jars — One way pattern on placemat by Studio LHB",
    cats: ["food-kitchen", "vintage-retro", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479099-vintage-retro-cherry-strawberry-glass-jam-jars-by-studiolhb"
  },
  {
    name: "Watercolor Boho Coastal Beach Seashell Toss",
    img: "Watercolor Boho Coastal Beach Seashell Toss.jpeg",
    alt: "Watercolor Boho Coastal Beach Seashell Toss — Toss pattern on table runner by Studio LHB",
    cats: ["coastal", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479332-watercolor-boho-coastal-beach-seashell-toss-by-studiolhb"
  },
  {
    name: "Watercolor Geometric Origami Paper Cups",
    img: "Watercolor Geometric Origami Paper Cups.jpeg",
    alt: "Watercolor Geometric Origami Paper Cups — Two way pattern on curtains by Studio LHB",
    cats: ["geometric", "origami", "abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479073-watercolor-geometric-origami-paper-cups-by-studiolhb"
  },
  {
    name: "Watercolor Paw Print Toss Blender with Hearts",
    img: "Watercolor Paw Print Toss Blender with Hearts.jpeg",
    alt: "Watercolor Paw Print Toss Blender with Hearts — Toss pattern on napkins by Studio LHB",
    cats: ["animals", "blender"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479329-watercolor-paw-print-toss-blender-hearts-by-studiolhb"
  },
  {
    name: "Watercolor Paw Print Half Drop",
    img: "Watercolor Paw Print Half Drop.jpeg",
    alt: "Watercolor Paw Print Half Drop — Two way pattern on throw pillow by Studio LHB",
    cats: ["animals"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479052-watercolor-paw-print-half-drop-by-studiolhb"
  },
  {
    name: "Watercolor Spring Easter Bunny Silhouette",
    img: "Watercolor Spring Easter Bunny Silhouette.jpeg",
    alt: "Watercolor Spring Easter Bunny Silhouette — One way pattern on placemat by Studio LHB",
    cats: ["animals", "holiday", "baby-kids", "spring"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1479128-watercolor-spring-easter-bunny-silhouette-by-studiolhb"
  },
  {
    name: "Wild West Rustic Vintage Southwestern Americana",
    img: "Wild West Rustic Vintage Southwestern Americana.jpeg",
    alt: "Wild West Rustic Vintage Southwestern Americana — One way pattern on throw blanket by Studio LHB",
    cats: ["animals"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482021-wild-west-rustic-vintage-southwestern-americana-by-studiolhb"
  },
  {
    name: "Woodland Fox Forest Animal Baby Nursery Room",
    img: "Woodland Fox Forest Animal Baby Nursery Room.jpeg",
    alt: "Woodland Fox Forest Animal Baby Nursery Room — One way pattern on standard pillowcase by Studio LHB",
    cats: ["animals", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1481975-woodland-fox-forest-animal-baby-nursery-room-by-studiolhb"
  },
  {
    name: "Half Drop Bright Cheerful Yellow Sunflower",
    img: "Half Drop Bright Cheerful Yellow Sunflower.jpeg",
    alt: "Half Drop Bright Cheerful Yellow Sunflower — Four way pattern on napkins by Studio LHB",
    cats: ["blender", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1482046-half-drop-bright-cheerful-yellow-sunflower-by-studiolhb"
  },
   {
    name: "Hothouse Tropical Floral Vibrant Maximalist",
    img: "Hothouse Tropical Floral Vibrant Maximalist.jpeg",
    alt: "Hothouse Tropical Floral Vibrant Maximalist — One way pattern on throw blanket by Studio LHB",
    cats: ["summer", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1484161-hothouse-tropical-floral-vibrant-maximalist-by-studiolhb"
   },
 {
    name: "Rustic Circus Diamond Dot Stripe Half Drop",
    img: "New Rustic Circus Diamond Dot Stripe Half Drop.jpeg",
    alt: "Rustic Circus Diamond Dot Stripe Half Drop — Two way diamond and polka dot stripe pattern on table runner by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1485611-rustic-circus-diamond-dot-stripe-half-drop-by-studiolhb"
   },   
 {
    name: "Lemon Citrus Fruit Slice Rustic Block Print",
    img: "Lemon Citrus Fruit Slice Rustic Block Print.jpeg",
    alt: "Lemon Citrus Fruit Slice Rustic Block Print — Two way lemon slice block print on table runner and napkins by Studio LHB",
    cats: ["blender", "geometric", "abstract", "botanical", "food-kitchen"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487134-lemon-citrus-fruit-slice-rustic-block-print-by-studiolhb"
   },  
   {
    name: "Tonal Textured Square Quilt Blocks",
    img: "Tonal Textured Square Quilt Blocks.jpeg",
    alt: "Tonal Textured Square Quilt Blocks — Non directional patchwork geometric square print on table runner and napkins by Studio LHB",
    cats: ["blender", "geometric", "abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487706-tonal-textured-square-quilt-blocks-blender-low-volume-by-studiolhb"
   }, 
  {
    name: "Earthy Textural Boho Geometric Sun Blender",
    img: "Earthy Textural Boho Geometric Sun Blender.jpeg",
    alt: "Earthy Textural Boho Geometric Sun Blender — One way geometric boho sun blender on toss pillow by Studio LHB",
    cats: ["blender", "geometric", "abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487743-earthy-textural-boho-geometric-sun-blender-by-studiolhb"
   }, 
   {
    name: "Abstract Blue Textured Floral Lattice Trellis Blender",
    img: "Abstract Blue Textured Floral Lattice Trellis Blender.jpeg",
    alt: "Abstract Blue Textured Floral Lattice Trellis Blender — Two way geometric abstract botanical floral lattice hexagon blender on toss pillow by Studio LHB",
    cats: ["blender", "geometric", "abstract", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487755-abstract-blue-textured-floral-lattice-trellis-blender-by-studiolhb"
   }, 
   {
    name: "Textured Delicate Botanical Ginkgo Leaf Blender",
    img: "Textured Delicate Botanical Ginkgo Leaf Blender.jpeg",
    alt: "Textured Delicate Botanical Ginkgo Leaf Blender — Toss botanical green monochrome ginkgo leaf blender on table runner and napkins by Studio LHB",
    cats: ["blender", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487754-textured-delicate-botanical-ginkgo-leaf-blender-by-studiolhb"
   }, 
    {
    name: "Nautical Coastal Vertical Ticking Stripe",
    img: "Nautical Coastal Vertical Ticking Stripe.jpeg",
    alt: "Nautical Coastal Vertical Ticking Stripe — Vertical stripe on wallpaper by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1487873-nautical-coastal-vertical-ticking-stripe-by-studiolhb"
   }, 
  {
    name: "Bubble Polka Dots Geometric Blender Toss",
    img: "Bubble Polka Dots Geometric Blender Toss.jpeg",
    alt: "Bubble Polka Dots Geometric Blender Toss — Bubble toss on wallpaper by Studio LHB",
    cats: ["blender", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1488202-bubble-polka-dots-geometric-blender-toss-by-studiolhb"
   }, 
  {
    name: "Rustic Abstract Wood Grain Botanical Blender",
    img: "Rustic Abstract Wood Grain Botanical Blender.jpeg",
    alt: "Rustic Abstract Wood Grain Botanical Blender — Two way abstract wood grain on toss pillow by Studio LHB",
    cats: ["blender", "abstract", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1488309-rustic-abstract-wood-grain-botanical-blender-by-studiolhb"
   }, 
    {
    name: "Ikat Geometric Layered Textured Diamond Half Drop",
    img: "Ikat Geometric Layered Textured Diamond Half Drop.jpeg",
    alt: "Ikat Geometric Layered Textured Diamond Half Drop — Two way abstract pattern on placemat by Studio LHB",
    cats: ["blender", "abstract", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490713-ikat-geometric-layered-textured-diamond-half-drop-by-studiolhb"
   }, 
   {
    name: "Soft Vintage Geometric Star Floral Lace Doily",
    img: "Soft Vintage Geometric Star Floral Lace Doily.jpeg",
    alt: "Soft Vintage Geometric Star Floral Lace Doily — Two way abstract pattern on wallpaper by Studio LHB",
    cats: ["blender", "abstract", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490714-soft-vintage-geometric-star-floral-lace-doily-by-studiolhb"
   }, 
  {
    name: "Pine Evergreen Winter Botanical Tree Blender",
    img: "Pine Evergreen Winter Botanical Tree Blender.jpeg",
    alt: "Pine Evergreen Winter Botanical Tree Blender — Toss pattern on sheet set by Studio LHB",
    cats: ["blender", "holiday", "botanical"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490718-pine-evergreen-winter-botanical-tree-blender-by-studiolhb"
   }, 
 {
    name: "Blue Angular Geometric Jacquard Tile Shapes",
    img: "Blue Angular Geometric Jacquard Tile Shapes.jpeg",
    alt: "Blue Angular Geometric Jacquard Tile Shapes — Two way abstract pattern on wallpaper by Studio LHB",
    cats: ["blender", "abstract", "geometric"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490719-blue-angular-geometric-jacquard-tile-shapes-by-studiolhb"
   }, 
{
    name: "Heritage Plaid Geometric Holiday Diamond Blender",
    img: "Heritage Plaid Geometric Holiday Diamond Blender.jpeg",
    alt: "Heritage Plaid Geometric Holiday Diamond Blender — Two way abstract pattern on throw pillow by Studio LHB",
    cats: ["blender", "abstract", "geometric", "holiday"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490720-heritage-plaid-geometric-holiday-diamond-blender-by-studiolhb"
   }, 
  {
    name: "Playful Jungle Botanical Tropical Leaves",
    img: "Playful Jungle Botanical Tropical Leaves.jpeg",
    alt: "Playful Jungle Botanical Tropical Leaves — Two way pattern on throw pillow by Studio LHB",
    cats: ["blender", "baby-kids"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1490721-playful-jungle-botanical-tropical-leaves-by-studiolhb"
   },
  {
    name: "Retro Faded Resort Tropical Leaves Beach Waves Boho Sun",
    img: "Retro Faded Resort Tropical Leaves Beach Waves Boho Sun.jpeg",
    alt: "Retro Faded Resort Tropical Leaves Beach Waves Boho Sun — One way pattern on wallpaper by Studio LHB",
    cats: ["coastal", "abstract", "botanical","vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1493399-retro-faded-resort-tropical-leaves-beach-waves-boho-sun-by-studiolhb"
   }, 
  {
    name: "Chintz Revival Floral Botanical Harlequin Lattice Grid",
    img: "Chintz Revival Floral Botanical Harlequin Lattice Grid.jpeg",
    alt: "Chintz Revival Floral Botanical Harlequin Lattice Grid — One way pattern on wallpaper by Studio LHB",
    cats: ["geometric", "abstract", "botanical","vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1494612-chintz-revival-floral-botanical-harlequin-lattice-grid-by-studiolhb"
   }, 
   {
    name: "Tossed Yellow Bananas Tropical Fruit Summer",
    img: "Tossed Yellow Bananas Tropical Fruit Summer.jpeg",
    alt: "Tossed Yellow Bananas Tropical Fruit Summer — Tossed pattern on wallpaper by Studio LHB",
    cats: ["food-kitchen", "summer", "blender", "botanical","vintage-retro"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1501032-tossed-yellow-bananas-tropical-fruit-summer-by-studiolhb"
   }, 
   {
    name: "Ginkgo Leaf Line Art Zen Botanical Garden",
    img: "Ginkgo Leaf Line Art Zen Botanical Garden.jpeg",
    alt: "Ginkgo Leaf Line Art Zen Botanical Garden — Two way pattern on a tablecloth by Studio LHB",
    cats: ["spring", "summer", "blender", "botanical","abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1503717-ginkgo-leaf-line-art-zen-botanical-garden-by-studiolhb"
   }, 
     {
    name: "Koi Fish Lily Pad Line Art Botanical Zen Garden",
    img: "Koi Fish Lily Pad Line Art Botanical Zen Garden.jpeg",
    alt: "Koi Fish Lily Pad Line Art Botanical Zen Garden — Two way pattern on a throw pillow by Studio LHB",
    cats: ["animals", "blender", "botanical","abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1503723-koi-fish-lily-pad-line-art-botanical-zen-garden-by-studiolhb"
   }, 
     {
    name: "Outline One Way Japanese Origami Hearts",
    img: "Outline One Way Japanese Origami Hearts.jpeg",
    alt: "Outline One Way Japanese Origami Hearts — One way pattern on a table runner and napkins by Studio LHB",
    cats: ["geometric", "blender", "origami","abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1505840-outline-one-way-japanese-origami-hearts-by-studiolhb"
   }, 
     {
    name: "Outline Two Way Japanese Origami Hearts",
    img: "Outline Two Way Japanese Origami Hearts.jpeg",
    alt: "Outline Two Way Japanese Origami Hearts — Two way pattern on a tablecloth by Studio LHB",
    cats: ["geometric", "blender", "origami","abstract"],
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1505839-outline-two-way-japanese-origami-hearts-by-studiolhb"      
   }, 
       {
    name: "Outline Tossed Japanese Origami Hearts",
    img: "Outline Tossed Japanese Origami Hearts.jpeg",
    alt: "Outline Tossed Japanese Origami Hearts — Tossed pattern on wallpaper by Studio LHB",
    cats: ["geometric", "blender", "origami","abstract"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1505838-outline-tossed-japanese-origami-hearts-by-studiolhb"    
   }, 
        {
    name: "Outline Japanese Origami Crane and Ginkgo Leaf",
    img: "Outline Japanese Origami Crane and Ginkgo Leaf.jpeg",
    alt: "Outline Japanese Origami Crane and Ginkgo Leaf — One way pattern on throw pillow by Studio LHB",
    cats: ["geometric", "blender", "origami","abstract","botanical", "animals"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1508451-outline-japanese-origami-crane-ginkgo-leaf-by-studiolhb"    
   }, 
         {
    name: "Opulent Halloween Moody Baroque Colorful Pumpkins Leaves",
    img: "Opulent Halloween Moody Baroque Colorful Pumpkins Leaves.jpeg",
    alt: "Opulent Halloween Moody Baroque Colorful Pumpkins Leaves — Toss pattern on wallpaper by Studio LHB",
    cats: ["geometric", "fall", "food+kitchen","abstract","botanical", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1509353-opulent-halloween-moody-baroque-colorful-pumpkins-leaves-by-studiolhb"
   }, 

         {
    name: "Ornate White Geometric Floral Lace Vintage Diamond Baroque",
    img: "Ornate White Geometric Floral Lace Vintage Diamond Baroque.jpeg",
    alt: "Ornate White Geometric Floral Lace Vintage Diamond Baroque — Non directional pattern on wallpaper by Studio LHB",
    cats: ["geometric", "abstract","blender"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1510389-ornate-white-geometric-floral-lace-vintage-diamond-baroque-by-studiolhb"  
   }, 

  
         {
    name: "Gothic Black Lace Geometric Floral Vintage Baroque",
    img: "Gothic Black Lace Geometric Floral Vintage Baroque.jpeg",
    alt: "Gothic Black Lace Geometric Floral Vintage Baroque — Non directional pattern on wallpaper by Studio LHB",
    cats: ["geometric", "abstract","blender"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1510394-gothic-black-lace-geometric-floral-vintage-baroque-by-studiolhb"
   }, 

           {
    name: "One Way Japanese Origami Paper Crane Outline",
    img: "One Way Japanese Origami Paper Crane Blue Outline.jpeg",
    alt: "One Way Japanese Origami Paper Crane Outline — One way pattern on table runner and napkins by Studio LHB",
    cats: ["geometric", "abstract","blender", "origami","animals"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1510428-one-way-japanese-origami-paper-crane-outline-by-studiolhb"  
   }, 


           {
    name: "Tossed Origami Ladybug Insect Beetle Outline",
    img: "Tossed Origami Ladybug Insect Beetle Outline.jpeg",
    alt: "Tossed Origami Ladybug Insect Beetle Outline — Tossed pattern on table runner and napkins by Studio LHB",
    cats: ["geometric", "abstract","blender", "origami","animals"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1510443-tossed-origami-ladybug-insect-beetle-outline-by-studiolhb"  
   }, 

           {
    name: "Tossed Line Art Outline Origami Butterfly Insect",
    img: "Tossed Line Art Outline Origami Butterfly Insect.jpeg",
    alt: "Tossed Line Art Outline Origami Butterfly Insect — Tossed pattern on throw pillow by Studio LHB",
    cats: ["geometric", "abstract","blender", "origami","animals"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1515312-tossed-line-art-outline-origami-butterfly-insect-by-studiolhb"  
   }, 

             {
    name: "Tossed Herbarium Botanicals Wild Flowers Leaves Nature",
    img: "Tossed Herbarium Botanicals Wild Flowers Leaves Nature.jpeg",
    alt: "Tossed Herbarium Botanicals Wild Flowers Leaves Nature — Tossed pattern on wallpaper by Studio LHB",
    cats: ["botanical", "summer","vintage-retro"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1515836-tossed-herbarium-botanicals-wild-flowers-leaves-nature-by-studiolhb"  
   }, 

               {
    name: "Merry Maximalist Winter Christmas Holiday Ornament Cookies",
    img: "Merry Maximalist Winter Christmas Holiday Ornament Cookies.jpeg",
    alt: "Merry Maximalist Winter Christmas Holiday Ornament Cookies — One way pattern on a tablecloth by Studio LHB",
    cats: ["botanical", "winter","food-kitchen", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1517749-merry-maximalist-winter-christmas-holiday-ornament-cookies-by-studiolhb"
   }, 

                 {
    name: "Painted Textured Pastel Geometric Polka Dots",
    img: "Painted Textured Pastel Geometric Polka Dots.jpeg",
    alt: "Painted Textured Pastel Geometric Polka Dots — Tossed pattern on wallpaper by Studio LHB",
    cats: ["blender", "summer","abstract", "geometric", "rainbow", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1515341-painted-textured-pastel-geometric-polka-dots-by-studiolhb"
   }, 

               {
    name: "Lucky Puffy Star Japanese Origami Celestial",
    img: "Lucky Puffy Star Japanese Origami Celestial.jpeg",
    alt: "Lucky Puffy Star Japanese Origami Celestial — Half drop pattern on a throw blanket by Studio LHB",
    cats: ["baby-kids", "night-sky","origami", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1523509-lucky-puffy-star-japanese-origami-celestial-by-studiolhb"
   }, 
           {
    name: "Colorful Jelly Bean Candy Easter Spring Toss",
    img: "Colorful Jelly Bean Candy Easter Spring Toss.jpeg",
    alt: "Colorful Jelly Bean Candy Easter Spring Toss — Toss pattern on a tea towel by Studio LHB",
    cats: ["baby-kids", "food-kitchen","holiday", "rainbow", "spring"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1523529-colorful-jelly-bean-candy-easter-spring-toss-by-studiolhb"
   }, 
             {
    name: "Winter Christmas Ornament Bauble Striped",
    img: "Winter Christmas Ornament Bauble Striped.jpeg",
    alt: "Winter Christmas Ornament Bauble Striped — Two way pattern on a table runner by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1525746-winter-christmas-ornament-bauble-striped-by-studiolhb"              
   }, 
        {
    name: "Christmas Winter Ornament Bauble Dot Striped",
    img: "Christmas Winter Ornament Bauble Dot Striped.jpeg",
    alt: "Christmas Winter Ornament Bauble Dot Striped — One way pattern on a tablecloth by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1525760-christmas-winter-ornament-bauble-dot-striped-by-studiolhb"              
   }, 
         {
    name: "Painted Hydrangea Blooms Leaves Vintage Cottage Garden",
    img: "Painted Hydrangea Blooms Leaves Vintage Cottage Garden.jpeg",
    alt: "Painted Hydrangea Blooms Leaves Vintage Cottage Garden — One way pattern on wallpaper by Studio LHB",
    cats: ["abstract", "botanical", "summer", "vintage-retro"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1528264-painted-hydrangea-blooms-leaves-vintage-cottage-garden-by-studiolhb"              
   }, 
       {
    name: "Tossed Summer Strawberries Fruit Garden Party",
    img: "Tossed Summer Strawberries Fruit Garden Party.jpeg",
    alt: "Tossed Summer Strawberries Fruit Garden Party — Tossed pattern on a tea towel by Studio LHB",
    cats: ["botanical", "summer", "vintage-retro", "food-kitchen"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1528271-tossed-summer-strawberries-fruit-garden-party-by-studiolhb"              
   }, 

     {
    name: "Iridescent Glitter Crystal Geometric Gemstone",
    img: "Iridescent Glitter Crystal Geometric Gemstone.jpeg",
    alt: "Iridescent Glitter Crystal Geometric Gemstone — Two way pattern on a throw pillow by Studio LHB",
    cats: ["abstract", "blenders", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1528283-iridescent-glitter-crystal-geometric-gemstone-by-studiolhb"              
   }, 

  
     {
    name: "Tossed Rustic Painted Leaves Botanical Garden",
    img: "Tossed Rustic Painted Leaves Botanical Garden.jpeg",
    alt: "Tossed Rustic Painted Leaves Botanical Garden — Tossed pattern on wallpaper by Studio LHB",
    cats: ["abstract", "blenders", "botanical", "summer"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1530741-tossed-rustic-painted-leaves-botanical-garden-by-studiolhb"              
   }, 
  
     {
    name: "Elevated Classics Diamond Tiles Diagonal Plaid",
    img: "Elevated Classics Diamond Tiles Diagonal Plaid.jpeg",
    alt: "Elevated Classics Diamond Tiles Diagonal Plaid — Non directional pattern on a throw blanket by Studio LHB",
    cats: ["abstract", "blenders", "geometric", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1530715-elevated-classics-diamond-tiles-diagonal-plaid-by-studiolhb"              
   }, 

  
     {
    name: "Painted Leaves Stripes Lines Botanical Garden",
    img: "Painted Leaves Stripes Lines Botanical Garden.jpeg",
    alt: "Painted Leaves Stripes Lines Botanical Garden — Two way pattern on wallpaper by Studio LHB",
    cats: ["abstract", "blenders", "botanical", "summer"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1530748-painted-leaves-stripes-lines-botanical-garden-by-studiolhb"              
   }, 

       {
    name: "Christmas Ornament Baubles Lace",
    img: "Christmas Ornament Baubles Lace.jpeg",
    alt: "Christmas Ornament Baubles Lace — One way pattern on a table runner by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1532502-christmas-ornament-baubles-lace-by-studiolhb"              
   }, 

  
       {
    name: "Ornament Baubles Hearts",
    img: "Ornament Baubles Hearts.jpeg",
    alt: "Ornament Baubles Hearts — One way pattern on placemats by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1532509-christmas-ornament-baubles-hearts-by-studiolhb"            
   }, 


  
       {
    name: "Two Way Christmas Winter Ornament Bauble Stars",
    img: "Two Way Christmas Winter Ornament Bauble Stars.jpeg",
    alt: "Two Way Christmas Winter Ornament Bauble Stars — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1534962-two-way-christmas-winter-ornament-bauble-stars-by-studiolhb"        
   }, 

  
  
       {
    name: "Heart Lollipop Candy with Bow",
    img: "Heart Lollipop Candy with Bow.jpeg",
    alt: "Heart Lollipop Candy with Bow — One way pattern on throw blanket by Studio LHB",
    cats: ["baby-kids", "food-kitchen"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1534986-heart-lollipop-candy-bow-by-studiolhb"        
   }, 
    
       {
    name: "Two Way Vintage Rustic Industrial Light Bulb",
    img: "Two Way Vintage Rustic Industrial Light Bulb.jpeg",
    alt: "Two Way Vintage Rustic Industrial Light Bulb — Two way pattern on table runner and napkins by Studio LHB",
    cats: ["blenders", "vintage-retro"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1537837-two-way-vintage-rustic-industrial-light-bulb-by-studiolhb"        
   }, 

         {
    name: "Two Way Festive Winter Christmas Light Bulb",
    img: "Two Way Festive Winter Christmas Light Bulb.jpeg",
    alt: "Two Way Festive Winter Christmas Light Bulb — Two way pattern on a tablecloth by Studio LHB",
    cats: ["blenders", "vintage-retro","holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1537489-two-way-festive-winter-christmas-light-bulb-by-studiolhb"        
   }, 

         {
    name: "Patchwork Revival Quilted Hand Embroidery Japan Asian Inspired",
    img: "Patchwork Revival Quilted Hand Embroidery Japan Asian Inspired.jpeg",
    alt: "Patchwork Revival Quilted Hand Embroidery Japan Asian Inspired — One way pattern on wallpaper by Studio LHB",
    cats: ["animals", "vintage-retro", "botanical", "geometric", "origami"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1538756-patchwork-revival-quilted-hand-embroidery-japan-asian-inspired-by-studiolhb"        
   },

           {
    name: "One Way White Yellow Flower Sewing Pin Vintage Notions",
    img: "One Way White Yellow Flower Sewing Pin Vintage Notions.jpeg",
    alt: "One Way White Yellow Flower Sewing Pin Vintage Notions — One way pattern on a tea towel by Studio LHB",
    cats: ["botanical", "geometric", "spring", "summer", "vintage-retro"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1540047-one-way-white-yellow-flower-sewing-pin-vintage-notions-by-studiolhb"        
   },

             {
    name: "One Way Pink Purple Heart Sewing Pin Vintage Notions",
    img: "One Way Pink Purple Heart Sewing Pin Vintage Notions.jpeg",
    alt: "One Way Pink Purple Heart Sewing Pin Vintage Notions — One way pattern on a placemat by Studio LHB",
    cats: ["geometric", "vintage-retro", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1540046-one-way-pink-purple-heart-sewing-pin-vintage-notions-by-studiolhb"        
   },
        {
    name: "Heart Flower Round Sewing Pin Vintage Notions Toss",
    img: "Heart Flower Round Sewing Pin Vintage Notions Toss.jpeg",
    alt: "Heart Flower Round Sewing Pin Vintage Notions Toss — Toss pattern on wallpaper by Studio LHB",
    cats: ["botanical", "geometric", "spring", "summer", "vintage-retro", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1540030-heart-flower-round-sewing-pin-vintage-notions-toss-by-studiolhb"        
   },

          {
    name: "Tossed Rainbow Round Sewing Pin Vintage Notion",
    img: "Tossed Rainbow Round Sewing Pin Vintage Notion.jpeg",
    alt: "Tossed Rainbow Round Sewing Pin Vintage Notion — Toss pattern on throw pillow by Studio LHB",
    cats: ["vintage-retro", "rainbow"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1541257-tossed-rainbow-round-sewing-pin-vintage-notion-by-studiolhb"        
   },

  
          {
    name: "One Way Multicolored Round Sewing Pin Vintage Notion",
    img: "One Way Multicolored Round Sewing Pin Vintage Notion.jpeg",
    alt: "One Way Multicolored Round Sewing Pin Vintage Notion — One way pattern on wallpaper by Studio LHB",
    cats: ["vintage-retro", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1541250-one-way-multicolored-round-sewing-pin-vintage-notion-by-studiolhb"        
   },

            {
    name: "Monochromatic Coquette Bows and Dots Blender",
    img: "Monochromatic Coquette Bows and Dots Blender.jpeg",
    alt: "Monochromatic Coquette Bows and Dots Blender — One way pattern on a throw pillow by Studio LHB",
    cats: ["blenders", "geometric", "baby-kids"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1544619-coquette-bows-dots-blender-by-studiolhb"        
   },

              {
    name: "Tossed Celebration Festive Birthday Party Confetti",
    img: "Tossed Celebration Festive Birthday Party Confetti.jpeg",
    alt: "Tossed Celebration Festive Birthday Party Confetti — Tossed pattern on a table runner by Studio LHB",
    cats: ["blenders", "geometric", "baby-kids", "summer", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1545346-tossed-celebration-festive-birthday-party-confetti-by-studiolhb"        
   },

                {
    name: "Organic Rustic Painted Rainbow Geometric Rings Circles",
    img: "Organic Rustic Painted Rainbow Geometric Rings Circles.jpeg",
    alt: "Organic Rustic Painted Rainbow Geometric Rings Circles — Non directional pattern on wallpaper by Studio LHB",
    cats: ["blenders", "geometric", "baby-kids", "rainbow", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1545349-organic-rustic-painted-rainbow-geometric-rings-circles-by-studiolhb"        
   },
                  {
    name: "Looped Decorative Green and Gold Stripes",
    img: "Looped Decorative Green and Gold Stripes.jpeg",
    alt: "Looped Decorative Green and Gold Stripes — Two way pattern on wallpaper by Studio LHB",
    cats: ["retro-vintage", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1546614-looped-decorative-green-gold-stripes-by-studiolhb"        
   },

                    {
    name: "Half Drop Powder Blue Winter Christmas Snowflakes",
    img: "Half Drop Powder Blue Winter Christmas Snowflakes.jpeg",
    alt: "Half Drop Powder Blue Winter Christmas Snowflakes — Non directional pattern on a table runner and napkins by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1547368-half-drop-powder-blue-winter-christmas-snowflakes-by-studiolhb"        
   },

                     {
    name: "Christmas Winter Holiday Sweet Treats Snowflakes",
    img: "Christmas Winter Holiday Sweet Treats Snowflakes.jpeg",
    alt: "Christmas Winter Holiday Sweet Treats Snowflakes — One way pattern on a throw blanket by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1546940-christmas-winter-holiday-sweet-treats-snowflakes-by-studiolhb"        
   },
                  {
    name: "Cozy Cabincore Winter Rustic Woodland Forest",
    img: "Cozy Cabincore Winter Rustic Woodland Forest.jpeg",
    alt: "Cozy Cabincore Winter Rustic Woodland Forest — One way pattern on a throw blanket by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1546862-cozy-cabincore-winter-rustic-woodland-forest-by-studiolhb"        
   },

                 {
    name: "Christmas Winter Space Boots and Snowflakes",
    img: "Christmas Winter Space Boots and Snowflakes.jpeg",
    alt: "Christmas Winter Space Boots and Snowflakes — One way pattern on a table runner and napkins by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1549909-christmas-winter-space-boots-snowflakes-by-studiolhb"        
   },

                   {
    name: "Winter Christmas Snowflakes and Dots",
    img: "Winter Christmas Snowflakes and Dots.jpeg",
    alt: "Winter Christmas Snowflakes and Dots — Non directional pattern on a throw blanket by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1550385-winter-christmas-snowflakes-dots-by-studiolhb"        
   },

                   {
    name: "Red and Green Round Peppermint Christmas Candy",
    img: "Red and Green Round Peppermint Christmas Candy.jpeg",
    alt: "Red and Green Round Peppermint Christmas Candy — Non directional pattern on a table runner and napkins by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1551569-red-green-round-peppermint-christmas-candy-by-studiolhb"        
   },

  
                   {
    name: "Tossed Winter Christmas Peppermints and Candy Canes",
    img: "Tossed Winter Christmas Peppermints and Candy Canes.jpeg",
    alt: "Tossed Winter Christmas Peppermints and Candy Canes — Non directional pattern on a throw blanket by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1551584-tossed-winter-christmas-peppermints-candy-canes-by-studiolhb"        
   },

    
                   {
    name: "Botanical Holiday Winter Berry Sprig",
    img: "Botanical Holiday Winter Berry Sprig.jpeg",
    alt: "Botanical Holiday Winter Berry Sprig — Two way pattern on a tablecloth by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1553513-botanical-holiday-winter-berry-sprig-by-studiolhb"        
   },

                     {
    name: "Vintage Stripes Textured Ginkgo Leaves Dots",
    img: "Vintage Stripes Textured Ginkgo Leaves Dots.jpeg",
    alt: "Vintage Stripes Textured Ginkgo Leaves Dots — Two way pattern on wallpaper by Studio LHB",
    cats: ["vintage-retro", "botanical"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1554673-vintage-stripes-textured-ginkgo-leaves-dots-by-studiolhb"        
   },

              {
    name: "Christmas Red and Green Candy Canes with Bows",
    img: "Christmas Red and Green Candy Canes with Bows.jpeg",
    alt: "Christmas Red and Green Candy Canes with Bows — Tossed pattern on a tablecloth by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1553526-christmas-red-green-candy-canes-bows-by-studiolhb"        
   },

  
              {
    name: "Winter Christmas Red and Green Striped Candy Canes",
    img: "Winter Christmas Red and Green Striped Candy Canes.jpeg",
    alt: "Winter Christmas Red and Green Striped Candy Canes — Tossed pattern on a tablecloth by Studio LHB",
    cats: ["holiday", "winter"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1553545-winter-christmas-red-green-striped-candy-canes-by-studiolhb"        
   },

    
              {
    name: "Tossed Gold Yellow Crescent Moons Dots Stars",
    img: "Tossed Gold Yellow Crescent Moons Dots Stars.jpeg",
    alt: "Tossed Gold Yellow Crescent Moons Dots Stars — Tossed pattern on a throw blanket by Studio LHB",
    cats: ["baby-kids", "blender", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1555900-tossed-gold-yellow-crescent-moons-dots-stars-by-studiolhb"        
   },

      
              {
    name: "Half Brick Whimsical Botanical Flower",
    img: "Half Brick Whimsical Botanical Flower.jpeg",
    alt: "Half Brick Whimsical Botanical Flower — Two way pattern on a throw blanket by Studio LHB",
    cats: ["botanical", "summer", "spring"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1559341-half-brick-whimsical-botanical-flower-by-studiolhb"        
   },
              {
    name: "Celebration Birthday Candles",
    img: "Celebration Birthday Candles.jpeg",
    alt: "Celebration Birthday Candles — One way pattern on a table runner and napkins by Studio LHB",
    cats: ["baby-kids", "holiday"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1561445-celebration-birthday-candles-by-studiolhb"        
   },

                {
    name: "Ginkgo Leaves Asian Inspired Botanical Garden",
    img: "Ginkgo Leaves Asian Inspired Botanical Garden.jpeg",
    alt: "Ginkgo Leaves Asian Inspired Botanical Garden — Two way pattern on a table runner and napkins by Studio LHB",
    cats: ["botanical", "spring"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1563240-ginkgo-leaves-asian-inspired-botanical-garden-by-studiolhb"        
   },

                  {
    name: "Green Vintage Stripes and Textured Hand Drawn Dots",
    img: "Green Vintage Stripes and Textured Hand Drawn Dots.jpeg",
    alt: "Green Vintage Stripes and Textured Hand Drawn Dots — Two way pattern on a throw pillow by Studio LHB",
    cats: ["vintage-retro", "geometric"], 
    status: "live",
    url: "https://www.spoonflower.com/en/collections/1563229-vintage-stripes-textured-hand-drawn-dots-by-studiolhb"        
   },

                    {
    name: "Multicolored Textured Decorative Pebbles Rocks",
    img: "Multicolored Textured Decorative Pebbles Rocks.jpeg",
    alt: "Multicolored Textured Decorative Pebbles Rocks — Toss pattern on throw blanket by Studio LHB",
    cats: ["baby-kids", "rainbow"], 
    status: "live",
    url: ""        
   },
];

