# Resumen de las diapositivas analizadas

Se analizaron 16 archivos PDF y 303 diapositivas. La mayoría de los archivos estaban compuestos por imágenes, por lo que se renderizaron todas las páginas, se aplicó OCR en portugués e inglés y se revisaron visualmente mediante hojas de contacto. Las fórmulas y diagramas usados en las preguntas se contrastaron con las páginas renderizadas.

| Fuente | Páginas | Contenido principal | Preguntas |
| --- | ---: | --- | ---: |
| aula02 | 10 | Revisión de conversión electromecánica, estructura rotativa, máquinas CC y síncronas | 5 |
| aula03 | 23 | Conmutador, tensión y torque de máquinas CC, devanados de armadura, curva de magnetización | 6 |
| aula04 | 26 | Clasificación CC, generadores independiente y shunt, reacción de armadura y regulación | 6 |
| aula05 | 16 | Generadores compuesto y serie, compensación de tensión, conmutación e interpoles | 5 |
| aula06 | 14 | Motor CC, pérdidas, rendimiento, excitación independiente/shunt y control de velocidad | 5 |
| aula07 | 14 | Motor serie y compuesto, torque de partida, reóstato y protección contra pérdida de campo | 5 |
| aula08 | 12 | Ward-Leonard, convertidores electrónicos, lazos de control y métodos de frenado | 5 |
| aula09 | 22 | Ecuaciones dinámicas de campo, armadura y mecánica; modelos y respuestas transitorias | 5 |
| aula10 | 19 | Ejercicios y revisión integrada de generadores, motores, partida, pérdidas y control CC | 5 |
| aula11 | 45 | Fundamentos síncronos, rotores, campo girante, tensión inducida, sincronización y partida | 6 |
| aula12 | 14 | Circuito equivalente, ensayos en vacío/cortocircuito, reactancia y diagramas fasoriales | 5 |
| aula13 | 15 | Ángulo y potencia, factor de potencia, polos salientes, ejes d-q y ensayo de deslizamiento | 5 |
| aula14 | 17 | Diagrama de capacidad, límites térmicos y de estabilidad, excitación y curvas V | 5 |
| aula15 | 14 | Operación aislada/paralela, regulación P-Q, droop, reparto de carga y rendimiento | 6 |
| aula16 | 9 | Control de velocidad, frenado regenerativo, motor lineal, imanes y reluctancia | 5 |
| aula17 | 33 | Modelos dq0, cortocircuitos, reactancias transitorias y estabilidad permanente/transitoria | 6 |
| general | — | Cultura general y relaciones fundamentales de máquinas eléctricas | 15 |

## Fórmulas y relaciones centrales verificadas

- Máquina CC: `Ea = Ka·Φ·ωm` y `T = Ka·Φ·Ia`.
- Velocidad de motor CC shunt/independiente: depende de `Vt`, `Ra`, `Ia` y el flujo `Φ`.
- Velocidad síncrona: `ns = 120f/p` en rpm.
- Tensión inducida síncrona por fase: `Erms = 4,44·f·Nph·Φp·kp·kw`.
- Generador síncrono cilíndrico, despreciando `Ra`: `P = (3VtEf/Xs)·senδ`.
- Circuito equivalente del generador: `Ef = Vt + (Ra + jXs)Ia`.
- Reactancia síncrona: `Xs = √(Zs² − Ra²)`.
- Potencia mecánica: `P = T·ω`.

El banco completo y sus fuentes están en `src/data/questions.json`.
