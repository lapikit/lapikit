<script lang="ts">
	import {
		lockScroll,
		splitAriaAttrs,
		unlockScroll,
		useComponentAttrs,
		elevationAttrs
	} from '#lib/utils';
	import type { DialogProps } from './dialog.types.ts';

	let {
		ref = $bindable(),
		children = undefined,
		class: className,
		style: styleAttr,
		's-class': sClass,
		's-style': sStyle,
		open = $bindable(false),
		persistent = false,
		size = 'md',
		position = 'center',
		density = 'default',
		rounded = 'md',
		classContent,
		color,
		elevation = '2',
		space,
		...rest
	}: DialogProps = $props();

	let attrs = $derived(
		useComponentAttrs(
			'kit-dialog',
			{
				className,
				sClass,
				styleAttr,
				sStyle: space ? { '--kit-dialog-space': space, ...sStyle } : sStyle,
				color
			},
			rest
		)
	);
	let elevationAttributes = $derived(elevationAttrs(elevation));
	let split = $derived(splitAriaAttrs(attrs.rest));

	$effect(() => {
		if (!ref) return;

		if (open && !ref.open) {
			ref.showModal();
		}

		if (!open && ref.open) {
			ref.close();
		}
	});

	$effect(() => {
		if (!open) return;
		lockScroll();
		return unlockScroll;
	});

	function handleClose() {
		if (!persistent) {
			open = false;
			return;
		}

		if (ref && !ref.open && open) {
			ref.showModal();
		}
	}

	function handleCancel(event: Event) {
		if (persistent) {
			event.preventDefault();
			return;
		}

		open = false;
	}

	let pressedOnBackdrop = false;

	function handleBackdropPointerdown(event: PointerEvent) {
		pressedOnBackdrop = event.target === ref;
	}

	function handleBackdropClick(event: MouseEvent) {
		const startedOnBackdrop = pressedOnBackdrop;
		pressedOnBackdrop = false;

		if (event.target !== ref || !startedOnBackdrop || persistent) return;
		open = false;
	}
</script>

<dialog
	bind:this={ref}
	class={attrs.class}
	style={attrs.style}
	data-size={size}
	data-position={position}
	data-persistent={persistent}
	data-density={density}
	data-rounded={rounded}
	{...split.aria}
	onclose={handleClose}
	oncancel={handleCancel}
	onpointerdown={handleBackdropPointerdown}
	onclick={handleBackdropClick}
>
	<div
		{...split.others}
		class={['kit-dialog__content', classContent]}
		{...elevationAttributes}
		onclick={(event: MouseEvent) => event.stopPropagation()}
	>
		{@render children?.()}
	</div>
</dialog>

<style lang="scss">
	@use './dialog';
</style>
