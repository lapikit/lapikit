import type { HTMLInputAttributes } from 'svelte/elements';
import type { KitBaseProps } from '#lib/@types';
import type { FieldBaseProps } from '../field/field.types';

export type FileInputRejectReason = 'type' | 'size';

export interface FileInputRejection {
	file: File;
	reason: FileInputRejectReason;
}

type FileInputOwnedAttributes =
	| keyof FieldBaseProps
	| 'files'
	| 'size'
	| 'type'
	| 'value'
	| 'class'
	| 'style'
	| 'children';

export interface FileInputProps
	extends
		Omit<FieldBaseProps, 'readonly' | 'prefix' | 'suffix'>,
		KitBaseProps,
		Omit<HTMLInputAttributes, FileInputOwnedAttributes> {
	ref?: HTMLElement | null;
	files?: File[];
	maxSize?: number;
	dropzone?: boolean;
	placeholder?: string;
	removeLabel?: string;
	onreject?: (rejections: FileInputRejection[]) => void;
}
