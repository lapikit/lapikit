<script lang="ts">
	import { useComponentAttrs } from '#lib/utils';
	import { ripple } from '#lib/animations';
	import type { CheckboxProps } from './checkbox.types.ts';

	let {
		ref = $bindable(),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		children,
		class: className,
		style: styleAttr,
		's-class': sClass,
		's-style': sStyle,
		id,
		label,
		variant = 'filled',
		size = 'md',
		density = 'default',
		rounded = 'xs',
		color,
		disabled = false,
		readonly = false,
		error = false,
		errorMessage,
		message,
		noRipple = false,
		onclick,
		...rest
	}: CheckboxProps = $props();

	const generatedId = $props.id();

	let attrs = $derived(
		useComponentAttrs(
			'kit-checkbox',
			{ className, sClass, styleAttr, sStyle, color, active: checked || indeterminate },
			rest
		)
	);

	let inputId = $derived(id || generatedId);
	let messageValue = $derived(error ? errorMessage || message : message);
	let messageId = $derived(messageValue ? `${inputId}-message` : undefined);
	let isLocked = $derived(disabled || readonly);

	function handleClick(event: MouseEvent & { currentTarget: EventTarget & HTMLInputElement }) {
		if (readonly) {
			event.preventDefault();
			return;
		}
		onclick?.(event);
	}
</script>

<div
	bind:this={ref}
	class={attrs.class}
	style={attrs.style}
	data-variant={variant}
	data-size={size}
	data-density={density}
	data-rounded={rounded}
	data-disabled={disabled}
	data-readonly={readonly}
	data-error={error}
	data-with-message={!!messageValue}
>
	<label class="kit-checkbox__wrapper">
		<span
			class="kit-checkbox__control"
			use:ripple={{ component: 'checkbox-control', center: true, disabled: noRipple || isLocked }}
		>
			<input
				{...attrs.rest}
				bind:checked
				bind:indeterminate
				class="kit-checkbox__input"
				data-ripple-host
				type="checkbox"
				id={inputId}
				{disabled}
				aria-readonly={readonly || undefined}
				aria-invalid={error || undefined}
				aria-describedby={messageId}
				onclick={handleClick}
			/>
			<svg class="kit-checkbox__icon" viewBox="0 0 24 24" aria-hidden="true">
				<path class="kit-checkbox__check" d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"></path>
				<path class="kit-checkbox__dash" d="M6 12h12" pathLength="1"></path>
			</svg>
		</span>

		{#if children || label}
			<span class="kit-checkbox__label">
				{#if children}
					{@render children()}
				{:else}
					{label}
				{/if}
			</span>
		{/if}
	</label>

	{#if messageValue}
		<div class="kit-checkbox__message" id={messageId}>{messageValue}</div>
	{/if}
</div>

<style lang="scss">
	@use './checkbox';
</style>
