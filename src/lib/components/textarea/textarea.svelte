<script lang="ts">
	import Field from '../field/field.svelte';
	import type { TextareaProps } from './textarea.types.ts';

	let {
		ref = $bindable(),
		value = $bindable(),
		rows = 3,
		maxRows,
		autosize = false,
		resize = 'vertical',
		maxlength,
		counter = false,
		class: className,
		style: styleAttr,
		's-class': sClass,
		's-style': sStyle,
		id,
		variant,
		size,
		density,
		rounded,
		color,
		elevation,
		label,
		disabled = false,
		readonly = false,
		error = false,
		errorMessage,
		message,
		messagePrefix,
		messageSuffix,
		persistentMessage,
		clearable,
		clearLabel,
		persistentClear,
		prefix,
		suffix,
		prepend,
		append,
		prependInner,
		appendInner,
		...rest
	}: TextareaProps = $props();

	let textareaRef = $state<HTMLTextAreaElement | null>(null);
	let length = $derived(value?.length ?? 0);

	function clear() {
		value = '';
		textareaRef?.focus();
	}
</script>

<Field
	bind:ref
	class={['kit-textarea', className]}
	style={styleAttr}
	s-class={sClass}
	s-style={sStyle}
	id={id ?? undefined}
	{variant}
	{size}
	{density}
	{rounded}
	{color}
	{elevation}
	{label}
	{disabled}
	{readonly}
	{error}
	{errorMessage}
	{message}
	{messagePrefix}
	{messageSuffix}
	{persistentMessage}
	{clearable}
	{clearLabel}
	{persistentClear}
	{prefix}
	{suffix}
	{prepend}
	{append}
	{prependInner}
	{appendInner}
	dirty={length > 0}
	counter={counter ? `${length}${maxlength ? `/${maxlength}` : ''}` : undefined}
	onclear={clear}
	data-multiline={true}
	data-autosize={autosize}
	data-resize={resize}
>
	{#snippet children(control)}
		<textarea
			{...rest}
			{...control}
			bind:this={textareaRef}
			bind:value
			class="kit-textarea__input"
			style:--kit-textarea-rows={rows}
			style:--kit-textarea-max-rows={maxRows}
			{rows}
			{maxlength}
		></textarea>
	{/snippet}
</Field>

<style>
	.kit-textarea__input {
		--kit-textarea-padding: max(0px, (var(--kit-field-height) - 1lh) / 2);

		appearance: none;
		flex: 1 1 auto;
		align-self: stretch;
		box-sizing: border-box;
		width: 100%;
		min-width: 0;
		min-height: var(--kit-field-height);
		margin: 0;
		padding: var(--kit-textarea-padding) 0;
		border: 0;
		outline: none;
		background: transparent;
		box-shadow: none;
		color: inherit;
		font: inherit;
		line-height: 1.5;
		resize: none;
	}

	.kit-textarea__input[readonly] {
		cursor: default;
	}

	@supports (field-sizing: content) {
		:global(.kit-textarea[data-autosize='true']) {
			--kit-field-resize: none;
		}

		:global(.kit-textarea[data-autosize='true']) .kit-textarea__input {
			field-sizing: content;
			min-height: calc(var(--kit-textarea-rows) * 1lh + var(--kit-textarea-padding) * 2);
			max-height: calc(var(--kit-textarea-max-rows) * 1lh + var(--kit-textarea-padding) * 2);
		}
	}
</style>
