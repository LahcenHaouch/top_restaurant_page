/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _about_hero_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./about-hero.png */ \"./src/about-hero.png\");\n\n\nconst page = `\u003cdiv id=\"about\">\n\u003cimg src=\"${_about_hero_png__WEBPACK_IMPORTED_MODULE_0__}\" />\n  \u003ch1>Our Story: Welcome to Dar Zitouna\u003c/h1>\n  \u003cp>\n  Named after the olive tree that anchors traditional Moroccan courtyards, Dar Zitouna is a celebration of slow-cooked comfort, vibrant spices, and timeless hospitality. Every dish on our menu honors generations of family recipes—from the bright, briny notes of our signature preserved lemon and olive chicken tagine to hand-rolled couscous and warm, freshly baked khobz. Whether you are gathering around the table for a leisurely feast or sipping fresh mint tea at the end of the evening, we invite you to experience the warmth, generosity, and rich flavors of Morocco right in the heart of our dining room.\n  \u003c/p>\n  \u003c/div>\n  `;\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (page);\n\n\n//# sourceURL=webpack://top_restaurant_page/./src/about.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _home_hero_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home-hero.png */ \"./src/home-hero.png\");\n\n\nconst page = `\u003cdiv id=\"home\">\n\u003cimg src=\"${_home_hero_png__WEBPACK_IMPORTED_MODULE_0__}\" />\n  \u003ch1>Dar Zitouna: Authentic Moroccan Soul, Slow-Cooked to Perfection\u003c/h1>\n  \u003cp>\n     Step off the bustling street and into the warm, lantern-lit courtyard of Dar Zitouna, where time slows down and every dish tells a story of heritage. We honor the true, unhurried traditions of Moroccan home cooking—no shortcuts, no fusion, just honest recipes passed down through generations. From our signature Djej Mqalli simmered in clay tagines with aged smen and home-cured preserved lemons, to freshly baked khobz pulled straight from the oven, we invite you to gather around the table, share from the same dish, and taste the real Morocco.\n  \u003c/p>\n  \u003c/div>\n  `;\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (page);\n\n\n//# sourceURL=webpack://top_restaurant_page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home */ \"./src/home.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _about__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about */ \"./src/about.js\");\n\n\n\n\nconst tabs = {\n  home: _home__WEBPACK_IMPORTED_MODULE_0__[\"default\"],\n  menu: _menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"],\n  about: _about__WEBPACK_IMPORTED_MODULE_2__[\"default\"],\n};\n\nlet activeTab = \"home\";\n\nconst nav = document.querySelector(\"nav\");\nconst content = document.getElementById(\"content\");\n\ncontent.innerHTML = tabs[activeTab];\n\nnav.addEventListener(\"click\", (event) => {\n  const { target } = event;\n  if (!(target instanceof HTMLButtonElement)) {\n    return;\n  }\n\n  const previouslyActive = document.querySelector('[data-active=\"true\"]');\n  previouslyActive.dataset.active = \"false\";\n  const { tab } = target.dataset;\n  target.dataset.active = \"true\";\n  activeTab = tab;\n  content.innerHTML = tabs[activeTab];\n});\n\n\n//# sourceURL=webpack://top_restaurant_page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst menu = [\n  {\n    title: \"Starters\",\n    options: [\n      {\n        title: \"Assortiment de Salades Marocaines\",\n        description:\n          \"A tasting trio of zaalouk (smoky roasted eggplant and tomato), taktouka (charred bell peppers and garlic), and marinated carrot salad with cumin, served with warm khobz.\",\n      },\n      {\n        title: \"Briouates Croustillantes\",\n        description:\n          \"Golden-fried warqa pastry triangles filled with spiced minced lamb or herbed goat cheese, drizzled with wildflower honey.\",\n      },\n      {\n        title: \"Harira Traditionnelle\",\n        description:\n          \"Velvety tomato, lentil, and chickpea soup simmered with ginger, turmeric, saffron, and fresh cilantro, served with dates.\",\n      },\n    ],\n  },\n  {\n    title: \"Main Courses\",\n    options: [\n      {\n        title: \"Tajine de Poulet au Citron Confit et Olives (House Signature)\",\n        description:\n          \"Slow-braised chicken thighs in a fragrant ginger, turmeric, and saffron broth, finished with tangy preserved lemons and cracked green olives.\",\n      },\n      {\n        title: \"Tajine d'Agneau aux Pruneaux et Amandes\",\n        description:\n          \"Fall-off-the-bone lamb shank caramelized with cinnamon, honey-glazed prunes, and toasted Marcona almonds.\",\n      },\n      {\n        title: \"Tajine de Légumes de Saison & Chermoula\",\n        description:\n          \"Hearty root vegetables, chickpeas, and sweet potatoes simmered in a zesty cilantro, garlic, and preserved lemon chermoula sauce (Vegan)\",\n      },\n      {\n        title: \"Couscous Royal Dar Zitouna\",\n        description:\n          \"Fluffy hand-rolled semolina served with seven-vegetable broth, grilled merguez sausage, tender lamb, and roasted chicken.\",\n      },\n    ],\n  },\n  {\n    title: \"Sides\",\n    options: [\n      {\n        title: \"Jawhara (Pastilla au Lait)\",\n        description:\n          \"Delicate layers of crisp fried pastry stacked with orange-blossom milk cream and toasted slivered almonds.\",\n      },\n      {\n        title: \"Salade d'Oranges à la Cannelle\",\n        description:\n          \"Chilled segments of sweet navel oranges scented with orange blossom water and Ceylon cinnamon.\",\n      },\n      {\n        title: \"Assortiment de Pâtisseries Marocaines\",\n        description:\n          \"Honey-dipped chebakia with sesame, almond cornes de gazelle, and pistachio ghriba cookies.\",\n      },\n    ],\n  },\n  {\n    title: \"Desserts\",\n    options: [\n      {\n        title: \"Jawhara (Pastilla au Lait).\",\n        description:\n          \"Delicate layers of crisp fried pastry stacked with orange-blossom milk cream and toasted slivered almonds.\",\n      },\n      {\n        title: \"Salade d'Oranges à la Cannelle\",\n        description:\n          \"Chilled segments of sweet navel oranges scented with orange blossom water and Ceylon cinnamon.\",\n      },\n      {\n        title: \"Assortiment de Pâtisseries Marocaines.\",\n        description:\n          \"Honey-dipped chebakia with sesame, almond cornes de gazelle, and pistachio ghriba cookies.\",\n      },\n    ],\n  },\n  {\n    title: \"Drinks\",\n    options: [\n      {\n        title: \"Thé à la Menthe Fraîche\",\n        description:\n          \"Gunpowder green tea brewed tableside with fresh spearmint leaves.\",\n      },\n      {\n        title: \"Citronnade à la Fleur d'Oranger\",\n        description:\n          \"Fresh-squeezed lemon juice lightly sweetened with honey and a hint of orange blossom water.\",\n      },\n    ],\n  },\n];\n\nfunction createPage(menu) {\n  const content = menu.reduce(\n    (acc, item) =>\n      acc +\n      `\u003csection>\n    \u003ch2>${item.title}\u003c/h2>\n    \u003cul>\n      ${item.options.reduce(\n        (acc, option) =>\n          acc +\n          `\u003cli>\n        \u003ch3>${option.title}\u003c/h3>\n        \u003cp>${option.description}\u003c/p>\n        \u003c/li>`,\n        \"\",\n      )}\n    \u003c/ul>\n    \u003c/section>`,\n    \"\",\n  );\n\n  return `\u003cdiv id=\"menu\">\n    \u003ch1>Menu\u003c/h1>\n    ${content}\n  \u003c/div>\n  `;\n}\n\nconst page = createPage(menu);\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (page);\n\n\n//# sourceURL=webpack://top_restaurant_page/./src/menu.js?\n}");

/***/ },

/***/ "./src/about-hero.png"
/*!****************************!*\
  !*** ./src/about-hero.png ***!
  \****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"415f939d1cb28858501c.png\";\n\n//# sourceURL=webpack://top_restaurant_page/./src/about-hero.png?\n}");

/***/ },

/***/ "./src/home-hero.png"
/*!***************************!*\
  !*** ./src/home-hero.png ***!
  \***************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"d8ef2ffee9a7f646d87a.png\";\n\n//# sourceURL=webpack://top_restaurant_page/./src/home-hero.png?\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ var __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	var cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	var module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	var scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
