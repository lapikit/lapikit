import type { SelectItem, SelectOption, SelectValue } from './select.types';

export interface ListOption extends SelectOption {
	index: number;
}

export interface ListGroup {
	label?: string;
	options: ListOption[];
}

const collator = new Intl.Collator(undefined, { sensitivity: 'base' });

export function toGroups(items: SelectItem[]): ListGroup[] {
	const groups: ListGroup[] = [];
	let index = 0;

	const toOption = (item: SelectOption | string, groupDisabled = false): ListOption => {
		const option = typeof item === 'string' ? { value: item, label: item } : item;
		return { ...option, disabled: groupDisabled || option.disabled, index: index++ };
	};

	for (const item of items) {
		if (typeof item === 'object' && 'options' in item) {
			groups.push({
				label: item.label,
				options: item.options.map((option) => toOption(option, item.disabled))
			});
			continue;
		}

		const last = groups.at(-1);
		if (last && last.label === undefined) last.options.push(toOption(item));
		else groups.push({ options: [toOption(item)] });
	}

	return groups;
}

export function toValues(value: SelectValue | SelectValue[] | null | undefined): SelectValue[] {
	if (value == null) return [];
	return Array.isArray(value) ? [...new Set(value)] : [value];
}

export function sortValues(values: SelectValue[], options: SelectOption[]) {
	const known = options.map(({ value }) => value);

	return [
		...values.filter((value) => !known.includes(value)),
		...known.filter((value) => values.includes(value))
	];
}

export function toggleValue(values: SelectValue[], value: SelectValue) {
	return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

export function findEnabled(options: ListOption[], from: number, step: 1 | -1) {
	for (let index = from; index >= 0 && index < options.length; index += step) {
		if (!options[index].disabled) return index;
	}
	return -1;
}

export function findByText(options: ListOption[], text: string, active: number) {
	const repeated = [...text].every((letter) => letter === text[0]);
	const search = repeated ? text[0] : text;
	const start = Math.max(active, 0) + (repeated ? 1 : 0);
	const ordered = [...options.slice(start), ...options.slice(0, start)];
	const match = ordered.find(
		({ label, disabled }) =>
			!disabled && collator.compare(label.slice(0, search.length), search) === 0
	);
	return match?.index ?? -1;
}
