const menu = [
  {
    title: "Starters",
    options: [
      {
        title: "Assortiment de Salades Marocaines",
        description:
          "A tasting trio of zaalouk (smoky roasted eggplant and tomato), taktouka (charred bell peppers and garlic), and marinated carrot salad with cumin, served with warm khobz.",
      },
      {
        title: "Briouates Croustillantes",
        description:
          "Golden-fried warqa pastry triangles filled with spiced minced lamb or herbed goat cheese, drizzled with wildflower honey.",
      },
      {
        title: "Harira Traditionnelle",
        description:
          "Velvety tomato, lentil, and chickpea soup simmered with ginger, turmeric, saffron, and fresh cilantro, served with dates.",
      },
    ],
  },
  {
    title: "Main Courses",
    options: [
      {
        title: "Tajine de Poulet au Citron Confit et Olives (House Signature)",
        description:
          "Slow-braised chicken thighs in a fragrant ginger, turmeric, and saffron broth, finished with tangy preserved lemons and cracked green olives.",
      },
      {
        title: "Tajine d'Agneau aux Pruneaux et Amandes",
        description:
          "• Fall-off-the-bone lamb shank caramelized with cinnamon, honey-glazed prunes, and toasted Marcona almonds.",
      },
      {
        title: "Tajine de Légumes de Saison & Chermoula",
        description:
          "Hearty root vegetables, chickpeas, and sweet potatoes simmered in a zesty cilantro, garlic, and preserved lemon chermoula sauce (Vegan)",
      },
      {
        title: "Couscous Royal Dar Zitouna",
        description:
          "Fluffy hand-rolled semolina served with seven-vegetable broth, grilled merguez sausage, tender lamb, and roasted chicken.",
      },
    ],
  },
  {
    title: "Sides",
    options: [
      {
        title: "Jawhara (Pastilla au Lait)",
        description:
          "Delicate layers of crisp fried pastry stacked with orange-blossom milk cream and toasted slivered almonds.",
      },
      {
        title: "Salade d'Oranges à la Cannelle",
        description:
          "Chilled segments of sweet navel oranges scented with orange blossom water and Ceylon cinnamon.",
      },
      {
        title: "Assortiment de Pâtisseries Marocaines",
        description:
          "Honey-dipped chebakia with sesame, almond cornes de gazelle, and pistachio ghriba cookies.",
      },
    ],
  },
  {
    title: "Desserts",
    options: [
      {
        title: "Jawhara (Pastilla au Lait).",
        description:
          "Delicate layers of crisp fried pastry stacked with orange-blossom milk cream and toasted slivered almonds.",
      },
      {
        title: "Salade d'Oranges à la Cannelle",
        description:
          "Chilled segments of sweet navel oranges scented with orange blossom water and Ceylon cinnamon.",
      },
      {
        title: "Assortiment de Pâtisseries Marocaines.",
        description:
          "Honey-dipped chebakia with sesame, almond cornes de gazelle, and pistachio ghriba cookies.",
      },
    ],
  },
  {
    title: "Drinks",
    options: [
      {
        title: "Thé à la Menthe Fraîche",
        description:
          "Gunpowder green tea brewed tableside with fresh spearmint leaves.",
      },
      {
        title: "Citronnade à la Fleur d'Oranger",
        description:
          "Fresh-squeezed lemon juice lightly sweetened with honey and a hint of orange blossom water.",
      },
    ],
  },
];

function createPage(menu) {
  const content = menu.reduce(
    (acc, item) =>
      acc +
      `<section>
    <h2>${item.title}</h2>
    <ul>
      ${item.options.reduce(
        (acc, option) =>
          acc +
          `<li>
        <h3>${option.title}</h3>
        <p>${option.description}</p>
        </li>`,
        "",
      )}
    </ul>
    </section>`,
    "",
  );

  return `<div id="menu">
    <h1>Menu</h1>
    ${content}
  </div>
  `;
}

const page = createPage(menu);
export default page;
