// aplgradeup.ts

// Maak de variabele nullable en initialiseer deze op null
let currentArr: Int32Array | null = null;

// Losse vergelijkingsfunctie voor het sorteren van de indices
function compareIndices(a: i32, b: i32): i32 {
  // Gebruik de non-null assertion operator (!) om aan de compiler 
  // te bewijzen dat currentArr op dit punt gevuld is
  return unchecked(currentArr![a] - currentArr![b]);
}

export function gradeUp(arr: Int32Array): Int32Array {
  const indices = new Int32Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    indices[i] = i;
  }

  // Koppel de binnenkomende array aan de globale variabele voor de sorteerfunctie
  currentArr = arr;

  // Sorteer de indices met de losse callback-functie (zonder closure)
  indices.sort(compareIndices);
  
  // Ruim de globale referentie netjes op na het sorteren (goed voor de GC)
  currentArr = null;
  
  return indices;
}

export function indexGenerator(alpha: i32): Int32Array {
  const result = new Int32Array(alpha);
  for (let i = 0; i < alpha; i++) {
    result[i] = i;
  }
  return result;
}

export function deal(m: i32, n: i32): Int32Array {
  if (m > n) throw new Error("m cannot be greater than n");
  if (m < 0 || n < 0) throw new Error("m and n must be non-negative");

  const pool = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    pool[i] = i + 1;
  }

  // Fisher-Yates shuffle
  for (let i = 0; i < m; i++) {
    // Math.random() geeft een f64, we casten dit naar een i32 floor
    const j = i + i32(Math.random() * f64(n - i));
    const temp = pool[i];
    pool[i] = pool[j];
    pool[j] = temp;
  }

  // Handmatige slice voor microcontrollers (efficiënter qua geheugen)
  const result = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    result[i] = pool[i];
  }
  return result;
}
