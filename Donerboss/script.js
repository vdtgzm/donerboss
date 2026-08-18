/* Embedded copy of menu.json — used automatically if fetch('menu.json') is blocked
   (e.g. when index.html is opened directly as a local file via file://,
   where browsers disallow fetch of local files for security reasons).
   Edit menu.json as the source of truth; this block only serves as an offline fallback. */
var EMBEDDED_MENU_DATA = {"restaurant": {"name": "Döner Boss", "logo": "assets/images/logo.svg", "status": "open", "hoursNote": {"de": "Heute geöffnet bis 23:00", "en": "Open today until 11:00 PM", "fr": "Ouvert aujourd'hui jusqu'à 23h00", "it": "Aperto oggi fino alle 23:00", "tr": "Bugün 23:00'e kadar açık"}, "languages": ["de", "en", "fr", "it", "tr"], "defaultLanguage": "de", "currency": "EUR", "address": "Hauptstraße 42, 10115 Berlin", "phone": "+49 30 1234 5678", "openingHours": {"de": "Mo–So: 11:00 – 23:00", "en": "Mon–Sun: 11:00 AM – 11:00 PM", "fr": "Lun–Dim : 11h00 – 23h00", "it": "Lun–Dom: 11:00 – 23:00", "tr": "Pzt–Paz: 11:00 – 23:00"}, "social": {"instagram": "https://instagram.com/donerboss", "facebook": "https://facebook.com/donerboss", "whatsapp": "https://wa.me/493012345678"}}, "slides": [{"image": "assets/images/restaurant-01.svg", "alt": "Döner Boss Restaurant"}, {"image": "assets/images/restaurant-02.svg", "alt": "Döner Boss Interieur"}, {"image": "assets/images/restaurant-03.svg", "alt": "Frisch zubereitetes Essen"}, {"image": "assets/images/restaurant-04.svg", "alt": "Unser Team"}], "categories": [{"id": "doner", "icon": "assets/icons/doner.png", "name": {"de": "Döner", "en": "Döner", "fr": "Döner", "it": "Döner", "tr": "Döner"}}, {"id": "durum", "icon": "assets/icons/durum.png", "name": {"de": "Dürüm", "en": "Dürüm Wraps", "fr": "Dürüm", "it": "Dürüm", "tr": "Dürüm"}}, {"id": "teller", "icon": "assets/icons/teller.png", "name": {"de": "Teller", "en": "Plates", "fr": "Assiettes", "it": "Piatti", "tr": "Tabaklar"}}, {"id": "burger", "icon": "assets/icons/burger.png", "name": {"de": "Burger", "en": "Burgers", "fr": "Burgers", "it": "Burger", "tr": "Burger"}}, {"id": "extras", "icon": "assets/icons/extras.png", "name": {"de": "Extras", "en": "Extras", "fr": "Extras", "it": "Extra", "tr": "Ekstralar"}}, {"id": "drinks", "icon": "assets/icons/drinks.png", "name": {"de": "Getränke", "en": "Drinks", "fr": "Boissons", "it": "Bevande", "tr": "İçecekler"}}, {"id": "desserts", "icon": "assets/icons/desserts.png", "name": {"de": "Desserts", "en": "Desserts", "fr": "Desserts", "it": "Dolci", "tr": "Tatlılar"}}], "products": [{"id": 1, "category": "doner", "image": "assets/images/doner-brot.svg", "price": 7.5, "popular": true, "name": {"de": "Döner im Brot", "en": "Döner Sandwich", "fr": "Döner dans du pain", "it": "Döner nel pane", "tr": "Ekmek Arası Döner"}, "description": {"de": "Saftiges Kalbfleisch, Salat, Zwiebeln, Tomaten und Haussauce im warmen Fladenbrot.", "en": "Juicy veal, lettuce, onions, tomatoes and house sauce in warm flatbread.", "fr": "Veau juteux, salade, oignons, tomates et sauce maison dans du pain plat chaud.", "it": "Vitello succoso, lattuga, cipolle, pomodori e salsa della casa in pane piatto caldo.", "tr": "Sıcak pide ekmeğinde sulu dana eti, marul, soğan, domates ve ev yapımı sos."}, "ingredients": {"de": "Kalbfleisch, Fladenbrot, Salat, Zwiebeln, Tomaten, Haussoße", "en": "Veal, flatbread, lettuce, onions, tomatoes, house sauce", "fr": "Veau, pain plat, salade, oignons, tomates, sauce maison", "it": "Vitello, pane piatto, lattuga, cipolle, pomodori, salsa della casa", "tr": "Dana eti, pide, marul, soğan, domates, ev sosu"}, "allergens": {"de": "Gluten, Sesam, Milch", "en": "Gluten, sesame, milk", "fr": "Gluten, sésame, lait", "it": "Glutine, sesamo, latte", "tr": "Gluten, susam, süt"}}, {"id": 2, "category": "doner", "image": "assets/images/doner-durum.svg", "price": 8.0, "popular": false, "name": {"de": "Döner Dürüm", "en": "Döner Dürüm Wrap", "fr": "Dürüm Döner", "it": "Dürüm Döner", "tr": "Döner Dürüm"}, "description": {"de": "Zartes Kalbfleisch im weichen Dürümfladen, mit frischem Gemüse und Sauce.", "en": "Tender veal wrapped in soft flatbread, with fresh vegetables and sauce.", "fr": "Veau tendre enroulé dans une galette moelleuse, avec légumes frais et sauce.", "it": "Vitello tenero avvolto in una piadina morbida, con verdure fresche e salsa.", "tr": "Yumuşak dürüm ekmeğinde yumuşacık dana eti, taze sebzeler ve sos."}, "ingredients": {"de": "Kalbfleisch, Dürümfladen, Gemüse, Sauce", "en": "Veal, flatbread wrap, vegetables, sauce", "fr": "Veau, galette, légumes, sauce", "it": "Vitello, piadina, verdure, salsa", "tr": "Dana eti, dürüm ekmeği, sebze, sos"}, "allergens": {"de": "Gluten, Milch", "en": "Gluten, milk", "fr": "Gluten, lait", "it": "Glutine, latte", "tr": "Gluten, süt"}}, {"id": 3, "category": "doner", "image": "assets/images/doner-teller.svg", "price": 11.5, "popular": true, "name": {"de": "Döner Teller", "en": "Döner Plate", "fr": "Assiette Döner", "it": "Piatto Döner", "tr": "Döner Tabak"}, "description": {"de": "Kalbfleisch mit Reis oder Pommes, Salat und Sauce nach Wahl.", "en": "Veal served with rice or fries, salad and sauce of your choice.", "fr": "Veau servi avec riz ou frites, salade et sauce au choix.", "it": "Vitello servito con riso o patatine, insalata e salsa a scelta.", "tr": "Pilav veya patates kızartması, salata ve dilediğiniz sos ile dana eti."}, "ingredients": {"de": "Kalbfleisch, Reis/Pommes, Salat, Sauce", "en": "Veal, rice/fries, salad, sauce", "fr": "Veau, riz/frites, salade, sauce", "it": "Vitello, riso/patatine, insalata, salsa", "tr": "Dana eti, pilav/patates, salata, sos"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}, {"id": 4, "category": "durum", "image": "assets/images/durum-classic.svg", "price": 8.0, "popular": false, "name": {"de": "Dürüm Classic", "en": "Dürüm Classic", "fr": "Dürüm Classique", "it": "Dürüm Classico", "tr": "Klasik Dürüm"}, "description": {"de": "Klassischer Dürüm mit Hähnchen, Salat und milder Sauce.", "en": "Classic dürüm wrap with chicken, salad and mild sauce.", "fr": "Dürüm classique au poulet, salade et sauce douce.", "it": "Dürüm classico con pollo, insalata e salsa delicata.", "tr": "Tavuk, salata ve hafif soslu klasik dürüm."}, "ingredients": {"de": "Hähnchen, Fladenbrot, Salat, Sauce", "en": "Chicken, flatbread, salad, sauce", "fr": "Poulet, pain plat, salade, sauce", "it": "Pollo, pane piatto, insalata, salsa", "tr": "Tavuk, pide, salata, sos"}, "allergens": {"de": "Gluten", "en": "Gluten", "fr": "Gluten", "it": "Glutine", "tr": "Gluten"}}, {"id": 5, "category": "durum", "image": "assets/images/durum-cheese.svg", "price": 9.0, "popular": true, "name": {"de": "Dürüm Cheese", "en": "Dürüm Cheese", "fr": "Dürüm au fromage", "it": "Dürüm al formaggio", "tr": "Kaşarlı Dürüm"}, "description": {"de": "Dürüm mit geschmolzenem Käse, Kalbfleisch und Haussoße.", "en": "Dürüm wrap with melted cheese, veal and house sauce.", "fr": "Dürüm au fromage fondu, veau et sauce maison.", "it": "Dürüm con formaggio fuso, vitello e salsa della casa.", "tr": "Eritilmiş kaşar, dana eti ve ev sosuyla dürüm."}, "ingredients": {"de": "Kalbfleisch, Käse, Fladenbrot, Sauce", "en": "Veal, cheese, flatbread, sauce", "fr": "Veau, fromage, pain plat, sauce", "it": "Vitello, formaggio, pane piatto, salsa", "tr": "Dana eti, kaşar, pide, sos"}, "allergens": {"de": "Gluten, Milch", "en": "Gluten, milk", "fr": "Gluten, lait", "it": "Glutine, latte", "tr": "Gluten, süt"}}, {"id": 6, "category": "durum", "image": "assets/images/durum-vegetarian.svg", "price": 7.5, "popular": false, "name": {"de": "Dürüm Vegetarisch", "en": "Dürüm Vegetarian", "fr": "Dürüm Végétarien", "it": "Dürüm Vegetariano", "tr": "Vejetaryen Dürüm"}, "description": {"de": "Gegrilltes Gemüse, Feta und frische Kräuter im Dürümfladen.", "en": "Grilled vegetables, feta and fresh herbs in a soft flatbread.", "fr": "Légumes grillés, feta et herbes fraîches dans une galette moelleuse.", "it": "Verdure grigliate, feta ed erbe fresche in una piadina morbida.", "tr": "Izgara sebze, beyaz peynir ve taze otlarla dürüm."}, "ingredients": {"de": "Gemüse, Feta, Kräuter, Fladenbrot", "en": "Vegetables, feta, herbs, flatbread", "fr": "Légumes, feta, herbes, pain plat", "it": "Verdure, feta, erbe, pane piatto", "tr": "Sebze, beyaz peynir, ot, pide"}, "allergens": {"de": "Gluten, Milch", "en": "Gluten, milk", "fr": "Gluten, lait", "it": "Glutine, latte", "tr": "Gluten, süt"}}, {"id": 7, "category": "teller", "image": "assets/images/teller-doner.svg", "price": 12.0, "popular": true, "name": {"de": "Döner Teller Deluxe", "en": "Döner Plate Deluxe", "fr": "Assiette Döner Deluxe", "it": "Piatto Döner Deluxe", "tr": "Döner Tabak Deluxe"}, "description": {"de": "Großzügige Portion Kalbfleisch, Reis, gegrilltes Gemüse und Salat.", "en": "A generous portion of veal, rice, grilled vegetables and salad.", "fr": "Une généreuse portion de veau, riz, légumes grillés et salade.", "it": "Una generosa porzione di vitello, riso, verdure grigliate e insalata.", "tr": "Bol dana eti, pilav, ızgara sebze ve salata."}, "ingredients": {"de": "Kalbfleisch, Reis, Gemüse, Salat", "en": "Veal, rice, vegetables, salad", "fr": "Veau, riz, légumes, salade", "it": "Vitello, riso, verdure, insalata", "tr": "Dana eti, pilav, sebze, salata"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 8, "category": "teller", "image": "assets/images/teller-mixed.svg", "price": 13.5, "popular": false, "name": {"de": "Gemischter Grillteller", "en": "Mixed Grill Plate", "fr": "Assiette Grill Mixte", "it": "Piatto Grigliata Mista", "tr": "Karışık Izgara Tabak"}, "description": {"de": "Kalbfleisch, Hähnchen und Köfte mit Reis, Salat und Grillgemüse.", "en": "Veal, chicken and köfte with rice, salad and grilled vegetables.", "fr": "Veau, poulet et köfte avec riz, salade et légumes grillés.", "it": "Vitello, pollo e köfte con riso, insalata e verdure grigliate.", "tr": "Pilav, salata ve ızgara sebzeyle dana, tavuk ve köfte."}, "ingredients": {"de": "Kalbfleisch, Hähnchen, Köfte, Reis, Gemüse", "en": "Veal, chicken, köfte, rice, vegetables", "fr": "Veau, poulet, köfte, riz, légumes", "it": "Vitello, pollo, köfte, riso, verdure", "tr": "Dana, tavuk, köfte, pilav, sebze"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 9, "category": "teller", "image": "assets/images/teller-adana.svg", "price": 12.5, "popular": false, "name": {"de": "Adana Kebap Teller", "en": "Adana Kebab Plate", "fr": "Assiette Adana Kebab", "it": "Piatto Adana Kebab", "tr": "Adana Kebap Tabak"}, "description": {"de": "Würzige Hackfleischspieße mit Reis, gegrillter Paprika und Ayran.", "en": "Spicy minced meat skewers with rice, grilled peppers and ayran.", "fr": "Brochettes de viande hachée épicée avec riz, poivrons grillés et ayran.", "it": "Spiedini di carne macinata piccante con riso, peperoni grigliati e ayran.", "tr": "Pilav, ızgara biber ve ayranla acılı kıyma şiş."}, "ingredients": {"de": "Hackfleisch, Gewürze, Reis, Paprika", "en": "Minced meat, spices, rice, peppers", "fr": "Viande hachée, épices, riz, poivrons", "it": "Carne macinata, spezie, riso, peperoni", "tr": "Kıyma, baharat, pilav, biber"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}, {"id": 10, "category": "burger", "image": "assets/images/burger-classic.svg", "price": 8.5, "popular": true, "name": {"de": "Classic Burger", "en": "Classic Burger", "fr": "Burger Classique", "it": "Burger Classico", "tr": "Klasik Burger"}, "description": {"de": "Rindfleisch-Patty, Salat, Tomate, Zwiebeln und Haussoße im Brioche-Brötchen.", "en": "Beef patty, lettuce, tomato, onions and house sauce in a brioche bun.", "fr": "Steak de bœuf, salade, tomate, oignons et sauce maison dans un pain brioché.", "it": "Polpetta di manzo, lattuga, pomodoro, cipolle e salsa della casa in un panino brioche.", "tr": "Brioche ekmekte dana köfte, marul, domates, soğan ve ev sosu."}, "ingredients": {"de": "Rindfleisch, Brioche, Salat, Tomate, Zwiebeln", "en": "Beef, brioche bun, lettuce, tomato, onions", "fr": "Bœuf, pain brioché, salade, tomate, oignons", "it": "Manzo, panino brioche, lattuga, pomodoro, cipolle", "tr": "Dana eti, brioche, marul, domates, soğan"}, "allergens": {"de": "Gluten, Ei, Milch", "en": "Gluten, egg, milk", "fr": "Gluten, œuf, lait", "it": "Glutine, uovo, latte", "tr": "Gluten, yumurta, süt"}}, {"id": 11, "category": "burger", "image": "assets/images/burger-cheese.svg", "price": 9.5, "popular": false, "name": {"de": "Cheese Burger", "en": "Cheese Burger", "fr": "Cheeseburger", "it": "Cheeseburger", "tr": "Kaşarlı Burger"}, "description": {"de": "Doppelter Cheddar, Rindfleisch-Patty und Röstzwiebeln im Brioche-Brötchen.", "en": "Double cheddar, beef patty and crispy onions in a brioche bun.", "fr": "Double cheddar, steak de bœuf et oignons croustillants dans un pain brioché.", "it": "Doppio cheddar, polpetta di manzo e cipolle croccanti in un panino brioche.", "tr": "Brioche ekmekte çift kaşar, dana köfte ve kızarmış soğan."}, "ingredients": {"de": "Rindfleisch, Cheddar, Brioche, Röstzwiebeln", "en": "Beef, cheddar, brioche bun, crispy onions", "fr": "Bœuf, cheddar, pain brioché, oignons croustillants", "it": "Manzo, cheddar, panino brioche, cipolle croccanti", "tr": "Dana eti, kaşar, brioche, kızarmış soğan"}, "allergens": {"de": "Gluten, Ei, Milch", "en": "Gluten, egg, milk", "fr": "Gluten, œuf, lait", "it": "Glutine, uovo, latte", "tr": "Gluten, yumurta, süt"}}, {"id": 12, "category": "burger", "image": "assets/images/burger-chicken.svg", "price": 9.0, "popular": false, "name": {"de": "Chicken Burger", "en": "Chicken Burger", "fr": "Burger Poulet", "it": "Burger di Pollo", "tr": "Tavuk Burger"}, "description": {"de": "Knusprige Hähnchenbrust, Krautsalat und milde Sauce im Brötchen.", "en": "Crispy chicken breast, slaw and mild sauce in a soft bun.", "fr": "Poitrine de poulet croustillante, salade de chou et sauce douce dans un pain moelleux.", "it": "Petto di pollo croccante, insalata di cavolo e salsa delicata in un panino morbido.", "tr": "Yumuşak ekmekte çıtır tavuk göğsü, lahana salatası ve hafif sos."}, "ingredients": {"de": "Hähnchenbrust, Brötchen, Krautsalat, Sauce", "en": "Chicken breast, bun, slaw, sauce", "fr": "Poitrine de poulet, pain, salade de chou, sauce", "it": "Petto di pollo, panino, insalata di cavolo, salsa", "tr": "Tavuk göğsü, ekmek, lahana salatası, sos"}, "allergens": {"de": "Gluten, Ei", "en": "Gluten, egg", "fr": "Gluten, œuf", "it": "Glutine, uovo", "tr": "Gluten, yumurta"}}, {"id": 13, "category": "extras", "image": "assets/images/extras-fries.svg", "price": 3.5, "popular": true, "name": {"de": "Pommes Frites", "en": "French Fries", "fr": "Frites", "it": "Patatine Fritte", "tr": "Patates Kızartması"}, "description": {"de": "Knusprig frittierte Kartoffeln, leicht gesalzen.", "en": "Crispy fried potatoes, lightly salted.", "fr": "Pommes de terre frites croustillantes, légèrement salées.", "it": "Patate fritte croccanti, leggermente salate.", "tr": "Çıtır kızarmış patates, hafif tuzlu."}, "ingredients": {"de": "Kartoffeln, Sonnenblumenöl, Salz", "en": "Potatoes, sunflower oil, salt", "fr": "Pommes de terre, huile de tournesol, sel", "it": "Patate, olio di girasole, sale", "tr": "Patates, ayçiçek yağı, tuz"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 14, "category": "extras", "image": "assets/images/extras-rice.svg", "price": 3.0, "popular": false, "name": {"de": "Reis", "en": "Rice", "fr": "Riz", "it": "Riso", "tr": "Pilav"}, "description": {"de": "Türkischer Reis mit feiner Butternote.", "en": "Turkish-style rice with a light buttery note.", "fr": "Riz à la turque avec une légère note beurrée.", "it": "Riso alla turca con una leggera nota burrosa.", "tr": "Hafif tereyağlı Türk usulü pilav."}, "ingredients": {"de": "Reis, Butter, Salz", "en": "Rice, butter, salt", "fr": "Riz, beurre, sel", "it": "Riso, burro, sale", "tr": "Pirinç, tereyağı, tuz"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}, {"id": 15, "category": "extras", "image": "assets/images/extras-salad.svg", "price": 3.5, "popular": false, "name": {"de": "Hirtensalat", "en": "Shepherd's Salad", "fr": "Salade du Berger", "it": "Insalata del Pastore", "tr": "Çoban Salata"}, "description": {"de": "Frische Gurken, Tomaten, Zwiebeln und Petersilie mit Olivenöl.", "en": "Fresh cucumber, tomato, onion and parsley with olive oil.", "fr": "Concombre frais, tomate, oignon et persil à l'huile d'olive.", "it": "Cetriolo fresco, pomodoro, cipolla e prezzemolo con olio d'oliva.", "tr": "Zeytinyağlı taze salatalık, domates, soğan ve maydanoz."}, "ingredients": {"de": "Gurke, Tomate, Zwiebel, Petersilie, Olivenöl", "en": "Cucumber, tomato, onion, parsley, olive oil", "fr": "Concombre, tomate, oignon, persil, huile d'olive", "it": "Cetriolo, pomodoro, cipolla, prezzemolo, olio d'oliva", "tr": "Salatalık, domates, soğan, maydanoz, zeytinyağı"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 16, "category": "extras", "image": "assets/images/extras-sauce.svg", "price": 1.0, "popular": false, "name": {"de": "Extra Sauce", "en": "Extra Sauce", "fr": "Sauce Supplémentaire", "it": "Salsa Extra", "tr": "Ekstra Sos"}, "description": {"de": "Wähle zwischen Knoblauch-, Scharf- oder Kräutersauce.", "en": "Choose between garlic, spicy or herb sauce.", "fr": "Choisissez entre sauce à l'ail, piquante ou aux herbes.", "it": "Scegli tra salsa all'aglio, piccante o alle erbe.", "tr": "Sarımsak, acı veya otlu sos arasından seçin."}, "ingredients": {"de": "Joghurt, Knoblauch/Gewürze", "en": "Yogurt, garlic/spices", "fr": "Yaourt, ail/épices", "it": "Yogurt, aglio/spezie", "tr": "Yoğurt, sarımsak/baharat"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}, {"id": 17, "category": "drinks", "image": "assets/images/drinks-cola.svg", "price": 2.5, "popular": true, "name": {"de": "Coca-Cola", "en": "Coca-Cola", "fr": "Coca-Cola", "it": "Coca-Cola", "tr": "Coca-Cola"}, "description": {"de": "0,33l Dose", "en": "0.33l can", "fr": "Canette 0,33l", "it": "Lattina 0,33l", "tr": "0,33l kutu"}, "ingredients": {"de": "Kohlensäurehaltiges Erfrischungsgetränk", "en": "Carbonated soft drink", "fr": "Boisson gazeuse", "it": "Bevanda gassata", "tr": "Gazlı içecek"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 18, "category": "drinks", "image": "assets/images/drinks-fanta.svg", "price": 2.5, "popular": false, "name": {"de": "Fanta", "en": "Fanta", "fr": "Fanta", "it": "Fanta", "tr": "Fanta"}, "description": {"de": "0,33l Dose", "en": "0.33l can", "fr": "Canette 0,33l", "it": "Lattina 0,33l", "tr": "0,33l kutu"}, "ingredients": {"de": "Kohlensäurehaltiges Erfrischungsgetränk", "en": "Carbonated soft drink", "fr": "Boisson gazeuse", "it": "Bevanda gassata", "tr": "Gazlı içecek"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 19, "category": "drinks", "image": "assets/images/drinks-sprite.svg", "price": 2.5, "popular": false, "name": {"de": "Sprite", "en": "Sprite", "fr": "Sprite", "it": "Sprite", "tr": "Sprite"}, "description": {"de": "0,33l Dose", "en": "0.33l can", "fr": "Canette 0,33l", "it": "Lattina 0,33l", "tr": "0,33l kutu"}, "ingredients": {"de": "Kohlensäurehaltiges Erfrischungsgetränk", "en": "Carbonated soft drink", "fr": "Boisson gazeuse", "it": "Bevanda gassata", "tr": "Gazlı içecek"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 20, "category": "drinks", "image": "assets/images/drinks-ayran.svg", "price": 2.0, "popular": true, "name": {"de": "Ayran", "en": "Ayran", "fr": "Ayran", "it": "Ayran", "tr": "Ayran"}, "description": {"de": "Hausgemacht, 0,25l", "en": "Homemade, 0.25l", "fr": "Fait maison, 0,25l", "it": "Fatto in casa, 0,25l", "tr": "Ev yapımı, 0,25l"}, "ingredients": {"de": "Joghurt, Wasser, Salz", "en": "Yogurt, water, salt", "fr": "Yaourt, eau, sel", "it": "Yogurt, acqua, sale", "tr": "Yoğurt, su, tuz"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}, {"id": 21, "category": "drinks", "image": "assets/images/drinks-water.svg", "price": 1.8, "popular": false, "name": {"de": "Wasser", "en": "Water", "fr": "Eau", "it": "Acqua", "tr": "Su"}, "description": {"de": "Still oder mit Kohlensäure, 0,5l", "en": "Still or sparkling, 0.5l", "fr": "Plate ou gazeuse, 0,5l", "it": "Naturale o frizzante, 0,5l", "tr": "Sade veya gazlı, 0,5l"}, "ingredients": {"de": "Mineralwasser", "en": "Mineral water", "fr": "Eau minérale", "it": "Acqua minerale", "tr": "Maden suyu"}, "allergens": {"de": "-", "en": "-", "fr": "-", "it": "-", "tr": "-"}}, {"id": 22, "category": "desserts", "image": "assets/images/dessert-baklava.svg", "price": 4.5, "popular": true, "name": {"de": "Baklava", "en": "Baklava", "fr": "Baklava", "it": "Baklava", "tr": "Baklava"}, "description": {"de": "Hauchdünner Blätterteig mit Pistazien und Honigsirup.", "en": "Paper-thin filo pastry with pistachios and honey syrup.", "fr": "Pâte filo fine avec pistaches et sirop de miel.", "it": "Pasta fillo sottilissima con pistacchi e sciroppo di miele.", "tr": "İnce yufka, fıstık ve bal şerbetiyle baklava."}, "ingredients": {"de": "Blätterteig, Pistazien, Honig, Butter", "en": "Filo pastry, pistachios, honey, butter", "fr": "Pâte filo, pistaches, miel, beurre", "it": "Pasta fillo, pistacchi, miele, burro", "tr": "Yufka, fıstık, bal, tereyağı"}, "allergens": {"de": "Gluten, Nüsse, Milch", "en": "Gluten, nuts, milk", "fr": "Gluten, fruits à coque, lait", "it": "Glutine, frutta a guscio, latte", "tr": "Gluten, kuruyemiş, süt"}}, {"id": 23, "category": "desserts", "image": "assets/images/dessert-kunefe.svg", "price": 5.5, "popular": false, "name": {"de": "Künefe", "en": "Künefe", "fr": "Künefe", "it": "Künefe", "tr": "Künefe"}, "description": {"de": "Warmer Käse-Nachtisch mit knusprigem Teig und Sirup.", "en": "Warm cheese dessert with crispy pastry and syrup.", "fr": "Dessert au fromage chaud avec pâte croustillante et sirop.", "it": "Dolce al formaggio caldo con pasta croccante e sciroppo.", "tr": "Çıtır kadayıf ve şerbetle sıcak peynirli tatlı."}, "ingredients": {"de": "Kadayif, Käse, Sirup, Pistazien", "en": "Kadayif, cheese, syrup, pistachios", "fr": "Kadayif, fromage, sirop, pistaches", "it": "Kadayif, formaggio, sciroppo, pistacchi", "tr": "Kadayıf, peynir, şerbet, fıstık"}, "allergens": {"de": "Gluten, Milch, Nüsse", "en": "Gluten, milk, nuts", "fr": "Gluten, lait, fruits à coque", "it": "Glutine, latte, frutta a guscio", "tr": "Gluten, süt, kuruyemiş"}}, {"id": 24, "category": "desserts", "image": "assets/images/dessert-sutlac.svg", "price": 4.0, "popular": false, "name": {"de": "Sütlaç", "en": "Rice Pudding", "fr": "Riz au Lait", "it": "Budino di Riso", "tr": "Sütlaç"}, "description": {"de": "Cremiger türkischer Milchreis, im Ofen gebacken.", "en": "Creamy Turkish rice pudding, oven-baked.", "fr": "Riz au lait turc crémeux, cuit au four.", "it": "Cremoso budino di riso turco, cotto al forno.", "tr": "Fırında pişmiş kremalı sütlaç."}, "ingredients": {"de": "Reis, Milch, Zucker", "en": "Rice, milk, sugar", "fr": "Riz, lait, sucre", "it": "Riso, latte, zucchero", "tr": "Pirinç, süt, şeker"}, "allergens": {"de": "Milch", "en": "Milk", "fr": "Lait", "it": "Latte", "tr": "Süt"}}]};

/* ==========================================================================
   NARELS — DÖNER BOSS DIGITAL MENU
   Vanilla JS. No dependencies. Renders everything from menu.json.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     UI STRINGS (interface chrome only — product content lives in menu.json)
     --------------------------------------------------------------------- */
  var UI = {
    de: { search: 'Gericht suchen…', noResults: 'Keine Treffer gefunden.', results: function (n, q) { return n + ' Treffer für „' + q + '“'; },
          open: 'Geöffnet', closed: 'Geschlossen', popular: 'Beliebt', ingredients: 'Zutaten', allergens: 'Allergene',
          menuTitle: 'Kategorien', langTitle: 'Sprache' },
    en: { search: 'Search dishes…', noResults: 'No matches found.', results: function (n, q) { return n + ' results for "' + q + '"'; },
          open: 'Open', closed: 'Closed', popular: 'Popular', ingredients: 'Ingredients', allergens: 'Allergens',
          menuTitle: 'Categories', langTitle: 'Language' },
    fr: { search: 'Rechercher un plat…', noResults: 'Aucun résultat trouvé.', results: function (n, q) { return n + ' résultats pour « ' + q + ' »'; },
          open: 'Ouvert', closed: 'Fermé', popular: 'Populaire', ingredients: 'Ingrédients', allergens: 'Allergènes',
          menuTitle: 'Catégories', langTitle: 'Langue' },
    it: { search: 'Cerca un piatto…', noResults: 'Nessun risultato trovato.', results: function (n, q) { return n + ' risultati per "' + q + '"'; },
          open: 'Aperto', closed: 'Chiuso', popular: 'Popolare', ingredients: 'Ingredienti', allergens: 'Allergeni',
          menuTitle: 'Categorie', langTitle: 'Lingua' },
    tr: { search: 'Yemek ara…', noResults: 'Sonuç bulunamadı.', results: function (n, q) { return q + ' için ' + n + ' sonuç'; },
          open: 'Açık', closed: 'Kapalı', popular: 'Popüler', ingredients: 'İçindekiler', allergens: 'Alerjenler',
          menuTitle: 'Kategoriler', langTitle: 'Dil' }
  };

  var LANG_LABELS = { de: 'Deutsch', en: 'English', fr: 'Français', it: 'Italiano', tr: 'Türkçe' };

  /* ---------------------------------------------------------------------
     STATE
     --------------------------------------------------------------------- */
  var state = {
    data: null,
    lang: 'de',
    fallbackLang: 'de',
    activeCategory: null,
    heroIndex: 0,
    heroTimer: null,
    heroPointerDown: false,
    heroStartX: 0,
    heroDeltaX: 0
  };

  /* ---------------------------------------------------------------------
     HELPERS
     --------------------------------------------------------------------- */
  function $(id) { return document.getElementById(id); }

  function t(field) {
    // field is a {de,en,fr,it,tr} object or plain string
    if (field == null) return '';
    if (typeof field === 'string') return field;
    return field[state.lang] || field[state.fallbackLang] || field.de || '';
  }

  function ui() { return UI[state.lang] || UI.de; }

  function formatPrice(price) {
    var n = Number(price).toFixed(2).replace('.', ',');
    return '€' + n;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------------------------------------------------------------
     BOOT
     --------------------------------------------------------------------- */
  function bootWithData(data) {
    state.data = data;
    state.fallbackLang = data.restaurant.defaultLanguage || 'de';
    state.lang = state.fallbackLang;
    state.activeCategory = data.categories[0] ? data.categories[0].id : null;
    init();
  }

  // Try fetching menu.json (works when served over http/https, e.g. via a
  // real web server or hosting). If that fails — most commonly because the
  // page was opened directly as a local file (file://), where browsers block
  // fetch() of local files for security reasons — fall back to the embedded
  // copy of the same data so the menu still renders correctly.
  if (window.location.protocol === 'file:') {
    bootWithData(EMBEDDED_MENU_DATA);
  } else {
    fetch('menu.json')
      .then(function (res) {
        if (!res.ok) throw new Error('menu.json HTTP ' + res.status);
        return res.json();
      })
      .then(bootWithData)
      .catch(function (err) {
        console.warn('Falling back to embedded menu data (fetch failed):', err);
        bootWithData(EMBEDDED_MENU_DATA);
      });
  }

  function init() {
    renderBrand();
    renderHero();
    renderCategoryNav();
    renderMenuSections();
    renderFooter();
    renderLangSheet();
    renderSideSheet();
    bindHeader();
    bindSearch();
    bindSheets();
    bindCategoryScrollSpy();
    startHeroAutoplay();
  }

  /* ---------------------------------------------------------------------
     BRAND / HEADER
     --------------------------------------------------------------------- */
  function renderBrand() {
    var r = state.data.restaurant;
    $('brandName').textContent = r.name;
    $('brandLogo').src = r.logo;
    $('brandLogo').alt = r.name;
    $('footerName').textContent = r.name;
    document.title = r.name + ' — Speisekarte';

    var isOpen = r.status === 'open';
    $('statusLabel').textContent = isOpen ? ui().open : ui().closed;
    var dot = document.querySelector('.status-dot');
    dot.classList.toggle('closed', !isOpen);

    $('langCurrent').textContent = state.lang.toUpperCase();
    $('searchInput').placeholder = ui().search;
  }

  function refreshLocalizedChrome() {
    var r = state.data.restaurant;
    var isOpen = r.status === 'open';
    $('statusLabel').textContent = isOpen ? ui().open : ui().closed;
    $('langCurrent').textContent = state.lang.toUpperCase();
    $('searchInput').placeholder = ui().search;
    $('sideSheetTitle').textContent = r.name;
    $('langSheetTitle').textContent = ui().langTitle;
    document.documentElement.lang = state.lang;
  }

  /* ---------------------------------------------------------------------
     HERO SLIDER
     --------------------------------------------------------------------- */
  function renderHero() {
    var track = $('heroTrack');
    var dots = $('heroDots');
    var slides = state.data.slides || [];
    track.innerHTML = '';
    dots.innerHTML = '';

    slides.forEach(function (slide, i) {
      var el = document.createElement('div');
      el.className = 'hero-slide';
      el.setAttribute('role', 'group');
      el.setAttribute('aria-roledescription', 'slide');
      el.setAttribute('aria-label', (i + 1) + ' / ' + slides.length);

      var img = document.createElement('img');
      img.src = slide.image;
      img.alt = slide.alt || '';
      img.width = 1200;
      img.height = 900;
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.fetchPriority = i === 0 ? 'high' : 'auto';
      el.appendChild(img);
      track.appendChild(el);

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Bild ' + (i + 1));
      dot.addEventListener('click', function () {
        goToSlide(i);
        restartHeroAutoplay();
      });
      dots.appendChild(dot);
    });

    var hero = $('hero');
    hero.addEventListener('pointerdown', onHeroPointerDown, { passive: true });
    hero.addEventListener('pointermove', onHeroPointerMove, { passive: true });
    hero.addEventListener('pointerup', onHeroPointerUp);
    hero.addEventListener('pointercancel', onHeroPointerUp);
  }

  function goToSlide(index) {
    var slides = state.data.slides || [];
    if (!slides.length) return;
    state.heroIndex = (index + slides.length) % slides.length;
    var track = $('heroTrack');
    track.style.transform = 'translateX(-' + (state.heroIndex * 100) + '%)';
    var dotEls = $('heroDots').children;
    for (var i = 0; i < dotEls.length; i++) {
      dotEls[i].classList.toggle('active', i === state.heroIndex);
    }
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    if (!state.data.slides || state.data.slides.length < 2) return;
    state.heroTimer = setInterval(function () {
      goToSlide(state.heroIndex + 1);
    }, 1500);
  }

  function stopHeroAutoplay() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
  }

  function restartHeroAutoplay() {
    stopHeroAutoplay();
    startHeroAutoplay();
  }

  function onHeroPointerDown(e) {
    state.heroPointerDown = true;
    state.heroStartX = e.clientX;
    state.heroDeltaX = 0;
    stopHeroAutoplay();
  }

  function onHeroPointerMove(e) {
    if (!state.heroPointerDown) return;
    state.heroDeltaX = e.clientX - state.heroStartX;
  }

  function onHeroPointerUp() {
    if (!state.heroPointerDown) return;
    state.heroPointerDown = false;
    var threshold = 40;
    if (state.heroDeltaX > threshold) {
      goToSlide(state.heroIndex - 1);
    } else if (state.heroDeltaX < -threshold) {
      goToSlide(state.heroIndex + 1);
    }
    restartHeroAutoplay();
  }

  /* ---------------------------------------------------------------------
     CATEGORY NAV
     --------------------------------------------------------------------- */
  function renderCategoryNav() {
    var track = $('categoryNavTrack');
    track.innerHTML = '';
    state.data.categories.forEach(function (cat) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'category-chip' + (cat.id === state.activeCategory ? ' active' : '');
      chip.id = 'chip-' + cat.id;
      chip.innerHTML = (cat.icon ? '<img class="cat-icon" src="' + cat.icon + '" alt="" width="18" height="18" loading="lazy">' : '') + '<span>' + escapeHtml(t(cat.name)) + '</span>';
      chip.addEventListener('click', function () {
        hideSearchResults();
        var target = $('section-' + cat.id);
        if (target) {
          var y = target.getBoundingClientRect().top + window.pageYOffset - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) + parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) + 8);
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
        setActiveCategory(cat.id);
      });
      track.appendChild(chip);
    });
  }

  function setActiveCategory(id) {
    state.activeCategory = id;
    var chips = document.querySelectorAll('.category-chip');
    chips.forEach(function (c) { c.classList.toggle('active', c.id === 'chip-' + id); });
    var activeChip = $('chip-' + id);
    if (activeChip) activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function bindCategoryScrollSpy() {
    var sections = state.data.categories
      .map(function (c) { return $('section-' + c.id); })
      .filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('data-cat');
          if (id) setActiveCategory(id);
        }
      });
    }, { rootMargin: '-' + (58 + 52 + 10) + 'px 0px -70% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------------------------------------------------------------------
     MENU SECTIONS / PRODUCT CARDS
     --------------------------------------------------------------------- */
  function renderMenuSections() {
    var container = $('menuSections');
    container.innerHTML = '';

    state.data.categories.forEach(function (cat) {
      var products = state.data.products.filter(function (p) { return p.category === cat.id; });
      if (!products.length) return;

      var section = document.createElement('section');
      section.className = 'menu-section';
      section.id = 'section-' + cat.id;
      section.setAttribute('data-cat', cat.id);

      var head = document.createElement('div');
      head.className = 'menu-section-head';
      head.innerHTML = (cat.icon ? '<img class="menu-section-icon" src="' + cat.icon + '" alt="" width="24" height="24" loading="lazy">' : '') + '<h2 class="menu-section-title">' + escapeHtml(t(cat.name)) + '</h2>';
      section.appendChild(head);

      var grid = document.createElement('div');
      grid.className = 'product-grid';
      products.forEach(function (p) { grid.appendChild(buildProductCard(p)); });
      section.appendChild(grid);

      container.appendChild(section);
    });
  }

  function buildProductCard(p) {
    var card = document.createElement('button');
    card.type = 'button';
    card.className = 'product-card';
    card.setAttribute('data-product-id', p.id);

    var media = document.createElement('div');
    media.className = 'product-card-media';
    var img = document.createElement('img');
    img.src = p.image;
    img.alt = t(p.name);
    img.width = 160;
    img.height = 160;
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);
    if (p.popular) {
      var badge = document.createElement('span');
      badge.className = 'product-badge';
      badge.textContent = ui().popular;
      media.appendChild(badge);
    }
    card.appendChild(media);

    var body = document.createElement('div');
    body.className = 'product-card-body';
    body.innerHTML =
      '<span class="product-name">' + escapeHtml(t(p.name)) + '</span>' +
      '<span class="product-desc">' + escapeHtml(t(p.description)) + '</span>' +
      '<span class="product-price">' + formatPrice(p.price) + '</span>';
    card.appendChild(body);

    card.addEventListener('click', function () { openProductSheet(p); });
    return card;
  }

  /* ---------------------------------------------------------------------
     SEARCH
     --------------------------------------------------------------------- */
  function bindSearch() {
    var input = $('searchInput');
    var clearBtn = $('searchClear');

    input.addEventListener('input', function () {
      var q = input.value.trim();
      clearBtn.hidden = q.length === 0;
      if (q.length === 0) {
        hideSearchResults();
        return;
      }
      runSearch(q);
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      clearBtn.hidden = true;
      hideSearchResults();
      input.focus();
    });
  }

  function runSearch(query) {
    var q = query.toLowerCase();
    var matches = state.data.products.filter(function (p) {
      var name = t(p.name).toLowerCase();
      var desc = t(p.description).toLowerCase();
      return name.indexOf(q) !== -1 || desc.indexOf(q) !== -1;
    });

    $('menuSections').hidden = true;
    $('categoryNav').style.display = 'none';
    var results = $('searchResults');
    results.hidden = false;

    var grid = $('searchResultsGrid');
    grid.innerHTML = '';
    matches.forEach(function (p) { grid.appendChild(buildProductCard(p)); });

    $('searchResultsMeta').textContent = ui().results(matches.length, query);
    $('searchEmpty').hidden = matches.length !== 0;
    grid.style.display = matches.length === 0 ? 'none' : '';
  }

  function hideSearchResults() {
    $('searchResults').hidden = true;
    $('menuSections').hidden = false;
    $('categoryNav').style.display = '';
  }

  /* ---------------------------------------------------------------------
     PRODUCT BOTTOM SHEET
     --------------------------------------------------------------------- */
  function openProductSheet(p) {
    $('sheetImage').src = p.image;
    $('sheetImage').alt = t(p.name);
    $('sheetProductName').textContent = t(p.name);
    $('sheetPrice').textContent = formatPrice(p.price);
    $('sheetDesc').textContent = t(p.description);
    $('sheetBadge').hidden = !p.popular;
    $('sheetBadge').textContent = ui().popular;
    $('sheetIngredientsLabel').textContent = ui().ingredients;
    $('sheetAllergensLabel').textContent = ui().allergens;
    $('sheetIngredients').textContent = t(p.ingredients) || '—';
    $('sheetAllergens').textContent = t(p.allergens) || '—';
    openSheet('productSheet', 'productOverlay');
  }

  /* ---------------------------------------------------------------------
     GENERIC SHEET OPEN/CLOSE (product, language, side)
     --------------------------------------------------------------------- */
  function openSheet(sheetId, overlayId) {
    var sheet = $(sheetId);
    var overlay = $(overlayId);
    overlay.hidden = false;
    sheet.hidden = false;
    // force reflow so the transition runs
    void sheet.offsetHeight;
    overlay.classList.add('show');
    sheet.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSheet(sheetId, overlayId) {
    var sheet = $(sheetId);
    var overlay = $(overlayId);
    sheet.classList.remove('show');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    setTimeout(function () {
      sheet.hidden = true;
      overlay.hidden = true;
    }, 320);
  }

  function bindSheets() {
    // Product sheet
    $('sheetClose').addEventListener('click', function () { closeSheet('productSheet', 'productOverlay'); });
    $('productOverlay').addEventListener('click', function () { closeSheet('productSheet', 'productOverlay'); });
    bindSwipeDown($('productSheet'), function () { closeSheet('productSheet', 'productOverlay'); });

    // Language sheet
    $('langSheetClose').addEventListener('click', function () { closeSheet('langSheet', 'langOverlay'); });
    $('langOverlay').addEventListener('click', function () { closeSheet('langSheet', 'langOverlay'); });
    bindSwipeDown($('langSheet'), function () { closeSheet('langSheet', 'langOverlay'); });

    // Side sheet
    $('sideClose').addEventListener('click', function () { closeSheet('sideSheet', 'sideOverlay'); });
    $('sideOverlay').addEventListener('click', function () { closeSheet('sideSheet', 'sideOverlay'); });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      closeSheet('productSheet', 'productOverlay');
      closeSheet('langSheet', 'langOverlay');
      closeSheet('sideSheet', 'sideOverlay');
    });
  }

  function bindSwipeDown(sheetEl, onClose) {
    var startY = 0, deltaY = 0, dragging = false;
    var handle = sheetEl.querySelector('.sheet-handle');
    if (!handle) return;

    handle.addEventListener('pointerdown', function (e) {
      dragging = true;
      startY = e.clientY;
      sheetEl.style.transition = 'none';
    });
    handle.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      deltaY = Math.max(0, e.clientY - startY);
      sheetEl.style.transform = 'translateY(' + deltaY + 'px)';
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      sheetEl.style.transition = '';
      sheetEl.style.transform = '';
      if (deltaY > 90) onClose();
      deltaY = 0;
    }
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
  }

  /* ---------------------------------------------------------------------
     LANGUAGE SHEET
     --------------------------------------------------------------------- */
  function renderLangSheet() {
    var langs = state.data.restaurant.languages || ['de', 'en', 'fr', 'it', 'tr'];
    var list = $('langList');
    list.innerHTML = '';
    langs.forEach(function (code) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-item' + (code === state.lang ? ' active' : '');
      btn.id = 'lang-item-' + code;
      btn.innerHTML = '<span>' + (LANG_LABELS[code] || code) + '</span><span class="lang-code">' + code.toUpperCase() + '</span>';
      btn.addEventListener('click', function () { setLanguage(code); closeSheet('langSheet', 'langOverlay'); });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function setLanguage(code) {
    state.lang = code;
    refreshLocalizedChrome();
    renderCategoryNav();
    renderMenuSections();
    renderFooter();
    renderSideSheet();
    var items = document.querySelectorAll('.lang-item');
    items.forEach(function (i) { i.classList.toggle('active', i.id === 'lang-item-' + code); });
    // re-run search if active
    var input = $('searchInput');
    if (input.value.trim()) runSearch(input.value.trim());
    else hideSearchResults();
  }

  /* ---------------------------------------------------------------------
     SIDE SHEET (hamburger)
     --------------------------------------------------------------------- */
  function renderSideSheet() {
    var nav = $('sideSheetNav');
    nav.innerHTML = '';
    state.data.categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = (cat.icon ? '<img class="side-nav-icon" src="' + cat.icon + '" alt="" width="20" height="20" loading="lazy">' : '') + '<span>' + escapeHtml(t(cat.name)) + '</span>';
      btn.addEventListener('click', function () {
        closeSheet('sideSheet', 'sideOverlay');
        hideSearchResults();
        setActiveCategory(cat.id);
        setTimeout(function () {
          var target = $('section-' + cat.id);
          if (target) {
            var y = target.getBoundingClientRect().top + window.pageYOffset - 118;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 260);
      });
      nav.appendChild(btn);
    });

    var r = state.data.restaurant;
    $('sideAddress').textContent = r.address || '';
    $('sidePhone').textContent = r.phone || '';
    $('sideHours').textContent = t(r.openingHours) || '';
  }

  /* ---------------------------------------------------------------------
     FOOTER
     --------------------------------------------------------------------- */
  function renderFooter() {
    var r = state.data.restaurant;
    $('footerAddress').textContent = r.address || '';
    $('footerPhone').textContent = r.phone || '';
    $('footerHours').textContent = t(r.openingHours) || '';

    var social = $('footerSocial');
    social.innerHTML = '';
    var icons = {
      instagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
      facebook: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 8.5h2.5V5H14c-2.2 0-4 1.8-4 4v2.5H8V15h2v6h3v-6h2.4l.6-3.5H13v-2c0-.6.4-1 1-1z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
      whatsapp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18l1-3.5A7 7 0 1112 19a7 7 0 01-3.4-.9L6 18z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>'
    };
    Object.keys(r.social || {}).forEach(function (key) {
      var a = document.createElement('a');
      a.href = r.social[key];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', key);
      a.innerHTML = icons[key] || '';
      social.appendChild(a);
    });
  }

  /* ---------------------------------------------------------------------
     HEADER BINDINGS (hamburger + language button)
     --------------------------------------------------------------------- */
  function bindHeader() {
    $('menuBtn').addEventListener('click', function () {
      openSheet('sideSheet', 'sideOverlay');
    });
    $('langBtn').addEventListener('click', function () {
      openSheet('langSheet', 'langOverlay');
    });
  }

})();
