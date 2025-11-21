// --- 1. DATA PUZZLE YANG DIPERBARUI (20 Level, Minimal 10 Kata/Soal per Level) ---

const PUZZLE_DATA = {
    // LEVEL 1: MUDAH (Umum, 4-6 huruf) - 10 Soal
    1: [
        { word: "CINA", clue: "Negara berpopulasi terbesar, punya Tembok Besar." },
        { word: "INDIA", clue: "Negara yang terkenal dengan Taj Mahal." },
        { word: "ITALIA", clue: "Negara di Eropa yang berbentuk sepatu bot." },
        { word: "KUBA", clue: "Negara pulau di Karibia, terkenal dengan cerutu." },
        { word: "CHILE", clue: "Negara terpanjang dan tersempit di Amerika Selatan." },
        { word: "MESIR", clue: "Negara dengan Piramida dan Sungai Nil." },
        { word: "IRAN", clue: "Dahulu bernama Persia, negara di Timur Tengah." },
        { word: "PERU", clue: "Negara Amerika Selatan yang menjadi rumah bagi Machu Picchu." },
        { word: "FIJI", clue: "Negara kepulauan tropis di Samudra Pasifik Selatan." },
        { word: "YUNANI", clue: "Tempat lahirnya demokrasi, ibukota Athena." }
    ],
    // LEVEL 2: MUDAH (Umum, 5-7 huruf) - 10 Soal
    2: [
        { word: "KANADA", clue: "Negara terbesar kedua di dunia, tetangga utara AS." },
        { word: "SUDAN", clue: "Negara di Afrika yang terbagi menjadi dua pada tahun 2011." },
        { word: "TURKI", clue: "Negara yang secara geografis berada di Asia dan Eropa." },
        { word: "AUSTRIA", clue: "Negara di Eropa Tengah, ibukota Wina (Vienna)." },
        { word: "BELANDA", clue: "Negara Tulip dan Kincir Angin." },
        { word: "KROASIA", clue: "Negara di Balkan, terkenal dengan garis pantai Adriatik." },
        { word: "SENEGAL", clue: "Negara di Afrika Barat, ibukota Dakar." },
        { word: "POLANDIA", clue: "Negara Eropa Timur yang berbatasan dengan Jerman." },
        { word: "SWEDIA", clue: "Salah satu negara Nordik, terkenal dengan IKEA." },
        { word: "KENYA", clue: "Negara di Afrika Timur yang terkenal dengan satwa liar." }
    ],
    // LEVEL 3: SEDANG (Regional/Ibukota, 6-9 huruf) - 10 Soal
    3: [
        { word: "KOLOMBIA", clue: "Negara di Amerika Selatan, terkenal dengan kopi." },
        { word: "NORWEGIA", clue: "Negara Nordik, terkenal dengan fjord yang panjang." },
        { word: "MEKSIKO", clue: "Negara di Amerika Utara, terkenal dengan Taco dan peradaban Maya." },
        { word: "MAROKO", clue: "Negara di Afrika Utara, memiliki kota Casablanka." },
        { word: "PORTUGAL", clue: "Negara yang terletak di Semenanjung Iberia." },
        { word: "HUNGARIA", clue: "Negara di Eropa Tengah, ibukota Budapest." },
        { word: "IRLANDIA", clue: "Negara pulau di Eropa Barat, ibukota Dublin." },
        { word: "FILIPINA", clue: "Negara kepulauan di Asia Tenggara, ibukota Manila." },
        { word: "VIETNAM", clue: "Negara dengan ibukota Hanoi dan mata uang Dong." },
        { word: "FINLANDIA", clue: "Negara Nordik yang dikenal sebagai 'Tanah Seribu Danau'." }
    ],
    // LEVEL 4: SEDANG (Regional/Ibukota, 7-10 huruf) - 10 Soal
    4: [
        { word: "ARGENTINA", clue: "Negara asal Lionel Messi, terkenal dengan Tango." },
        { word: "AFGHANISTAN", clue: "Negara di Asia Selatan yang ibukotanya Kabul." },
        { word: "BANGLADESH", clue: "Negara dengan populasi padat di Asia Selatan, ibukota Dhaka." },
        { word: "VENEZUELA", clue: "Negara di Amerika Selatan dengan cadangan minyak terbesar." },
        { word: "BELGIA", clue: "Negara di Eropa Barat, terkenal dengan cokelat dan waffle." },
        { word: "CZEKO", clue: "Singkatan untuk Republik Ceko (Pendek)." },
        { word: "ISLANDIA", clue: "Negara vulkanik di Atlantik Utara, ibukota Reykjavik." },
        { word: "THAILAND", clue: "Negara Gajah Putih, ibukota Bangkok." },
        { word: "ALGERIA", clue: "Negara terbesar di Afrika berdasarkan wilayah." },
        { word: "SINGAPURA", clue: "Kota-negara di Asia Tenggara, terkenal dengan Merlion." }
    ],
    // LEVEL 5: SULIT (Nama resmi atau istilah unik, 9-12 huruf) - 10 Soal
    5: [
        { word: "INDONESIA", clue: "Negara kepulauan terbesar di dunia, sering disebut Zamrud Khatulistiwa." },
        { word: "MALAYSIA", clue: "Negara serumpun yang memiliki menara kembar Petronas." },
        { word: "JEPANG", clue: "Negara Matahari Terbit, terkenal dengan Gunung Fuji." },
        { word: "KOREASELATAN", clue: "Negara asal K-Pop dan teknologi Samsung." },
        { word: "AMERIKASERIKAT", clue: "Negara adidaya dengan ibukota Washington D.C." },
        { word: "SELALUKAH", clue: "Negara Afrika Selatan dengan tiga ibukota. (Kata Kunci: SULIT)" },
        { word: "SWITZERLAND", clue: "Negara di Eropa terkenal dengan bank dan jam tangan mewahnya." },
        { word: "MADAGASKAR", clue: "Negara pulau terbesar keempat di dunia, terkenal dengan lemur." },
        { word: "BRASIL", clue: "Negara terbesar di Amerika Selatan, terkenal dengan sepak bola dan hutan Amazon." },
        { word: "ROMANIA", clue: "Negara Eropa Timur yang terkenal dengan mitos Drakula." }
    ],
    // LEVEL 6: Kota Besar & Ibukota Dunia (10 Soal)
    6: [
        { word: "WASHINGTON", clue: "Ibukota Amerika Serikat." }, 
        { word: "OTTAWA", clue: "Ibukota Kanada." }, 
        { word: "BRASILIA", clue: "Ibukota Brasil." }, 
        { word: "BUENOSAIRES", clue: "Ibukota Argentina." }, 
        { word: "LONDON", clue: "Ibukota Inggris." }, 
        { word: "PARIS", clue: "Ibukota Perancis." }, 
        { word: "BERLIN", clue: "Ibukota Jerman." }, 
        { word: "MOSKOW", clue: "Ibukota Rusia." }, 
        { word: "TOKYO", clue: "Ibukota Jepang." }, 
        { word: "BEIJING", clue: "Ibukota Tiongkok." }
    ],
    // LEVEL 7: Negara Terkurung Daratan (10 Soal)
    7: [
        { word: "LAOS", clue: "Satu-satunya negara Asia Tenggara yang terkurung daratan." }, 
        { word: "BHUTAN", clue: "Negara di Himalaya, mengukur Kebahagiaan Nasional Bruto." }, 
        { word: "NEPAL", clue: "Negara di Asia Selatan, rumah bagi Gunung Everest." }, 
        { word: "MONGOLIA", clue: "Negara Asia yang terkurung daratan, bekas kekaisaran besar." }, 
        { word: "AFGHANISTAN", clue: "Negara di Asia Tengah/Selatan yang terkurung daratan." }, 
        { word: "KAZAKHSTAN", clue: "Negara terkurung daratan terbesar di dunia." }, 
        { word: "HUNGARIA", clue: "Negara Eropa Tengah, ibukota Budapest." }, 
        { word: "SWITZERLAND", clue: "Negara Alpen yang netral." }, 
        { word: "SERBIA", clue: "Negara Balkan, ibukota Beograd." }, 
        { word: "PARAGUAY", clue: "Negara di Amerika Selatan yang terkurung daratan." }
    ],
    // LEVEL 8: Kepulauan dan Pulau Negara (10 Soal)
    8: [
        { word: "SELADAN", clue: "Negara Afrika Selatan dengan tiga ibukota. (Kunci 2)" }, 
        { word: "KIPRUS", clue: "Pulau negara di Laut Mediterania." }, 
        { word: "MALTA", clue: "Pulau kecil di Mediterania, terkenal dengan ksatria." }, 
        { word: "SRILANKA", clue: "Negara pulau di selatan India, dulunya Ceylon." }, 
        { word: "KUBA", clue: "Pulau terbesar di Karibia." }, 
        { word: "HAITI", clue: "Negara Karibia yang berbagi pulau dengan Republik Dominika." }, 
        { word: "JEPANG", clue: "Negara kepulauan di Asia Timur." }, 
        { word: "FILIPINA", clue: "Negara kepulauan dengan lebih dari 7.000 pulau." }, 
        { word: "INGGRIS", clue: "Negara di Britania Raya." }, 
        { word: "BAHAMAS", clue: "Negara kepulauan di Atlantik." }
    ],
    // LEVEL 9: Eropa Tengah & Timur (10 Soal)
    9: [
        { word: "UKRAINA", clue: "Negara Eropa Timur terbesar (setelah Rusia)." }, 
        { word: "LITHUANIA", clue: "Salah satu negara Baltik." }, 
        { word: "LATVIA", clue: "Negara Baltik lainnya, ibukota Riga." }, 
        { word: "ESTONIA", clue: "Negara Baltik yang paling utara." }, 
        { word: "SLOVAKIA", clue: "Negara yang terpisah dari Cekoslovakia." }, 
        { word: "SLOVENIA", clue: "Negara Balkan yang berbatasan dengan Italia dan Austria." }, 
        { word: "BULGARIA", clue: "Negara Balkan, ibukota Sofia." }, 
        { word: "RUMANIA", clue: "Negara dengan Transylvania." }, 
        { word: "ALBANIA", clue: "Negara Balkan di tepi Laut Adriatik." }, 
        { word: "KOSOV", clue: "Negara termuda di Eropa." }
    ],
    // LEVEL 10: Timur Tengah & Afrika Utara (10 Soal)
    10: [
        { word: "SAUDIARABIA", clue: "Negara terbesar di Semenanjung Arab." }, 
        { word: "IRAK", clue: "Negara di Timur Tengah, ibukota Baghdad." }, 
        { word: "YORDANIA", clue: "Negara di Timur Tengah yang punya Petra." }, 
        { word: "LEBANON", clue: "Negara di Mediterania Timur, ibukota Beirut." }, 
        { word: "SURIAH", clue: "Negara di Timur Tengah, punya Damaskus." }, 
        { word: "TUNISIA", clue: "Negara di Afrika Utara, ibukota Tunis." }, 
        { word: "LIBYA", clue: "Negara Afrika Utara, punya gurun Sahara." }, 
        { word: "MAROKO", clue: "Negara paling barat di Maghreb." }, 
        { word: "OMAN", clue: "Kesultanan di ujung tenggara Semenanjung Arab." }, 
        { word: "KUWAIT", clue: "Negara kecil penghasil minyak di Teluk Persia." }
    ],
    // LEVEL 11: Afrika Sub-Sahara (10 Soal)
    11: [
        { word: "NIGERIA", clue: "Negara terpadat di Afrika." }, 
        { word: "GHANA", clue: "Negara di Afrika Barat, ibukota Accra." }, 
        { word: "MESIR", clue: "Negara di Afrika Utara yang punya Terusan Suez." }, 
        { word: "ZIMBABWE", clue: "Negara di Afrika Selatan, punya Victoria Falls." }, 
        { word: "ZAMBIA", clue: "Negara di Afrika Selatan yang terkurung daratan." }, 
        { word: "ANGOLA", clue: "Negara Afrika bagian selatan, kaya minyak." }, 
        { word: "MOZAMBIQUE", clue: "Negara di Afrika Tenggara, bekas jajahan Portugal." }, 
        { word: "MADAGASKAR", clue: "Negara pulau terbesar keempat di dunia." }, 
        { word: "KENYA", clue: "Negara di Afrika Timur yang terkenal dengan satwa liar." }, 
        { word: "ETIOPIA", clue: "Negara di Afrika Timur, tidak pernah dijajah." }
    ],
    // LEVEL 12: Amerika Selatan (10 Soal)
    12: [
        { word: "BRASIL", clue: "Negara terbesar di Amerika Selatan, terkenal dengan samba." }, 
        { word: "ARGENTINA", clue: "Negara asal Lionel Messi, terkenal dengan Tango." }, 
        { word: "KOLOMBIA", clue: "Negara di Amerika Selatan, terkenal dengan kopi." }, 
        { word: "VENEZUELA", clue: "Negara di Amerika Selatan dengan cadangan minyak terbesar." }, 
        { word: "PERU", clue: "Negara Inca, punya Machu Picchu." }, 
        { word: "EKUADOR", clue: "Negara ekuator, terkenal dengan Galapagos." }, 
        { word: "CHILE", clue: "Negara terpanjang dan tersempit di dunia." }, 
        { word: "BOLIVIA", clue: "Negara Amerika Selatan dengan dua ibukota resmi." }, 
        { word: "PARAGUAY", clue: "Negara di Amerika Selatan yang terkurung daratan." }, 
        { word: "URUGUAY", clue: "Negara kecil di Amerika Selatan, tetangga Brasil dan Argentina." }
    ],
    // LEVEL 13: Asia Timur dan Tenggara (10 Soal)
    13: [
        { word: "INDONESIA", clue: "Negara kepulauan terbesar di dunia." }, 
        { word: "MALAYSIA", clue: "Negara serumpun yang punya Petronas." }, 
        { word: "SINGAPURA", clue: "Kota-negara di Asia Tenggara." }, 
        { word: "THAILAND", clue: "Negara Gajah Putih." }, 
        { word: "VIETNAM", clue: "Negara dengan ibukota Hanoi." }, 
        { word: "JEPANG", clue: "Negara Matahari Terbit." }, 
        { word: "KOREASELATAN", clue: "Negara asal K-Pop." }, 
        { word: "TIONGKOK", clue: "Negara dengan Tembok Besar." }, 
        { word: "FILIPINA", clue: "Negara kepulauan di Asia Tenggara." }, 
        { word: "TIMORLESTE", clue: "Negara baru di Asia Tenggara." }
    ],
    // LEVEL 14: Eropa Barat (10 Soal)
    14: [
        { word: "PERANCIS", clue: "Negara di Eropa yang memiliki menara Eiffel." }, 
        { word: "JERMAN", clue: "Negara Eropa dengan ibukota Berlin." }, 
        { word: "INGGRIS", clue: "Negara di Britania Raya." }, 
        { word: "BELGIA", clue: "Negara di Eropa Barat, terkenal dengan cokelat." }, 
        { word: "BELANDA", clue: "Negara Tulip dan Kincir Angin." }, 
        { word: "SPANYOL", clue: "Negara yang punya Madrid dan Barcelona." }, 
        { word: "PORTUGAL", clue: "Negara di Semenanjung Iberia." }, 
        { word: "IRLANDIA", clue: "Negara pulau di Eropa Barat." }, 
        { word: "AUSTRIA", clue: "Negara di Eropa Tengah, ibukota Wina." }, 
        { word: "ITALIA", clue: "Negara yang punya Colosseum di Roma." }
    ],
    // LEVEL 15: Oceania dan Pasifik (10 Soal)
    15: [
        { word: "AUSTRALIA", clue: "Benua sekaligus negara." }, 
        { word: "SELANDIABARU", clue: "Negara kepulauan di Pasifik, terkenal dengan kiwi." }, 
        { word: "FIJI", clue: "Negara kepulauan tropis di Samudra Pasifik Selatan." }, 
        { word: "SAMOA", clue: "Negara kepulauan di Polinesia." }, 
        { word: "TONGA", clue: "Kerajaan kepulauan di Samudra Pasifik." }, 
        { word: "PAPUANUGINI", clue: "Negara di Pulau Papua, ibukota Port Moresby." }, 
        { word: "PALAU", clue: "Negara pulau di Mikronesia." }, 
        { word: "VANUATU", clue: "Negara kepulauan di Pasifik Selatan, bekas koloni Perancis dan Inggris." }, 
        { word: "KIRIBATI", clue: "Negara kepulauan di Pasifik, dilewati garis ekuator." }, 
        { word: "TUVALU", clue: "Negara kepulauan kecil di Pasifik, terancam kenaikan permukaan laut." }
    ],
    // LEVEL 16: SULIT (Kata panjang & kurang umum) - 10 Soal
    16: [
        { word: "LUXEMBOURG", clue: "Negara kecil di Eropa Barat, salah satu yang terkaya di dunia." }, 
        { word: "AZERBAIJAN", clue: "Negara di perbatasan Asia dan Eropa, di kawasan Kaukasus." }, 
        { word: "GUATEMALA", clue: "Negara di Amerika Tengah, pusat kebudayaan Maya kuno." }, 
        { word: "ERITREA", clue: "Negara di Tanduk Afrika, berbatasan dengan Laut Merah." }, 
        { word: "GEORGIA", clue: "Negara di Eurasia yang terkenal dengan pegunungan dan anggurnya." }, 
        { word: "HONDURAS", clue: "Negara di Amerika Tengah, ibukota Tegucigalpa." }, 
        { word: "YAMAN", clue: "Negara di ujung selatan Semenanjung Arab." }, 
        { word: "ESTONIA", clue: "Negara Baltik dengan Tallinn sebagai ibukota." }, 
        { word: "MAURITIUS", clue: "Negara pulau di Samudra Hindia, terkenal dengan Dodo." }, 
        { word: "MONGOLIA", clue: "Negara terkurung daratan antara Rusia dan Cina." }
    ],
    // LEVEL 17: SULIT (Kata panjang & kurang umum) - 10 Soal
    17: [
        { word: "KYRGYZSTAN", clue: "Negara di Asia Tengah, ibukota Bishkek, bergunung-gunung." }, 
        { word: "TAJIKISTAN", clue: "Negara di Asia Tengah, berbatasan dengan Afghanistan." }, 
        { word: "TURKMENISTAN", clue: "Negara Asia Tengah, punya 'Gerbang Neraka' (Darvaza)." }, 
        { word: "UZBEKISTAN", clue: "Negara Asia Tengah, terkenal dengan Samarkand dan Jalur Sutra." }, 
        { word: "ELVADOR", clue: "Negara kecil di Amerika Tengah." }, 
        { word: "NICARAGUA", clue: "Negara terbesar di Amerika Tengah." }, 
        { word: "PANAMA", clue: "Negara yang punya Terusan penting menghubungkan dua samudra." }, 
        { word: "BELIZE", clue: "Satu-satunya negara berbahasa Inggris di Amerika Tengah." }, 
        { word: "KAPVERDE", clue: "Negara kepulauan di lepas pantai Afrika Barat." }, 
        { word: "SEYCHELLES", clue: "Negara kepulauan di Samudra Hindia, terkenal dengan pantai." }
    ],
    // LEVEL 18: SUPER SULIT (Nama resmi/gabungan/kota) - 10 Soal
    18: [
        { word: "SAO TOME", clue: "Negara kepulauan Afrika terkecil." }, 
        { word: "REPUBLIKCEKO", clue: "Nama resmi Republik Ceko." }, 
        { word: "MONTEVIDEO", clue: "Ibukota negara Uruguay." }, 
        { word: "JAKARTA", clue: "Ibukota Indonesia." }, 
        { word: "ADISABABA", clue: "Ibukota Ethiopia." }, 
        { word: "WELLINGTON", clue: "Ibukota Selandia Baru." }, 
        { word: "CANBERRA", clue: "Ibukota Australia." }, 
        { word: "ANKARA", clue: "Ibukota Turki." }, 
        { word: "DAMASKUS", clue: "Ibukota Suriah, kota tertua di dunia." }, 
        { word: "VENESIA", clue: "Kota di Italia yang terkenal dengan kanal-kanal." }
    ],
    // LEVEL 19: SUPER SULIT (Nama resmi/gabungan/kota) - 10 Soal
    19: [
        { word: "SANTODOMINGO", clue: "Ibukota Republik Dominika." }, 
        { word: "KINGSTON", clue: "Ibukota Jamaika." }, 
        { word: "PORTO", clue: "Kota kedua terbesar di Portugal." }, 
        { word: "AMSTERDAM", clue: "Ibukota resmi Belanda." }, 
        { word: "BRUSSEL", clue: "Ibukota Belgia dan pusat Uni Eropa." }, 
        { word: "ABUDHABI", clue: "Ibukota Uni Emirat Arab." }, 
        { word: "MANCHESTER", clue: "Kota industri besar di Inggris." }, 
        { word: "BARCELONA", clue: "Kota terkenal di Spanyol, punya tim sepak bola." }, 
        { word: "JOHANNESBURG", clue: "Kota terbesar di Afrika Selatan." }, 
        { word: "SHANGHAI", clue: "Kota terpadat di Tiongkok." }
    ],
    // LEVEL 20: ULTIMATE (Gabungan & Sulit) - 10 Soal
    20: [
        { word: "AFRIKA", clue: "Benua terbesar kedua, terletak di selatan Eropa." }, 
        { word: "ANTARTIKA", clue: "Benua di Kutub Selatan, tidak punya negara." }, 
        { word: "OSEANIA", clue: "Wilayah yang mencakup Australia dan pulau-pulau Pasifik." }, 
        { word: "EURASIA", clue: "Benua gabungan Eropa dan Asia." }, 
        { word: "MEDITERANIA", clue: "Laut yang berbatasan dengan Eropa, Afrika, dan Asia." }, 
        { word: "HIMALAYA", clue: "Pegunungan yang menjadi rumah bagi Gunung Everest." }, 
        { word: "ATLAS", clue: "Pegunungan di Afrika Utara (Maroko, Aljazair, Tunisia)." }, 
        { word: "KARIBIA", clue: "Laut dan wilayah kepulauan di Amerika Tengah." }, 
        { word: "ATLANTIK", clue: "Samudra yang memisahkan Amerika dan Eropa/Afrika." }, 
        { word: "PASIFIK", clue: "Samudra terbesar di dunia." }
    ]
};

// Pengaturan Global
const GRID_SIZE = 25; // Ditingkatkan untuk menampung 10-15 kata per level
let currentLevel = 1; 
let crossword = [];
let placedWords = [];
let clues = { across: [], down: [] };
let wordCount = 1;
let clueUsed = 0;
let maxClue = 5;

// Elemen DOM (Penting: Pastikan ID ini ada di index.html)
const gridContainer = document.getElementById('crossword-grid');
const acrossCluesList = document.getElementById('across-clues');
const downCluesList = document.getElementById('down-clues');
const checkButton = document.getElementById('check-answer');
const showButton = document.getElementById('show-answer');
const resetButton = document.getElementById('reset-game');
const modal = document.getElementById('clue-modal');
const modalText = document.getElementById('modal-clue-text');
const closeButton = document.querySelector('.close-button');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');
const levelDisplay = document.getElementById('level-display'); 
const nextLevelButton = document.getElementById('next-level'); 
const levelSelect = document.getElementById('level-select'); 


// --- FUNGSI GENERATOR DAN LOGIKA (Bagian ini tidak berubah, hanya untuk kelengkapan) ---

function initializeGrid() {
    crossword = Array(GRID_SIZE).fill(0).map(() => Array(GRID_SIZE).fill(null));
    placedWords = [];
    clues = { across: [], down: [] };
    wordCount = 1;
}

function checkWordPlacement(word, r, c, direction) {
    let intersections = 0;
    for (let i = 0; i < word.length; i++) {
        let row = (direction === 'across') ? r : r + i;
        let col = (direction === 'across') ? c + i : c;

        if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) return -1;

        const cell = crossword[row][col];
        const letter = word[i];

        if (cell !== null) {
            if (cell.letter !== letter) return -1;
            intersections++;
            const existingWordDirection = cell.direction;
            if (existingWordDirection === direction) return -1;
        } else {
            // Cek agar tidak menempel di arah yang sama (sederhana)
            if (direction === 'across') {
                if (crossword[row]?.[col - 1] && crossword[row][col - 1].letter !== null) return -1;
                if (crossword[row]?.[col + 1] && crossword[row][col + 1].letter !== null) return -1;
            } else { 
                if (crossword[row - 1]?.[col] && crossword[row - 1][col].letter !== null) return -1;
                if (crossword[row + 1]?.[col] && crossword[row + 1][col].letter !== null) return -1;
            }
        }
    }
    return intersections;
}

function placeWord(wordObj, r, c, direction) {
    const word = wordObj.word;
    const clue = wordObj.clue;
    const number = wordCount++;

    let wordLength = word.length;

    for (let i = 0; i < wordLength; i++) {
        let row = (direction === 'across') ? r : r + i;
        let col = (direction === 'across') ? c + i : c;
        const letter = word[i];

        if (!crossword[row][col]) {
            crossword[row][col] = {
                letter: letter,
                start: false,
                wordId: {},
                startRow: r,
                startCol: c,
                direction: direction,
                wordLength: wordLength
            };
        }

        if (direction === 'across') {
            crossword[row][col].wordId.across = number;
        } else {
            crossword[row][col].wordId.down = number;
        }

        if (i === 0) crossword[row][col].start = number;
    }

    placedWords.push({
        word,
        clue,
        number,
        startRow: r,
        startCol: c,
        direction
    });

    const clueObj = { number, clue };
    if (direction === 'across') {
        clues.across.push(clueObj);
    } else {
        clues.down.push(clueObj);
    }
}



function generateCrossword(wordsToPlaceData) {
    initializeGrid();
    
    // Kata diacak setiap kali level dimuat (TTS berubah setiap refresh)
    const wordsToPlace = [...wordsToPlaceData].sort(() => 0.5 - Math.random());

    // Tempatkan kata pertama (di tengah)
    const firstWordObj = wordsToPlace.shift();
    const direction = Math.random() < 0.5 ? 'across' : 'down';
    let r, c;
    if (direction === 'across') {
        r = Math.floor(GRID_SIZE / 2);
        c = Math.floor((GRID_SIZE - firstWordObj.word.length) / 2);
    } else {
        r = Math.floor((GRID_SIZE - firstWordObj.word.length) / 2);
        c = Math.floor(GRID_SIZE / 2);
    }
    placeWord(firstWordObj, r, c, direction);

    // Tempatkan kata-kata lainnya
    for (const wordObj of wordsToPlace) {
        let bestPlacement = null;
        let maxIntersections = 0;

        for (let i = 0; i < placedWords.length; i++) {
            const existingWord = placedWords[i].word;
            const existingDirection = placedWords[i].direction;
            const startRow = placedWords[i].startRow;
            const startCol = placedWords[i].startCol;

            for (let j = 0; j < wordObj.word.length; j++) { 
                for (let k = 0; k < existingWord.length; k++) {
                    if (wordObj.word[j] === existingWord[k]) {
                        
                        const newDirection = existingDirection === 'across' ? 'down' : 'across';
                        let newR, newC;
                         if (newDirection === 'down') {
                            newR = startRow + k - j;
                            newC = startCol + k;
                        } else {
                            newR = startRow + k;
                            newC = startCol + k - j;
                        }
                        
                        const intersections = checkWordPlacement(wordObj.word, newR, newC, newDirection);
                        if (intersections > maxIntersections) {
                            maxIntersections = intersections;
                            bestPlacement = { r: newR, c: newC, direction: newDirection };
                        }
                    }
                }
            }
        }

        if (bestPlacement) {
            placeWord(wordObj, bestPlacement.r, bestPlacement.c, bestPlacement.direction);
        }
    }
    
    // Render
    renderCrossword();
    renderClues();
    nextLevelButton.style.display = 'none'; 
}


// --- FUNGSI RENDER ---
function renderCrossword() {
    gridContainer.innerHTML = '';
    gridContainer.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
    gridContainer.style.gridTemplateRows = `repeat(${GRID_SIZE}, 1fr)`;

    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            const cellData = crossword[r][c];
            const cell = document.createElement('div');
            cell.classList.add('cell');

            if (cellData === null) {
                cell.classList.add('black-cell');
            } else {
                const input = document.createElement('input');
                input.maxLength = 1;
                input.dataset.row = r;
                input.dataset.col = c;
                input.addEventListener('input', handleInput);
                input.addEventListener('keydown', handleKeyDown);

                cell.appendChild(input);

                if (cellData.start) {
                    const numberSpan = document.createElement('span');
                    numberSpan.classList.add('cell-number');
                    numberSpan.textContent = cellData.start;
                    numberSpan.dataset.number = cellData.start;
                    numberSpan.addEventListener('click', showClueModal);
                    cell.appendChild(numberSpan);
                }
            }
            gridContainer.appendChild(cell);
        }
    }
}

function renderClues() {
    acrossCluesList.innerHTML = '';
    downCluesList.innerHTML = '';

    clues.across.sort((a, b) => a.number - b.number).forEach(clueObj => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${clueObj.number}.</strong> ${clueObj.clue}`;
        acrossCluesList.appendChild(li);
    });

    clues.down.sort((a, b) => a.number - b.number).forEach(clueObj => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${clueObj.number}.</strong> ${clueObj.clue}`;
        downCluesList.appendChild(li);
    });
}

// --- FUNGSI INTERAKSI & JAWABAN ---

function triggerShakeEffect() {
    gridContainer.classList.add('shake');
    setTimeout(() => {
        gridContainer.classList.remove('shake');
    }, 500);
}

function showClueModal(event) {
    const number = event.target.dataset.number;
    let clueText = `<h3>Soal Nomor ${number}</h3>`;

    const acrossClue = clues.across.find(c => c.number == number);
    const downClue = clues.down.find(c => c.number == number);

    if (acrossClue) {
        clueText += `<p><strong>➡️ Mendatar:</strong> ${acrossClue.clue}</p>`;
    }
    if (downClue) {
        clueText += `<p><strong>⬇️ Menurun:</strong> ${downClue.clue}</p>`;
    }

    modalText.innerHTML = clueText;
    modal.style.display = 'block';
}

function handleInput(event) {
    const input = event.target;
    input.value = input.value.toUpperCase();
    
    if (input.value.length === 1) {
        const r = parseInt(input.dataset.row);
        const c = parseInt(input.dataset.col);
        const nextInput = getNextInput(r, c);
        if (nextInput) {
            nextInput.focus();
        }
    }
}

function handleKeyDown(event) {
    const input = event.target;
    const r = parseInt(input.dataset.row);
    const c = parseInt(input.dataset.col);
    let nextInput = null;

    switch (event.key) {
        case 'ArrowRight':
            nextInput = document.querySelector(`input[data-row="${r}"][data-col="${c + 1}"]`);
            break;
        case 'ArrowLeft':
            nextInput = document.querySelector(`input[data-row="${r}"][data-col="${c - 1}"]`);
            break;
        case 'ArrowDown':
            nextInput = document.querySelector(`input[data-row="${r + 1}"][data-col="${c}"]`);
            break;
        case 'ArrowUp':
            nextInput = document.querySelector(`input[data-row="${r - 1}"][data-col="${c}"]`);
            break;
        case 'Backspace':
            if (input.value === '') {
                nextInput = document.querySelector(`input[data-row="${r}"][data-col="${c - 1}"]`) || document.querySelector(`input[data-row="${r - 1}"][data-col="${c}"]`);
                if (nextInput) {
                    nextInput.focus();
                }
            }
            break;
    }

    if (nextInput) {
        event.preventDefault();
        nextInput.focus();
    }
}

function getNextInput(r, c) {
    let nextInput = document.querySelector(`input[data-row="${r}"][data-col="${c + 1}"]`);
    if (nextInput) return nextInput;
    
    nextInput = document.querySelector(`input[data-row="${r + 1}"][data-col="${c}"]`);
    return nextInput;
}

function checkAnswer() {
    let allCorrect = true;
    let anyNewCorrect = false;

    document.querySelectorAll('.cell input').forEach(input => {
        const r = parseInt(input.dataset.row);
        const c = parseInt(input.dataset.col);
        const cellData = crossword[r][c];

        if (!cellData) return; 

        const correctLetter = cellData.letter;
        const enteredLetter = input.value.toUpperCase();

        if (enteredLetter === correctLetter) {
            if (input.style.backgroundColor !== 'rgb(200, 230, 201)') { 
                input.style.backgroundColor = '#c8e6c9'; 
                input.readOnly = true; 
                anyNewCorrect = true;
            }
        } else if (enteredLetter !== '') {
            input.style.backgroundColor = '#ffcdd2'; 
            allCorrect = false;
        } else {
            input.style.backgroundColor = '';
            allCorrect = false;
        }
    });

    if (allCorrect) {
        alert(`Selamat! Level ${currentLevel} berhasil diselesaikan!`);
        correctSound.play();
        nextLevelButton.style.display = 'inline-block';
    } else if (anyNewCorrect) {
        correctSound.play();
    } else {
        wrongSound.play();
        triggerShakeEffect();
    }
}

function showAnswer() {
    document.querySelectorAll('.cell input').forEach(input => {
        const r = parseInt(input.dataset.row);
        const c = parseInt(input.dataset.col);
        const cellData = crossword[r][c];
        if (cellData) {
            input.value = cellData.letter;
            input.style.backgroundColor = '#fff9c4'; 
            input.readOnly = true;
        }
    });
}

function resetGame() {
    loadLevel(currentLevel); 
    alert('Game di-reset! Layout baru dimuat secara acak.');
}


// --- LOGIKA LEVELING ---

function initializeLevelSelector() {
    const allLevels = Object.keys(PUZZLE_DATA); 
    
    for (const level of allLevels) {
        const option = document.createElement('option');
        option.value = level;
        
        let label = `Level ${level}`;
        if (parseInt(level) <= 5) label += " (Mudah)";
        else if (parseInt(level) <= 15) label += " (Sedang)";
        else label += " (Sulit)"; 
        
        option.textContent = label;
        levelSelect.appendChild(option);
    }

    levelSelect.addEventListener('change', (event) => {
        loadLevel(event.target.value);
    });
}

function loadLevel(level) {
    const levelInt = parseInt(level);

    if (!PUZZLE_DATA[levelInt]) {
        alert("Selamat! Anda telah menyelesaikan semua level yang tersedia!");
        return;
    }

    currentLevel = levelInt;
    levelDisplay.textContent = `Level ${currentLevel}`;
    const wordsForLevel = PUZZLE_DATA[levelInt];
    
    levelSelect.value = levelInt; 
    
    // Kosongkan input
    document.querySelectorAll('.cell input').forEach(input => {
        input.value = '';
        input.readOnly = false;
        input.style.backgroundColor = '';
    });
    
    // Generate TTS baru
    generateCrossword(wordsForLevel);
}

function nextLevel() {
    loadLevel(currentLevel + 1);
}


// --- EVENT LISTENERS & INICIALISASI ---

checkButton.addEventListener('click', checkAnswer);
resetButton.addEventListener('click', resetGame);
nextLevelButton.addEventListener('click', nextLevel);

closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});

window.onload = () => {
    initializeLevelSelector(); 
    loadLevel(1);             
};
// ... (Bagian awal, DATA PUZZLE dan Pengaturan Global TETAP SAMA) ...

// FUNGSI checkWordPlacement
function checkWordPlacement(word, r, c, direction) {
    let intersections = 0;
    for (let i = 0; i < word.length; i++) {
        let row = (direction === 'across') ? r : r + i;
        let col = (direction === 'across') ? c + i : c;

        if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) return -1;

        const cell = crossword[row][col];
        const letter = word[i];

        if (cell !== null) {
            // Cek huruf harus sama di titik potong
            if (cell.letter !== letter) return -1;
            intersections++;
            // Cek agar tidak sejajar di arah yang sama (misal: dua kata mendatar berdampingan)
            const existingWordDirection = cell.direction;
            if (existingWordDirection === direction) return -1; 
        } 
        
        // **PENYESUAIAN KRITIS:** Cek agar tidak bersentuhan di luar titik potong
        // Cek sel sebelum dan sesudah kata di sepanjang arahnya
        if (cell === null && i === 0 && direction === 'across' && crossword[row]?.[col - 1] !== null) return -1;
        if (cell === null && i === word.length - 1 && direction === 'across' && crossword[row]?.[col + 1] !== null) return -1;
        if (cell === null && i === 0 && direction === 'down' && crossword[row - 1]?.[col] !== null) return -1;
        if (cell === null && i === word.length - 1 && direction === 'down' && crossword[row + 1]?.[col] !== null) return -1;

        // Cek sel di atas/bawah (untuk across) atau kiri/kanan (untuk down)
        // Pastikan tidak ada kata lain yang menempel secara paralel tanpa berpotongan
        if (direction === 'across') {
             if (cell === null && crossword[row - 1]?.[col] !== null && crossword[row - 1]?.[col].direction !== 'across') return -1;
             if (cell === null && crossword[row + 1]?.[col] !== null && crossword[row + 1]?.[col].direction !== 'across') return -1;
        } else {
             if (cell === null && crossword[row]?.[col - 1] !== null && crossword[row]?.[col - 1].direction !== 'down') return -1;
             if (cell === null && crossword[row]?.[col + 1] !== null && crossword[row]?.[col + 1].direction !== 'down') return -1;
        }
    }
    return intersections;
}


// Fungsi Clue
function loadLevel(level) {
    const levelInt = parseInt(level);
    currentLevel = levelInt;
    
    if (levelInt <= 5) maxClue = 3;
    else if (levelInt <= 15) maxClue = 4;
    else maxClue = 5;

    clueUsed = 0;
    
    levelDisplay.textContent = `Level ${currentLevel}`;
    const wordsForLevel = PUZZLE_DATA[levelInt];
    generateCrossword(wordsForLevel);
}

function giveClue() {
    if (clueUsed >= maxClue) {
        alert("Clue sudah maksimal!");
        return;
    }

    for (const cell of document.querySelectorAll('.cell input')) {
        if (!cell.value) {
            const r = parseInt(cell.dataset.row);
            const c = parseInt(cell.dataset.col);
            const cellData = crossword[r][c];
            if (!cellData) continue;

            const isEdge = 
                (cellData.direction === "across" && (c === cellData.startCol || c === cellData.startCol + cellData.wordLength - 1)) ||
                (cellData.direction === "down" && (r === cellData.startRow || r === cellData.startRow + cellData.wordLength - 1));

            if (isEdge) {
                cell.value = cellData.letter;
                cell.style.backgroundColor = "#fff9c4";
                clueUsed++;
                break;
            }
        }
    }
}


const clueButton = document.getElementById('give-clue');
clueButton.addEventListener('click', giveClue);