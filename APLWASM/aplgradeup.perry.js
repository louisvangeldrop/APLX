// aplgradeup.ts

export function gradeUp(arr: number[]): number[] {
	const indices: number[] = [];
	for (let i = 0; i < arr.length; i++) {
		indices.push(i);
	}
	// Eenvoudige in-place sort (Perry's compiler vertaalt dit efficiënt)
	indices.sort((a, b) => arr[a] - arr[b]);
	return indices;
}

export function indexGenerator(alpha: number): number[] {
	const result: number[] = [];
	for (let i = 0; i < alpha; i++) {
		result.push(i);
	}
	return result;
}

export function deal(m: number, n: number): number[] {
	if (m > n) throw new Error("m cannot be greater than n");
	if (m < 0 || n < 0) throw new Error("m and n must be non-negative");

	const pool: number[] = [];
	for (let i = 0; i < n; i++) {
		pool.push(i + 1);
	}

	for (let i = 0; i < m; i++) {
		const j = i + Math.floor(Math.random() * (n - i));
		const temp = pool[i];
		pool[i] = pool[j];
		pool[j] = temp;
	}

	return pool.slice(0, m);
}
