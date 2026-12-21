import type { HTMLTextareaAttributes } from 'svelte/elements';
import type { KitBaseProps } from '#lib/@types';
import type { FieldBaseProps } from '../field/field.types';

type FieldOwnedAttributes = keyof FieldBaseProps | 'value' | 'rows' | 'cols';

export type TextareaResize = 'none' | 'vertical';

export interface TextareaProps
	extends
		FieldBaseProps,
		KitBaseProps,
		Omit<HTMLTextareaAttributes, FieldOwnedAttributes | 'class' | 'style' | 'children'> {
	ref?: HTMLElement | null;
	value?: string;
	rows?: number;
	maxRows?: number;
	autosize?: boolean;
	resize?: TextareaResize;
	counter?: boolean;
}
