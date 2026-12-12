import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
import type { ColorProps, DensityType, KitBaseProps, SizeType } from '#lib/@types';

type RadioOwnedAttributes =
	| 'type'
	| 'name'
	| 'value'
	| 'checked'
	| 'size'
	| 'readonly'
	| 'color'
	| 'bind:group';

export type RadioVariant = 'filled' | 'tonal';

export type RadioValue = string | number | boolean;

export interface RadioProps
	extends
		KitBaseProps,
		Omit<HTMLInputAttributes, RadioOwnedAttributes | 'class' | 'style' | 'children'> {
	ref?: HTMLElement | null;
	name: string;
	value: RadioValue;
	group?: RadioValue | null;
	checked?: boolean;
	label?: string;
	variant?: RadioVariant;
	size?: SizeType;
	density?: DensityType;
	color?: ColorProps;
	disabled?: boolean;
	readonly?: boolean;
	error?: boolean;
	errorMessage?: string;
	message?: string;
	noRipple?: boolean;
	children?: Snippet;
}
