document.addEventListener('DOMContentLoaded', () => {

    // --- ESTRUCTURA DE DATOS DEL CURSO ---
    const courseData = [
        {
            title: "Introducción y Compuestos Binarios",
            summary: `
                <p>En este módulo sentaremos las bases de la formulación. Para nombrar compuestos, existen principalmente tres sistemas o <strong>nomenclaturas</strong> que debes conocer:</p>
                <ul>
                    <li><strong>Nomenclatura Sistemática (con prefijos):</strong> Usa prefijos griegos (mono-, di-, tri-, tetra-, etc.) para indicar el número de átomos de cada elemento. Es muy directa y no da lugar a dudas.</li>
                    <li><strong>Nomenclatura de Stock:</strong> Se usa cuando un elemento tiene varios números de oxidación posibles. Se indica con <strong>números romanos entre paréntesis</strong> después del nombre del elemento. Ej: hierro(II), hierro(III).</li>
                    <li><strong>Nomenclatura Tradicional:</strong> Usa sufijos (<strong>-oso</strong>, <strong>-ico</strong>) y a veces prefijos (<strong>hipo-</strong>, <strong>per-</strong>) para distinguir los números de oxidación. Aunque está en desuso para muchos compuestos, es fundamental para los ácidos y sus sales.</li>
                </ul>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el compuesto Cl₂O₅ en los sistemas posibles:</strong></p>
                    <ul>
                        <li><span class="nomenclatura-titulo">Sistemática:</span> Se leen los subíndices. Hay 5 oxígenos (pentaóxido) y 2 cloros (de dicloro).<br><strong>Resultado: Pentaóxido de dicloro.</strong></li>
                        <li><span class="nomenclatura-titulo">Stock:</span> Calculamos el n.º de oxidación del cloro. Oxígeno es -2. (2*X) + (5*-2) = 0 -> 2X - 10 = 0 -> X = +5. <br><strong>Resultado: Óxido de cloro(V).</strong></li>
                    </ul>
                </div>
                <div class="ejemplo">
                    <p><strong>2. Formular el sulfuro de plomo(IV):</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> El nombre "plomo(IV)" (Stock) nos dice que el n.º de oxidación del Plomo (Pb) es +4.</li>
                        <li><strong>Paso 2:</strong> El "sulfuro" es azufre (S) actuando con su n.º de oxidación negativo, que es -2.</li>
                        <li><strong>Paso 3:</strong> Escribimos los iones Pb⁺⁴ y S⁻² y cruzamos los números para que la carga sea neutra: Pb₂S₄.</li>
                        <li><strong>Paso 4:</strong> ¡Simplificar! Siempre que sea posible, se simplifican los subíndices. La fórmula final es <strong>PbS₂</strong>.</li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "¿Cuál es el número de oxidación del oxígeno en la mayoría de los óxidos?", o: ["-1", "+1", "-2", "+2"], a: "-2" },
                { q: "La fórmula del cloruro de sodio es:", o: ["SoCl", "NaCl", "Na2Cl", "NaCl2"], a: "NaCl" },
                { q: "En un compuesto neutro, la suma de los números de oxidación es:", o: ["1", "-1", "0", "Depende del compuesto"], a: "0" },
                { q: "¿Qué terminación se usa para el elemento más electronegativo en compuestos binarios?", o: ["-ico", "-oso", "-ato", "-uro"], a: "-uro" },
                { q: "La fórmula del sulfuro de hierro(II) es:", o: ["FeS", "Fe2S", "FeS2", "Fe2S3"], a: "FeS" },
                { q: "El número de oxidación del Hidrógeno cuando se combina con un metal es:", o: ["+1", "-1", "+2", "-2"], a: "-1" },
                { q: "¿Cómo se nombra el compuesto KBr?", o: ["Bromato de potasio", "Bromuro de potasio", "Bromito de potasio", "Hipobromito de potasio"], a: "Bromuro de potasio" },
                { q: "La fórmula del óxido de calcio es:", o: ["CaO", "Ca2O", "CaO2", "Ca(OH)2"], a: "CaO" },
                { q: "¿Cuál es el número de oxidación del Aluminio (Al)?", o: ["+1", "+2", "+3", "+4"], a: "+3" },
                { q: "El compuesto PCl5 se nombra:", o: ["Cloruro de fósforo", "Pentacloruro de fósforo", "Cloruro de pentafósforo", "Fosfuro de cloro"], a: "Pentacloruro de fósforo" }
            ]
        },
        {
            title: "Óxidos y Peróxidos",
            summary: `
                <p>Los <strong>óxidos</strong> son combinaciones de un elemento con oxígeno (n.º ox. -2). Los <strong>peróxidos</strong> son un caso especial donde el oxígeno forma el ion peróxido (O₂²⁻), con n.º ox. -1 para cada átomo.</p>
                <p>Para nombrarlos, podemos usar principalmente la nomenclatura Sistemática y la de Stock.</p>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el compuesto Fe₂O₃:</strong></p>
                    <ul>
                        <li><span class="nomenclatura-titulo">Sistemática (prefijos):</span> Leemos los subíndices: trióxido de dihierro.</li>
                        <li><span class="nomenclatura-titulo">Stock:</span> Calculamos el n.º ox. del Fe: (2*X) + (3*-2) = 0 -> X = +3. El nombre es óxido de hierro(III).</li>
                        <li><span class="nomenclatura-titulo">Tradicional:</span> Para el Fe, +2 es "-oso" y +3 es "-ico". Como es +3, sería óxido férr<strong>ico</strong>.</li>
                    </ul>
                </div>
                <div class="ejemplo">
                    <p><strong>2. Formular el peróxido de litio:</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> Identificar iones. Litio (Li) es del grupo 1, su ion es Li⁺. El ion peróxido es O₂²⁻.</li>
                        <li><strong>Paso 2:</strong> Combinar para que la carga sea neutra. Necesitamos dos iones Li⁺ para anular la carga -2 del peróxido.</li>
                        <li><strong>Fórmula:</strong> Li₂O₂. (Recuerda: el O₂ del peróxido no se simplifica).</li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "¿Cuál es el número de oxidación del oxígeno en un peróxido?", o: ["-2", "+2", "-1", "0"], a: "-1" },
                { q: "La fórmula del trióxido de dihierro es:", o: ["Fe3O2", "Fe2O3", "FeO", "Fe3O"], a: "Fe2O3" },
                { q: "El compuesto H₂O₂ es conocido como:", o: ["Óxido de dihidrógeno", "Agua normal", "Agua oxigenada", "Hidróxido de hidrógeno"], a: "Agua oxigenada" },
                { q: "El CO₂ es un ejemplo de:", o: ["Óxido básico", "Óxido ácido", "Peróxido", "Sal"], a: "Óxido ácido" },
                { q: "¿Cómo se nombra el compuesto Li₂O?", o: ["Dióxido de litio", "Óxido de dilitio", "Peróxido de litio", "Óxido de litio"], a: "Óxido de litio" },
                { q: "La fórmula del peróxido de sodio es:", o: ["NaO", "Na2O", "NaO2", "Na2O2"], a: "Na2O2" },
                { q: "El óxido de plomo(IV) tiene la fórmula:", o: ["PbO", "Pb2O", "PbO2", "PbO4"], a: "PbO2" },
                { q: "¿Qué ion caracteriza a los peróxidos?", o: ["O²⁻", "O⁻", "O₂²⁻", "O₂⁻"], a: "O₂²⁻" },
                { q: "El compuesto SO₃ se nombra (nomenclatura de prefijos):", o: ["Óxido de azufre", "Monóxido de azufre", "Trióxido de azufre", "Óxido de azufre(VI)"], a: "Trióxido de azufre" },
                { q: "Un óxido básico se forma con oxígeno y un:", o: ["No metal", "Gas noble", "Metal", "Halógeno"], a: "Metal" }
            ]
        },
        {
            title: "Hidruros e Hidrácidos",
            summary: `
                <p>Los <strong>hidruros metálicos</strong> (H con n.º ox. -1) se nombran con la palabra "hidruro" y el nombre del metal. Si el metal tiene varios n.º de oxidación, se usa Stock.</p>
                <p>Los <strong>hidrácidos</strong> (H con n.º ox. +1 y un no metal de los grupos 16 o 17) tienen una doble nomenclatura: como compuesto binario (cloruro de hidrógeno) y como ácido en disolución (ácido clorhídrico).</p>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el compuesto CoH₃:</strong></p>
                    <ul>
                        <li><span class="nomenclatura-titulo">Sistemática (prefijos):</span> Trihidruro de cobalto.</li>
                        <li><span class="nomenclatura-titulo">Stock:</span> El H en hidruros metálicos es -1. (X) + (3*-1) = 0 -> X = +3. El nombre es hidruro de cobalto(III).</li>
                    </ul>
                </div>
                <div class="ejemplo">
                    <p><strong>2. Nombrar H₂Se:</strong></p>
                    <ul>
                        <li><span class="nomenclatura-titulo">Como compuesto binario:</span> El no metal (Se) con terminación -uro, seguido de "de hidrógeno".<br><strong>Resultado: Seleniuro de hidrógeno.</strong></li>
                        <li><span class="nomenclatura-titulo">Como ácido (en disolución acuosa):</span> Se nombra con la palabra "ácido", la raíz del no metal y la terminación "-hídrico".<br><strong>Resultado: Ácido selenhídrico.</strong></li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "Número de oxidación del hidrógeno en un hidruro metálico:", o: ["+1", "-1", "0", "-2"], a: "-1" },
                { q: "La fórmula del hidruro de calcio es:", o: ["CaH", "CaH2", "Ca2H", "HCa"], a: "CaH2" },
                { q: "El compuesto NH₃ se conoce comúnmente como:", o: ["Nitrato", "Amoniaco", "Hidruro de nitrógeno", "Nitrito"], a: "Amoniaco" },
                { q: "¿Qué se forma cuando el H₂S se disuelve en agua?", o: ["Un óxido", "Una sal", "Un hidrácido", "Un hidróxido"], a: "Un hidrácido" },
                { q: "El nombre del compuesto HBr en estado gaseoso es:", o: ["Ácido bromhídrico", "Bromuro de hidrógeno", "Hidruro de bromo", "Bromato"], a: "Bromuro de hidrógeno" },
                { q: "La fórmula del hidruro de aluminio es:", o: ["AlH", "AlH2", "AlH3", "Al3H"], a: "AlH3" },
                { q: "¿Con qué elementos forma el hidrógeno los hidrácidos?", o: ["Metales", "Gases nobles", "No metales (Grupos 16 y 17)", "Todos los no metales"], a: "No metales (Grupos 16 y 17)" },
                { q: "El nombre del compuesto CH₄ es:", o: ["Carburo", "Hidruro de carbono", "Metano", "Carbonato"], a: "Metano" },
                { q: "¿Cuál es la fórmula del ácido fluorhídrico?", o: ["HF(aq)", "H2F(aq)", "FOH(aq)", "HFO(aq)"], a: "HF(aq)" },
                { q: "El hidruro de litio tiene la fórmula:", o: ["LiH2", "Li2H", "HLi", "LiH"], a: "LiH" }
            ]
        },
        {
            title: "Hidróxidos",
            summary: `
                <p>Los <strong>hidróxidos</strong> M(OH)ₙ se nombran de forma muy parecida a los óxidos, usando las nomenclaturas Sistemática y de Stock.</p>
                <p>El ion hidróxido (OH⁻) se considera una unidad. La Nomenclatura Tradicional (-oso, -ico) también se puede usar, aunque es menos frecuente hoy en día para estos compuestos.</p>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el compuesto Ni(OH)₂:</strong></p>
                    <ul>
                        <li><span class="nomenclatura-titulo">Sistemática (prefijos):</span> Hay dos grupos (OH), por lo que es un dihidróxido. <br><strong>Resultado: Dihidróxido de níquel.</strong></li>
                        <li><span class="nomenclatura-titulo">Stock:</span> El ion (OH) tiene carga -1. Como hay dos, la carga negativa total es -2. El Níquel (Ni) debe tener n.º ox. +2 para compensar. <br><strong>Resultado: Hidróxido de níquel(II).</strong></li>
                         <li><span class="nomenclatura-titulo">Tradicional:</span> Para el Níquel, +2 es "-oso" y +3 es "-ico". Como es +2, sería hidróxido niquel<strong>oso</strong>.</li>
                    </ul>
                </div>
                 <div class="ejemplo">
                    <p><strong>2. Formular el hidróxido de aluminio:</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> El Aluminio (Al) solo tiene un n.º de oxidación: +3. El ion hidróxido es (OH)⁻.</li>
                        <li><strong>Paso 2:</strong> Cruzamos los números. El 3 del aluminio pasa como subíndice al grupo (OH). El 1 del (OH) pasa al Al.</li>
                        <li><strong>Fórmula:</strong> Al(OH)₃.</li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "¿Qué ion caracteriza a los hidróxidos?", o: ["O²⁻", "H⁺", "OH⁻", "H₃O⁺"], a: "OH⁻" },
                { q: "La fórmula del hidróxido de sodio es:", o: ["SoOH", "Na(OH)2", "NaOH", "NaO"], a: "NaOH" },
                { q: "¿Cómo se nombra el compuesto Fe(OH)₂?", o: ["Hidróxido de hierro", "Dihidróxido de hierro", "Hidróxido de hierro(II)", "Hidróxido de hierro(III)"], a: "Hidróxido de hierro(II)" },
                { q: "La fórmula del hidróxido de aluminio es:", o: ["AlOH", "Al(OH)2", "Al(OH)3", "Al2(OH)3"], a: "Al(OH)3" },
                { q: "Los hidróxidos también son conocidos como:", o: ["Ácidos", "Sales", "Bases", "Óxidos"], a: "Bases" },
                { q: "¿Cuál es la carga del ion hidróxido (OH)?", o: ["-2", "+1", "0", "-1"], a: "-1" },
                { q: "La fórmula del hidróxido de magnesio es:", o: ["MgOH", "Mg2OH", "Mg(OH)2", "MgO"], a: "Mg(OH)2" },
                { q: "El compuesto CuOH se nombra:", o: ["Hidróxido de cobre", "Hidróxido de cobre(I)", "Hidróxido cúprico", "Hidróxido de cobre(II)"], a: "Hidróxido de cobre(I)" },
                { q: "Para formar el hidróxido de plomo(IV), la fórmula es:", o: ["Pb(OH)4", "PbOH4", "Pb4OH", "PbO2"], a: "Pb(OH)4" },
                { q: "¿Qué tipo de elemento se combina con el ion OH⁻ para formar un hidróxido?", o: ["Un no metal", "Un gas noble", "Un catión metálico", "Un halógeno"], a: "Un catión metálico" }
            ]
        },
        {
            title: "Oxoácidos",
            summary: `
                <p>Para los <strong>oxoácidos</strong> (H + No Metal + O), la <strong>Nomenclatura Tradicional</strong> es la reina. Es la que se usa de forma casi universal y la que debes dominar. Se basa en un sistema de prefijos y sufijos que dependen del número de oxidación del átomo no metálico central.</p>
                <p>Para un elemento con 4 posibles números de oxidación (como el Cloro: +1, +3, +5, +7):</p>
                <ul>
                    <li>+1: Ácido <strong>hipo</strong>clor<strong>oso</strong> (HClO)</li>
                    <li>+3: Ácido clor<strong>oso</strong> (HClO₂)</li>
                    <li>+5: Ácido clór<strong>ico</strong> (HClO₃)</li>
                    <li>+7: Ácido <strong>per</strong>clór<strong>ico</strong> (HClO₄)</li>
                </ul>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el ácido H₂SO₃:</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> Calcular el n.º ox. del Azufre (S). H es +1, O es -2. (2*+1) + X + (3*-2) = 0 -> 2 + X - 6 = 0 -> X = +4.</li>
                        <li><strong>Paso 2:</strong> El azufre tiene dos n.º ox. para ácidos: +4 y +6.</li>
                        <li><strong>Paso 3:</strong> Según la nomenclatura tradicional, al menor (+4) le corresponde el sufijo "-oso" y al mayor (+6) el sufijo "-ico".</li>
                        <li><strong>Resultado:</strong> Ácido sulfur<strong>oso</strong>.</li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "¿Qué tres elementos forman un oxoácido?", o: ["Metal, No Metal, Oxígeno", "Hidrógeno, No Metal, Oxígeno", "Hidrógeno, Metal, Oxígeno", "Sodio, Cloro, Oxígeno"], a: "Hidrógeno, No Metal, Oxígeno" },
                { q: "La fórmula del ácido nítrico es:", o: ["HNO2", "HNO3", "H2NO3", "HN"], a: "HNO3" },
                { q: "En el ácido sulfúrico (H₂SO₄), ¿cuál es el número de oxidación del azufre?", o: ["+2", "+4", "+6", "-2"], a: "+6" },
                { q: "El ácido con la terminación -oso tiene un estado de oxidación...", o: ["Mayor que el -ico", "Menor que el -ico", "Igual que el -ico", "Siempre +1"], a: "Menor que el -ico" },
                { q: "La fórmula del ácido carbónico es:", o: ["H2CO3", "HCO3", "H2CO2", "H3CO3"], a: "H2CO3" },
                { q: "¿Cómo se nombra el compuesto HClO₄?", o: ["Ácido clórico", "Ácido hipocloroso", "Ácido perclórico", "Ácido cloroso"], a: "Ácido perclórico" },
                { q: "El ácido fosfórico tiene la fórmula:", o: ["H3PO3", "H2PO4", "HPO3", "H3PO4"], a: "H3PO4" },
                { q: "El prefijo 'hipo-' en un ácido como el hipocloroso (HClO) indica:", o: ["El mayor estado de oxidación", "Un estado de oxidación intermedio", "El menor estado de oxidación", "Que no tiene oxígeno"], a: "El menor estado de oxidación" },
                { q: "¿Cuál es el nombre de H₂CrO₄?", o: ["Ácido crómico", "Ácido cromoso", "Ácido percrómico", "Ácido de cromo"], a: "Ácido crómico" },
                { q: "En el ácido nitroso (HNO₂), el número de oxidación del nitrógeno es:", o: ["+1", "+3", "+5", "-3"], a: "+3" }
            ]
        },
        {
            title: "Sales Ternarias (Oxosales)",
            summary: `
                <p>Las <strong>oxosales</strong> provienen de sustituir los H⁺ de un oxoácido por un catión metálico. Su nomenclatura depende directamente de la tradicional de los ácidos.</p>
                <p>La regla de oro para nombrar el anión (la parte que viene del ácido) es:</p>
                <ul>
                    <li>Si el nombre del ácido acaba en <strong>-ico</strong>, el de la sal acaba en <strong>-ato</strong>.</li>
                    <li>Si el nombre del ácido acaba en <strong>-oso</strong>, el de la sal acaba en <strong>-ito</strong>.</li>
                </ul>
                <p>Luego se añade el nombre del metal, usando Stock si es necesario.</p>
                <style>.ejemplo { background-color: #eef; padding: 15px; border-radius: 5px; margin-top: 15px; } .ejemplo p { margin:0; } .nomenclatura-titulo {font-weight: bold; color: #005a9e;}</style>
                <h4>Ejercicios Resueltos:</h4>
                <div class="ejemplo">
                    <p><strong>1. Nombrar el compuesto Cu(NO₂)₂:</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> Identificar el anión. NO₂⁻ viene del ácido nitr<strong>oso</strong> (HNO₂). Por tanto, el anión es el nitr<strong>ito</strong>.</li>
                        <li><strong>Paso 2:</strong> Determinar el n.º ox. del metal (Cu). El ion nitrito (NO₂) tiene carga -1. Como hay dos, la carga negativa total es -2. El Cobre (Cu) debe tener n.º ox. +2.</li>
                        <li><strong>Paso 3:</strong> Nombrar la sal. Como el cobre tiene +1 y +2, usamos Stock.</li>
                        <li><strong>Resultado:</strong> Nitrito de cobre(II).</li>
                    </ul>
                </div>
                 <div class="ejemplo">
                    <p><strong>2. Formular el perclorato de potasio:</strong></p>
                    <ul>
                        <li><strong>Paso 1:</strong> Identificar los iones. Potasio (K) es K⁺. El anión "perclor<strong>ato</strong>" viene del ácido <strong>per</strong>clór<strong>ico</strong> (HClO₄). Al perder su H⁺, el ion es ClO₄⁻.</li>
                        <li><strong>Paso 2:</strong> Combinar los iones. Una carga +1 y una -1 se anulan.</li>
                        <li><strong>Fórmula:</strong> KClO₄.</li>
                    </ul>
                </div>
            `,
            questions: [
                { q: "Una oxosal se forma a partir de un...", o: ["Hidrácido y un metal", "Oxoácido y un metal", "Óxido y un no metal", "Hidruro y un no metal"], a: "Oxoácido y un metal" },
                { q: "La sal derivada del ácido nítrico (HNO₃) se llama:", o: ["Nitrito", "Nitrato", "Nitruro", "Hiponitrito"], a: "Nitrato" },
                { q: "La fórmula del sulfato de calcio es:", o: ["CaS", "CaSO3", "CaSO4", "Ca(SO4)2"], a: "CaSO4" },
                { q: "El compuesto Fe(ClO₃)₃ se nombra:", o: ["Clorito de hierro(III)", "Clorato de hierro(III)", "Perclorato de hierro", "Clorato de hierro"], a: "Clorato de hierro(III)" },
                { q: "La terminación '-ito' en una sal corresponde a un ácido que terminaba en...", o: ["-hídrico", "-ico", "-oso", "-ato"], a: "-oso" },
                { q: "La fórmula del carbonato de sodio es:", o: ["NaCO3", "Na2CO3", "Na(CO3)2", "NaC"], a: "Na2CO3" },
                { q: "¿Cómo se nombra el compuesto KMnO₄?", o: ["Manganato de potasio", "Permanganato de potasio", "Manganito de potasio", "Óxido de potasio y manganeso"], a: "Permanganato de potasio" },
                { q: "El ion nitrito tiene la fórmula:", o: ["NO₃⁻", "NO₂⁻", "N³⁻", "NO⁻"], a: "NO₂⁻" },
                { q: "La fórmula del fosfato de plata es:", o: ["Ag3PO4", "AgPO4", "Ag2PO4", "Ag(PO4)3"], a: "Ag3PO4" },
                { q: "El compuesto Li₂SO₃ es el:", o: ["Sulfato de litio", "Sulfito de litio", "Sulfuro de litio", "Hiposulfito de litio"], a: "Sulfito de litio" }
            ]
        }
    ];

    // --- REFERENCIAS A ELEMENTOS DEL DOM ---
    const moduleTitle = document.getElementById('module-title');
    const moduleSummary = document.getElementById('module-summary');
    const quizContainer = document.getElementById('quiz-container');
    const quizQuestions = document.getElementById('quiz-questions');
    const quizResults = document.getElementById('quiz-results');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const submitQuizBtn = document.getElementById('submit-quiz-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    // --- ESTADO DE LA APLICACIÓN ---
    let currentModuleIndex = 0;
    let currentQuizQuestions = [];

    // --- FUNCIONES ---

    function loadModule(index) {
        const module = courseData[index];
        moduleTitle.textContent = module.title;
        moduleSummary.innerHTML = module.summary;

        // Resetea la vista del quiz
        quizContainer.classList.add('hidden');
        startQuizBtn.classList.remove('hidden');
        quizResults.innerHTML = '';
        quizQuestions.innerHTML = '';

        updateNavigation();
        updateProgressBar();
    }

    function updateNavigation() {
        prevBtn.disabled = currentModuleIndex === 0;
        nextBtn.disabled = currentModuleIndex === courseData.length - 1;
    }

    function updateProgressBar() {
        const progress = ((currentModuleIndex + 1) / courseData.length) * 100;
        progressBar.style.width = `${progress}%`;
        progressText.textContent = `Progreso: ${Math.round(progress)}%`;
    }

    function startQuiz() {
        quizContainer.classList.remove('hidden');
        startQuizBtn.classList.add('hidden');
        quizResults.innerHTML = '';

        const moduleQuestions = courseData[currentModuleIndex].questions;
        // Barajar y seleccionar 8 preguntas
        currentQuizQuestions = moduleQuestions.sort(() => 0.5 - Math.random()).slice(0, 8);

        displayQuestions();
    }

    function displayQuestions() {
        quizQuestions.innerHTML = '';
        currentQuizQuestions.forEach((q, index) => {
            const questionBlock = document.createElement('div');
            questionBlock.className = 'question-block';

            const questionText = document.createElement('p');
            questionText.textContent = `${index + 1}. ${q.q}`;
            questionBlock.appendChild(questionText);

            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'options';

            // Barajar opciones
            const shuffledOptions = [...q.o].sort(() => 0.5 - Math.random());

            shuffledOptions.forEach(option => {
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `question-${index}`;
                input.value = option;
                label.appendChild(input);
                label.appendChild(document.createTextNode(option));
                optionsDiv.appendChild(label);
            });

            questionBlock.appendChild(optionsDiv);
            quizQuestions.appendChild(questionBlock);
        });
    }

    function submitQuiz() {
        let score = 0;
        const questionBlocks = quizQuestions.querySelectorAll('.question-block');

        questionBlocks.forEach((block, index) => {
            const selected = block.querySelector('input:checked');
            const correctAnswer = currentQuizQuestions[index].a;
            const questionText = block.querySelector('p');

            if (selected) {
                if (selected.value === correctAnswer) {
                    score++;
                    questionText.innerHTML += ' <span class="correct"> (Correcto)</span>';
                } else {
                    questionText.innerHTML += ` <span class="incorrect"> (Incorrecto, la respuesta era ${correctAnswer})</span>`;
                }
            } else {
                 questionText.innerHTML += ` <span class="incorrect"> (Sin responder, la respuesta era ${correctAnswer})</span>`;
            }
        });

        quizResults.innerHTML = `Has acertado ${score} de ${currentQuizQuestions.length} preguntas.`;
        submitQuizBtn.classList.add('hidden'); // Ocultar después de corregir
    }

    // --- EVENT LISTENERS ---
    nextBtn.addEventListener('click', () => {
        if (currentModuleIndex < courseData.length - 1) {
            currentModuleIndex++;
            loadModule(currentModuleIndex);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentModuleIndex > 0) {
            currentModuleIndex--;
            loadModule(currentModuleIndex);
        }
    });

    startQuizBtn.addEventListener('click', startQuiz);
    submitQuizBtn.addEventListener('click', submitQuiz);

    // --- INICIALIZACIÓN ---
    loadModule(currentModuleIndex);
});
