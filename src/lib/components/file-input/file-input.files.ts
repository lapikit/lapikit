import type { FileInputRejection } from './file-input.types';

const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'];

export function formatSize(size: number) {
	const exponent = size < 1000 ? 0 : Math.min(Math.floor(Math.log10(size) / 3), units.length - 1);

	return new Intl.NumberFormat(undefined, {
		style: 'unit',
		unit: units[exponent],
		unitDisplay: exponent ? 'short' : 'long',
		maximumFractionDigits: 1
	}).format(size / 1000 ** exponent);
}

export function splitName(name: string) {
	const dot = name.lastIndexOf('.');
	const hasExtension = dot > 0 && name.length - dot <= 8;
	return hasExtension ? [name.slice(0, dot), name.slice(dot)] : [name, ''];
}

function matchesAccept(file: File, accept: string | null | undefined) {
	const tokens = (accept ?? '')
		.split(',')
		.map((token) => token.trim().toLowerCase())
		.filter(Boolean);
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();

	if (!tokens.length) return true;
	return tokens.some((token) => {
		if (token === '*' || token === '*/*') return true;
		if (token.startsWith('.')) return name.endsWith(token);
		if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
		return type === token;
	});
}

export function checkFiles(files: File[], accept: string | null | undefined, maxSize?: number) {
	const accepted: File[] = [];
	const rejected: FileInputRejection[] = [];

	for (const file of files) {
		if (!matchesAccept(file, accept)) rejected.push({ file, reason: 'type' });
		else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: 'size' });
		else accepted.push(file);
	}

	return { accepted, rejected };
}

function isSameFile(a: File, b: File) {
	return (
		a === b ||
		(a.name === b.name &&
			a.size === b.size &&
			a.lastModified === b.lastModified &&
			a.webkitRelativePath === b.webkitRelativePath)
	);
}

export function mergeFiles(current: File[], added: File[]) {
	return added.reduce(
		(files, file) => (files.some((item) => isSameFile(item, file)) ? files : [...files, file]),
		current
	);
}

export function hasSameFiles(list: FileList | null, files: File[]) {
	return list?.length === files.length && files.every((file, index) => list[index] === file);
}
