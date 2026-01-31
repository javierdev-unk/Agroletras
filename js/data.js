// Seeded Random Number Generator to ensure levels are consistent
class SeededRandom {
    constructor(seed) {
        this.seed = seed;
    }

    // Simple LCG algorithm
    next() {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }
}

const EDUCATIONAL_WORD_BANK = {
    primaria: {
        facil: [
            'PERA', 'UVA', 'MAIZ', 'SOL', 'RIO', 'FLOR', 'HOJA', 'PATO', 'GATO', 'PAN',
            'MIEL', 'LANA', 'PEZ', 'RANA', 'NUBE', 'LODO', 'PALA', 'CUBO', 'SACO', 'HENO',
            'POZO', 'CASA', 'PIÑA', 'COCO', 'LIMA', 'KIWI', 'HIGO', 'MORA', 'RAMA', 'RAIZ'
        ],
        medio: [
            'SEMILLA', 'RIEGO', 'ABONO', 'HUERTO', 'JARDIN', 'BOSQUE', 'CLIMA', 'SUELO', 'CANAL', 'PRESA',
            'MOLINO', 'SILO', 'CORRAL', 'PODA', 'BROTE', 'FRUTO', 'TALLO', 'SURCO', 'AZADA', 'RASTRILLO',
            'MANGO', 'LIMON', 'FRESA', 'CEREZA', 'CIRUELA', 'SANDIA', 'MELON', 'TRIGO', 'ARROZ', 'AVENA'
        ],
        dificil: [
            'INJERTO', 'ESQUEJE', 'ALMACIGO', 'COMPOST', 'HUMUS', 'SUSTRATO', 'VIVERO', 'PARCELA', 'COSECHA', 'SIEMBRA',
            'PLAGA', 'HONGO', 'INSECTO', 'POLEN', 'ESTAMBRE', 'PISTILO', 'PETALO', 'SEPALO', 'CLOROFILA', 'SAVIA',
            'DURAZNO', 'GUAYABA', 'PAPAYA', 'PLATANO', 'NARANJA', 'TORONJA', 'CEBADA', 'CENTENO', 'SORGO', 'MIJO'
        ],
        experto: [
            'PYRUS_COMMUNIS', 'VITIS_VINIFERA', 'ZEA_MAYS', 'HELIANTHUS_ANNUUS', 'ROSA_CANINA', 'BETULA_PENDULA', 'QUERCUS_ROBUR', 'ANAS_PLATYRHYNCHOS', 'FELIS_CATUS', 'APIS_MELLIFERA',
            'MUSA_PARADISIACA', 'CITRUS_AURANTIUM', 'FRAGARIA_VESCA', 'PRUNUS_AVIUM', 'CITRULLUS_LANATUS', 'CUCUMIS_MELO', 'TRITICUM_DURUM', 'ORYZA_GLABERRIMA', 'AVENA_BYZANTINA', 'HORDEUM_SPONTANEUM',
            'SOLANUM_MELONGENA', 'CAPSICUM_FRUTESCENS', 'ALLIUM_PORRUM', 'DAUCUS_CAROTA', 'LACTUCA_SERRIOLA', 'BRASSICA_RAPA', 'MANGIFERA_INDICA', 'PERSEA_AMERICANA', 'COFFEA_CANEPHORA', 'THEOBROMA_BICOLOR'
        ]
    },
    secundaria: {
        facil: [
            'TRACTOR', 'GRANJA', 'CAMPO', 'ARADO', 'CULTIVO', 'SELVA', 'FAUNA', 'FLORA', 'AGUA', 'NORIA',
            'ESTABLO', 'GANADO', 'PASTOR', 'OBRERO', 'JORNAL', 'ZAFRA', 'TRUFA', 'SETA', 'ALGA', 'MUSGO',
            'NUEZ', 'ALMENDRA', 'AVELLANA', 'PISTACHO', 'CASTAÑA', 'DATIL', 'OLIVA', 'ACEITUNA', 'VID', 'PARRA'
        ],
        medio: [
            'AGRICULTOR', 'CAMPESINO', 'RANCHO', 'REBAÑO', 'MANADA', 'FAENA', 'INVERNADERO', 'ORGANICO', 'BIOLOGIA', 'QUIMICA',
            'AMBIENTE', 'RECURSO', 'SOLAR', 'EOLICA', 'BIOMASA', 'METANO', 'HIDROLOGIA', 'TOPOGRAFIA', 'MERCADO', 'COMERCIO',
            'LEGUMBRE', 'CEREAL', 'TUBERCULO', 'HORTALIZA', 'FRUTAL', 'FORRAJE', 'PASTO', 'PRADERA', 'DEHESA', 'MONTE'
        ],
        dificil: [
            'AGRONOMIA', 'PESTICIDA', 'FERTILIZANTE', 'ECOSISTEMA', 'SUSTENTABLE', 'BIODIVERSIDAD', 'GENETICA', 'BOTANICA', 'ZOOLOGIA', 'ECOLOGIA',
            'RENOVABLE', 'BIOCOMBUSTIBLE', 'ETANOL', 'BIODIESEL', 'LOMBRICULTURA', 'PERMACULTURA', 'AGROECOLOGIA', 'SILVICULTURA', 'AQUAPONIA', 'AEROPONIA',
            'FOTOPERIODO', 'VERNALIZACION', 'DORMANCIA', 'GERMINACION', 'VIABILIDAD', 'VIGOR', 'HIBRIDO', 'VARIEGACION', 'MUTACION', 'CLON'
        ],
        experto: [
            'FOTOSINTESIS', 'HIDROPONIA', 'TRANSGENICO', 'METEOROLOGIA', 'CLIMATOLOGIA', 'GEOLOGIA', 'EDAFOLOGIA', 'CARTOGRAFIA', 'SOCIOLOGIA', 'ECONOMIA',
            'PHASEOLUS_LUNATUS', 'GLYCINE_MAX', 'SECALE_CEREALE', 'SORGHUM_BICOLOR', 'MEDICAGO_SATIVA', 'TRIFOLIUM_PRATENSE', 'LOLIUM_MULTIFLORUM', 'FESTUCA_RUBRA', 'DACTYLIS_GLOMERATA', 'PENNISETUM_PURPUREUM',
            'CYNODON_DACTYLON', 'AGAVE_AMERICANA', 'OPUNTIA_FICUS_INDICA', 'SACCHARUM_OFFICINARUM', 'GOSSYPIUM_HERBACEUM', 'ELAEIS_GUINEENSIS', 'COCOS_NUCIFERA', 'RICINUS_COMMUNIS', 'LINUM_USITATISSIMUM', 'CANNABIS_SATIVA'
        ]
    },
    preparatoria: {
        facil: [
            'BIOTECNOLOGIA', 'AGROINDUSTRIA', 'FITOPATOLOGIA', 'MICROBIOLOGIA', 'POLINIZACION', 'ENTOMOLOGIA', 'NEMATOLOGIA', 'VIROLOGIA', 'BACTERIOLOGIA', 'MICOLOGIA',
            'FISIOLOGIA', 'ZOOTECNIA', 'VETERINARIA', 'AGRONEGOCIO', 'GESTION', 'PROYECTO', 'DESARROLLO', 'RURAL', 'URBANO', 'REGIONAL',
            'LENTEJA', 'GARBANZO', 'JUDIA', 'HABA', 'GUISANTE', 'SOJA', 'CACAHUETE', 'ALTRAMUZ', 'ALGARROBA', 'FENOGRECO'
        ],
        medio: [
            'ADMINISTRACION', 'PLANIFICACION', 'EVALUACION', 'NACIONAL', 'GLOBAL', 'COMUNITARIO', 'LEGISLACION', 'NORMATIVA', 'CERTIFICACION', 'CALIDAD',
            'INOCUIDAD', 'TRAZABILIDAD', 'LOGISTICA', 'SUMINISTRO', 'VALOR', 'MERCADOTECNIA', 'FINANZA', 'INVERSION', 'CREDITO', 'SUBSIDIO',
            'NITROGENO', 'FOSFORO', 'POTASIO', 'CALCIO', 'MAGNESIO', 'AZUFRE', 'HIERRO', 'ZINC', 'BORO', 'COBRE'
        ],
        dificil: [
            'FITOMEJORAMIENTO', 'BIOINGENIERIA', 'DASONOMIA', 'ACUICULTURA', 'CULTIVO_VERTICAL', 'HIDROGEOLOGIA', 'AGROMETEOROLOGIA', 'PALEOCLIMATOLOGIA', 'PETROLOGIA', 'PEDOLOGIA',
            'GEODESIA', 'FOTOGRAMETRIA', 'GEOMORFOLOGIA', 'ANTROPOLOGIA', 'MACROECONOMIA', 'MICROECONOMIA', 'OLIGOPOLIO', 'EXPORTACION', 'MANUFACTURA', 'INNOVACION',
            'XILEMA', 'FLOEMA', 'ESTOMA', 'TRICOMA', 'CUTICULA', 'EPIDERMIS', 'PARENQUIMA', 'MERISTEMO', 'CAMBIUM', 'PERIDERMIS'
        ],
        experto: [
            'MICROPROPAGACION', 'BIOINFORMATICA', 'GENOMICA', 'PROTEOMICA', 'METABOLOMICA', 'EPIGENETICA', 'NANOTECNOLOGIA', 'BIOREMEDIACION', 'FITOREMEDIACION', 'XENOBIOTICO',
            'SOLANUM_TUBEROSUM', 'PHASEOLUS_VULGARIS', 'TRITICUM_AESTIVUM', 'ORYZA_SATIVA', 'GLYCINE_SOJA', 'HORDEUM_VULGARE', 'AVENA_SATIVA', 'SECALE_MONTANUM', 'SORGHUM_SUDANENSE', 'ZEA_MEXICANA',
            'MALUS_DOMESTICA', 'PYRUS_PYRIFOLIA', 'VITIS_LABRUSCA', 'PRUNUS_PERSICA', 'PRUNUS_DULCIS', 'CITRUS_SINENSIS', 'CITRUS_LIMON', 'FRAGARIA_ANANASSA', 'MUSA_ACUMINATA', 'PERSEA_GRATISSIMA'
        ]
    },
    universidad: {
        facil: [
            'INVESTIGACION', 'CIENCIA', 'TEORIA', 'METODO', 'ANALISIS', 'SINTESIS', 'HIPOTESIS', 'VARIABLE', 'MUESTRA', 'DATO',
            'ESTADISTICA', 'PROBABILIDAD', 'MODELO', 'SIMULACION', 'OPTIMIZACION', 'SISTEMA', 'COMPLEJIDAD', 'DINAMICA', 'EVOLUCION', 'ADAPTACION',
            'BROCOLI', 'COLIFLOR', 'REPOLLO', 'RABANO', 'NABO', 'RUCULA', 'BERRO', 'MOSTAZA', 'WASABI', 'RABANO_PICANTE'
        ],
        medio: [
            'EPISTEMOLOGIA', 'PARADIGMA', 'ONTOLOGIA', 'METODOLOGIA', 'HERMENEUTICA', 'DIALECTICA', 'FENOMENOLOGIA', 'ESTRUCTURALISMO', 'FUNCIONALISMO', 'PRAGMATISMO',
            'ETICA', 'BIOETICA', 'DEONTOLOGIA', 'AXIOLOGIA', 'ESTETICA', 'LOGICA', 'RETORICA', 'FILOSOFIA', 'POLITICA', 'DERECHO',
            'FOSFORILACION', 'GLUCOLISIS', 'CICLO_KREBS', 'OXIDACION', 'REDUCCION', 'CATALISIS', 'ENZIMOLOGIA', 'CINETICA', 'TERMODINAMICA', 'ENTROPIA'
        ],
        dificil: [
            'TRANSDISCIPLINA', 'INTERDISCIPLINA', 'MULTIDISCIPLINA', 'HOLISMO', 'REDUCCIONISMO', 'EMERGENCIA', 'AUTOPOIESIS', 'CIBERNETICA', 'SEMIOTICA', 'ANTROPOCENO',
            'RESILIENCIA', 'VULNERABILIDAD', 'SOSTENIBILIDAD', 'REGENERACION', 'AGRICULTURA_ORGANICA', 'BIOAGRICULTURA', 'ETNOBOTANICA', 'ETNOECOLOGIA', 'BIOMIMETICA', 'BIONICA',
            'ANANAS_COMOSUS', 'MANGIFERA_FOETIDA', 'THEOBROMA_CACAO', 'COFFEA_ARABICA', 'SACCHARUM_SPONTANEUM', 'GOSSYPIUM_HIRSUTUM', 'HELIANTHUS_TUBEROSUS', 'BRASSICA_NAPUS', 'ELAEIS_OLEIFERA', 'COCOS_CAPITATA'
        ],
        experto: [
            'CRISPR_CAS9', 'TRANSCRIPTOMICA', 'INTERACTOMICA', 'FLUXOMICA', 'FENOMICA', 'QUIMIOMETRIA', 'BIOESTADISTICA', 'GEOESTADISTICA', 'ECONOMETRIA', 'PSICOMETRIA',
            'MEDICAGO_LUPULINA', 'TRIFOLIUM_REPENS', 'LOLIUM_PERENNE', 'FESTUCA_ARUNDINACEA', 'DACTYLIS_HISPANICA', 'PENNISETUM_CLANDESTINUM', 'BRACHIARIA_BRIZANTHA', 'PANICUM_MAXIMUM', 'CYNODON_PLECTOSTACHYUS', 'SORGHUM_HALEPENSE',
            'AGAVE_TEQUILANA', 'OPUNTIA_STREPTACANTHA', 'RICINUS_ZANZIBARENSIS', 'LINUM_BIENNE', 'CANNABIS_INDICA', 'NICOTIANA_TABACUM', 'GOSSYPIUM_BARBADENSE', 'ELAEIS_MELANOCOCCA', 'COCOS_SCHIZOPHYLLA', 'PHOENIX_DACTYLIFERA'
        ]
    }
};

const ADVENTURE_POOLS = {
    facil: [
        'MAIZ', 'TRIGO', 'ARROZ', 'PAPA', 'TOMATE', 'LECHUGA', 'ZANAHORIA', 'CEBOLLA', 'AJO', 'CHILE',
        'FRIJOL', 'SOYA', 'AVENA', 'CEBADA', 'CENTENO', 'SORGO', 'MIJO', 'ALFALFA', 'TREBOL', 'PASTO',
        'VACA', 'CERDO', 'POLLO', 'PAVO', 'PATO', 'GANSO', 'CABRA', 'OVEJA', 'CABALLO', 'BURRO',
        'MANZANA', 'PERA', 'UVA', 'FRESA', 'MORA', 'PIÑA', 'SANDIA', 'MELON', 'PLATANO', 'MANGO',
        'AGUA', 'SOL', 'TIERRA', 'LLUVIA', 'VIENTO', 'NUBE', 'RIO', 'LAGO', 'POZO', 'CANAL'
    ],
    medio: [
        'ARADO', 'RASTRA', 'SEMBRADORA', 'COSECHADORA', 'FUMIGADORA', 'FERTILIZADORA', 'TRACTOR', 'REMOLQUE', 'SISTEMA', 'RIEGO',
        'GOTA', 'ASPERSION', 'GRAVEDAD', 'BOMBEO', 'TUBERIA', 'VALVULA', 'FILTRO', 'TANQUE', 'PRESA', 'DIQUE',
        'INVERNADERO', 'MACROTUNEL', 'MICROTUNEL', 'MALLA', 'SOMBRA', 'PLASTICO', 'ACOLCHADO', 'SUSTRATO', 'HIDROPONIA', 'AEROPONIA',
        'COMPOSTA', 'LOMBRICULTURA', 'BOCASHI', 'BIOL', 'PURIN', 'ESTIERCOL', 'GUANO', 'HUMUS', 'LIXIVIADO', 'RESIDUO',
        'PODA', 'RALEO', 'DESHIERBE', 'APORQUE', 'TUTORADO', 'COSECHA', 'EMPAQUE', 'TRANSPORTE', 'ALMACEN', 'VENTA'
    ],
    dificil: [
        'AGRONOMIA', 'EDAFOLOGIA', 'FITOPATOLOGIA', 'ENTOMOLOGIA', 'GENETICA', 'FISIOLOGIA', 'BIOQUIMICA', 'MICROBIOLOGIA', 'ECOLOGIA', 'METEOROLOGIA',
        'FOTOSINTESIS', 'RESPIRACION', 'TRANSPIRACION', 'NUTRICION', 'ABSORCION', 'TRANSLOCACION', 'METABOLISMO', 'ENZIMA', 'HORMONA', 'AUXINA',
        'GIBERELINA', 'CITOCININA', 'ETILENO', 'ABSCISICO', 'FLORACION', 'FRUCTIFICACION', 'MADURACION', 'SENESCENCIA', 'ABSCISION', 'DORMANCIA',
        'SALINIDAD', 'ACIDEZ', 'ALCALINIDAD', 'COMPACTACION', 'EROSION', 'LIXIVIACION', 'VOLATILIZACION', 'DENITRIFICACION', 'EUTROFIZACION', 'CONTAMINACION',
        'PESTICIDA', 'HERBICIDA', 'FUNGICIDA', 'INSECTICIDA', 'ACARICIDA', 'NEMATICIDA', 'BACTERICIDA', 'VIRICIDA', 'ADHERENTE', 'SURFACTANTE'
    ],
    experto: [
        'ZEA_MAYS', 'SOLANUM_TUBEROSUM', 'PHASEOLUS_VULGARIS', 'TRITICUM_AESTIVUM', 'ORYZA_SATIVA', 'GLYCINE_MAX', 'HORDEUM_VULGARE', 'AVENA_SATIVA', 'SECALE_CEREALE', 'SORGHUM_BICOLOR',
        'SOLANUM_LYCOPERSICUM', 'CAPSICUM_ANNUUM', 'ALLIUM_CEPA', 'ALLIUM_SATIVUM', 'DAUCUS_CAROTA', 'LACTUCA_SATIVA', 'BRASSICA_OLERACEA', 'CUCUMIS_SATIVUS', 'CUCURBITA_PEPO', 'CITRULLUS_LANATUS',
        'MUSA_PARADISIACA', 'ANANAS_COMOSUS', 'MANGIFERA_INDICA', 'CITRUS_SINENSIS', 'CITRUS_LIMON', 'VITIS_VINIFERA', 'FRAGARIA_ANANASSA', 'RUBUS_IDAEUS', 'VACCINIUM_CORYMBOSUM', 'PERSEA_AMERICANA',
        'COFFEA_ARABICA', 'THEOBROMA_CACAO', 'SACCHARUM_OFFICINARUM', 'GOSSYPIUM_HIRSUTUM', 'HELIANTHUS_ANNUUS', 'BRASSICA_NAPUS', 'ELAEIS_GUINEENSIS', 'COCOS_NUCIFERA', 'AGAVE_TEQUILANA', 'OPUNTIA_FICUS_INDICA',
        'MEDICAGO_SATIVA', 'TRIFOLIUM_REPENS', 'LOLIUM_PERENNE', 'FESTUCA_ARUNDINACEA', 'DACTYLIS_GLOMERATA', 'PENNISETUM_CLANDESTINUM', 'BRACHIARIA_BRIZANTHA', 'PANICUM_MAXIMUM', 'CYNODON_DACTYLON', 'SORGHUM_HALEPENSE'
    ]
};

const LEVEL_CONFIGS = {
    // Educational & Adventure use the same difficulty keys now
    facil: { gridSize: 8, wordCount: 6, directions: ['horizontal', 'vertical'] },
    medio: { gridSize: 10, wordCount: 8, directions: ['horizontal', 'vertical', 'diagonal'] },
    dificil: { gridSize: 12, wordCount: 10, directions: ['horizontal', 'vertical', 'diagonal', 'reverse'] },
    experto: { gridSize: 15, wordCount: 12, directions: ['horizontal', 'vertical', 'diagonal', 'reverse', 'diagonal-reverse'] }
};

function getLevelData(difficulty, levelNumber, mode = 'educational', academicLevel = 'primaria') {
    const config = LEVEL_CONFIGS[difficulty];
    let pool = [];

    if (mode === 'adventure') {
        pool = ADVENTURE_POOLS[difficulty];
    } else {
        pool = EDUCATIONAL_WORD_BANK[academicLevel][difficulty];
    }

    // Create a deterministic shuffle based on difficulty + levelNumber + mode + academicLevel
    let seedVal = 0;
    const seedStr = difficulty + levelNumber + mode + academicLevel;
    for (let i = 0; i < seedStr.length; i++) {
        seedVal = (seedVal << 5) - seedVal + seedStr.charCodeAt(i);
        seedVal |= 0;
    }

    const rng = new SeededRandom(Math.abs(seedVal));

    // Shuffle copy of pool
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(rng.next() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const selectedWords = shuffled.slice(0, config.wordCount);

    return {
        gridSize: config.gridSize,
        words: selectedWords,
        directions: config.directions,
        levelNumber: levelNumber,
        difficulty: difficulty,
        mode: mode,
        academicLevel: academicLevel
    };
}

// Lógica de Generación Dinámica para Modo Clasificación
function getRankedLevelData() {
    // 1. Recopilar palabras de todos los pools
    const allWords = {
        facil: [],
        medio: [],
        dificil: [],
        experto: []
    };

    // Usar EDUCATIONAL_WORD_BANK como fuente principal (o mezclar ambos si se desea)
    // Aquí usaremos una mezcla plana de todos los niveles académicos para tener variedad
    Object.values(EDUCATIONAL_WORD_BANK).forEach(academicLevel => {
        if (academicLevel.facil) allWords.facil.push(...academicLevel.facil);
        if (academicLevel.medio) allWords.medio.push(...academicLevel.medio);
        if (academicLevel.dificil) allWords.dificil.push(...academicLevel.dificil);
        if (academicLevel.experto) allWords.experto.push(...academicLevel.experto);
    });

    const categories = ['facil', 'medio', 'dificil', 'experto'];
    const selectedWords = [];
    const maxWords = Math.floor(Math.random() * 3) + 10; // 10 a 12 palabras

    // 2. Selección Aleatoria de categoría para cada slot
    const rng = new SeededRandom(Date.now()); // Usar tiempo real para aleatoriedad en cada juego

    for (let i = 0; i < maxWords; i++) {
        const catIndex = Math.floor(rng.next() * categories.length);
        const category = categories[catIndex];
        const wordPool = allWords[category];

        if (wordPool.length > 0) {
            const wordIndex = Math.floor(rng.next() * wordPool.length);
            const word = wordPool[wordIndex];

            // Evitar duplicados
            if (!selectedWords.some(w => w.text === word)) {
                selectedWords.push({ text: word, difficulty: category });
            } else {
                i--; // Reintentar
            }
        }
    }

    // 3. Determinar Grid Size basado en Jerarquía
    let maxDifficulty = 'facil'; // Default
    const difficultyRank = { 'facil': 1, 'medio': 2, 'dificil': 3, 'experto': 4 };

    selectedWords.forEach(w => {
        if (difficultyRank[w.difficulty] > difficultyRank[maxDifficulty]) {
            maxDifficulty = w.difficulty;
        }
    });

    let gridSize = 8;
    if (maxDifficulty === 'experto') gridSize = 15;
    else if (maxDifficulty === 'dificil') gridSize = 12;
    else if (maxDifficulty === 'medio') gridSize = 10;
    else gridSize = 8; // Facil

    // Mapeo de config basado en nivel jerárquico (direcciones permitidas)
    const configBase = LEVEL_CONFIGS[maxDifficulty];

    return {
        gridSize: gridSize,
        words: selectedWords.map(w => w.text), // Solo pasar los textos
        directions: configBase.directions,
        levelNumber: 'RANKED',
        difficulty: maxDifficulty, // Para referencia
        mode: 'ranking'
    };
}

