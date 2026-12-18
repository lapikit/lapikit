import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
import type { KitBaseProps } from '#lib/@types';
import type { FieldBaseProps } from '../field/field.types';

export type SelectValue = string | number | boolean;

export interface SelectOption {
	value: SelectValue;
	label: string;
	disabled?: boolean;
}

export interface SelectGroup {
	label: string;
	options: (SelectOption | string)[];
	disabled?: boolean;
}

export type SelectItem = SelectOption | SelectGroup | string;

export interface SelectOptionState {
	selected: boolean;
	active: boolean;
}

type SelectOwnedAttributes =
	| keyof FieldBaseProps
	| 'value'
	| 'type'
	| 'class'
	| 'style'
	| 'children'
	| 'onchange';

export interface SelectProps
	extends
		Omit<FieldBaseProps, 'suffix'>,
		KitBaseProps,
		Omit<HTMLButtonAttributes, SelectOwnedAttributes> {
	ref?: HTMLElement | null;
	open?: boolean;
	options?: SelectItem[];
	value?: SelectValue | SelectValue[] | null;
	multiple?: boolean;
	placeholder?: string;
	emptyLabel?: string;
	required?: boolean;
	option?: Snippet<[SelectOption, SelectOptionState]>;
	onchange?: (value: SelectValue | SelectValue[] | null) => void;
}
