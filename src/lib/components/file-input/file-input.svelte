<script lang="ts">
	import { tick } from 'svelte';
	import Field from '../field/field.svelte';
	import { checkFiles, formatSize, hasSameFiles, mergeFiles, splitName } from './file-input.files';
	import type { FileInputProps } from './file-input.types.ts';

	let {
		ref = $bindable(),
		files = $bindable(),
		accept,
		multiple = false,
		maxSize,
		dropzone = false,
		placeholder,
		removeLabel = 'Remove',
		onreject,
		onchange,
		ondragenter,
		ondragleave,
		ondragover,
		ondrop,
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
		error = false,
		errorMessage,
		message,
		messagePrefix,
		messageSuffix,
		persistentMessage,
		clearable = false,
		clearLabel,
		persistentClear,
		prepend,
		append,
		prependInner,
		appendInner,
		...rest
	}: FileInputProps = $props();

	let inputRef = $state<HTMLInputElement | null>(null);
	let listRef = $state<HTMLElement | null>(null);
	let dragging = $state(false);
	let current = $derived(files ?? []);
	let invitation = $derived.by(() => {
		if (placeholder) return placeholder;
		if (dropzone) return multiple ? 'Drop files here or browse' : 'Drop a file here or browse';
		return multiple ? 'Choose files' : 'Choose a file';
	});
	let showList = $derived(!!multiple && current.length > 0);
	let single = $derived(multiple ? undefined : current[0]);

	function syncInput() {
		if (!inputRef || hasSameFiles(inputRef.files, current)) return;
		const transfer = new DataTransfer();
		for (const file of current) transfer.items.add(file);
		inputRef.files = transfer.files;
	}

	function add(picked: File[]) {
		const { accepted, rejected } = checkFiles(picked, accept, maxSize);
		if (accepted.length) files = multiple ? mergeFiles(current, accepted) : accepted.slice(0, 1);
		syncInput();
		return { accepted, rejected };
	}

	function notify() {
		inputRef?.dispatchEvent(new Event('input', { bubbles: true }));
		inputRef?.dispatchEvent(new Event('change', { bubbles: true }));
	}

	function replace(next: File[]) {
		files = next;
		syncInput();
		notify();
	}

	function clear() {
		replace([]);
		inputRef?.focus();
	}

	async function remove(index: number) {
		replace(current.filter((_, position) => position !== index));
		await tick();
		const buttons = listRef?.querySelectorAll<HTMLElement>('button');
		(buttons?.[Math.min(index, buttons.length - 1)] ?? inputRef)?.focus();
	}

	function handleChange(event: Event & { currentTarget: HTMLInputElement }) {
		const { rejected } = event.isTrusted
			? add([...(event.currentTarget.files ?? [])])
			: { rejected: [] };
		onchange?.(event);
		if (rejected.length) onreject?.(rejected);
	}

	function handleDrag(event: DragEvent & { currentTarget: HTMLInputElement }) {
		if (event.type === 'dragenter') ondragenter?.(event);
		else ondragover?.(event);
		if (!event.dataTransfer?.types.includes('Files')) return;
		event.preventDefault();
		dragging = true;
	}

	function handleDrop(event: DragEvent & { currentTarget: HTMLInputElement }) {
		ondrop?.(event);
		dragging = false;
		const dropped = [...(event.dataTransfer?.files ?? [])];
		if (event.defaultPrevented || !dropped.length) return;
		event.preventDefault();
		const { accepted, rejected } = add(dropped);
		if (accepted.length) notify();
		if (rejected.length) onreject?.(rejected);
	}

	$effect(syncInput);

	$effect(() => {
		const owner = inputRef?.form;
		if (!owner) return;
		const reset = () => {
			files = [];
		};
		owner.addEventListener('reset', reset);
		return () => owner.removeEventListener('reset', reset);
	});
</script>

{#snippet fileName(file: File)}
	{@const [base, extension] = splitName(file.name)}
	<span class="kit-file-input__name">
		<span class="kit-file-input__base">{base}</span><span>{extension}</span>
	</span>
	<span class="kit-file-input__size">{formatSize(file.size)}</span>
{/snippet}

<Field
	bind:ref
	class={['kit-file-input', className]}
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
	disabled={!!disabled}
	{error}
	{errorMessage}
	{message}
	{messagePrefix}
	{messageSuffix}
	{persistentMessage}
	{clearable}
	{clearLabel}
	{persistentClear}
	{prepend}
	{append}
	{prependInner}
	{appendInner}
	dirty={current.length > 0}
	onclear={clear}
	data-multiline={!!multiple || dropzone}
	data-dropzone={dropzone}
	data-dragging={dragging}
	data-flush-list={clearable && !appendInner}
>
	{#snippet children(control)}
		<input
			{...rest}
			bind:this={inputRef}
			class="kit-file-input__input"
			type="file"
			id={control.id}
			aria-describedby={control['aria-describedby']}
			aria-invalid={control['aria-invalid']}
			{accept}
			{multiple}
			{disabled}
			onchange={handleChange}
			ondragenter={handleDrag}
			ondragover={handleDrag}
			ondragleave={(event) => {
				ondragleave?.(event);
				dragging = false;
			}}
			ondrop={handleDrop}
		/>

		<div class="kit-file-input__content">
			<div class="kit-file-input__summary" aria-hidden="true">
				<svg class="kit-file-input__icon" viewBox="0 0 24 24">
					<path
						d="M12 16V4m0 0L7 9m5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					></path>
				</svg>
				{#if single}
					{@render fileName(single)}
				{:else}
					<span class="kit-file-input__placeholder">{invitation}</span>
				{/if}
			</div>

			{#if showList}
				<ul bind:this={listRef} class="kit-file-input__list">
					{#each current as file, index (file)}
						<li class="kit-file-input__item">
							{@render fileName(file)}
							<button
								type="button"
								class="kit-file-input__remove"
								aria-label="{removeLabel} {file.name}"
								{disabled}
								onclick={() => remove(index)}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path
										d="M6 6l12 12M18 6L6 18"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
										stroke-linecap="round"
									></path>
								</svg>
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	{/snippet}
</Field>

<style lang="scss">
	@use './file-input';
</style>
