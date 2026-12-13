<script lang="ts">
	import { useComponentAttrs } from '#lib/utils';
	import { ripple } from '#lib/animations';
	import type { RadioProps } from './radio.types.ts';

	let {
		ref = $bindable(),
		group = $bindable(),
		value,
		checked = false,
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
		color,
		disabled = false,
		readonly = false,
		error = false,
		errorMessage,
		message,
		noRipple = false,
		onclick,
		...rest
	}: RadioProps = $props();

	const generatedId = $props.id();

	let isChecked = $derived(group == null ? checked : group === value);

	let attrs = $derived(
		useComponentAttrs(
			'kit-radio',
			{ className, sClass, styleAttr, sStyle, color, active: isChecked },
			rest
		)
	);

	let inputId = $derived(id || generatedId);
	let messageValue = $derived(error ? errorMessage || message : message);
	let messageId = $derived(messageValue ? `${inputId}-message` : undefined);
	let isLocked = $derived(disabled || readonly);

	const selection = {
		get value() {
			return isChecked ? value : null;
		},
		set value(next) {
			if (next != null) group = next;
			else if (group === value) group = null;
		}
	};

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
	data-disabled={disabled}
	data-readonly={readonly}
	data-error={error}
	data-with-message={!!messageValue}
>
	<label class="kit-radio__wrapper">
		<span
			class="kit-radio__control"
			use:ripple={{ component: 'radio-control', center: true, disabled: noRipple || isLocked }}
		>
			<input
				{...attrs.rest}
				bind:group={selection.value}
				class="kit-radio__input"
				data-ripple-host
				type="radio"
				id={inputId}
				{value}
				defaultChecked={checked}
				{disabled}
				aria-describedby={messageId}
				onclick={handleClick}
			/>
		</span>

		{#if children || label}
			<span class="kit-radio__label">
				{#if children}
					{@render children()}
				{:else}
					{label}
				{/if}
			</span>
		{/if}
	</label>

	{#if messageValue}
		<div class="kit-radio__message" id={messageId}>{messageValue}</div>
	{/if}
</div>

<style lang="scss">
	@use './radio';
</style>
