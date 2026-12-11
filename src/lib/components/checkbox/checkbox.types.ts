import type { Snippet } from 'svelte';
import type { HTMLInputAttributes } from 'svelte/elements';
import type { ColorProps, DensityType, KitBaseProps, RoundedType, SizeType } from '#lib/@types';

type CheckboxOwnedAttributes = 'type' | 'checked' | 'indeterminate' | 'size' | 'readonly' | 'color';

export type CheckboxVariant = 'filled' | 'tonal';

export interface CheckboxProps
	extends
		KitBaseProps,
		Omit<HTMLInputAttributes, CheckboxOwnedAttributes | 'class' | 'style' | 'children'> {
	ref?: HTMLElement | null;
	checked?: boolean;
	indeterminate?: boolean;
	label?: string;
	variant?: CheckboxVariant;
	size?: SizeType;
	density?: DensityType;
	rounded?: RoundedType | 'full';
	color?: ColorProps;
	disabled?: boolean;
	readonly?: boolean;
	error?: boolean;
	errorMessage?: string;
	message?: string;
	noRipple?: boolean;
	children?: Snippet;
}
