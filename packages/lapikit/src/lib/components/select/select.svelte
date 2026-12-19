<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import { elevationAttrs, floating } from '#lib/utils';
	import Field from '../field/field.svelte';
	import {
		findByText,
		findEnabled,
		sortValues,
		toggleValue,
		toGroups,
		toValues,
		type ListOption
	} from './select.options';
	import type { SelectProps, SelectValue } from './select.types.ts';

	let {
		ref = $bindable(),
		value = $bindable(),
		open = $bindable(false),
		options = [],
		multiple = false,
		placeholder,
		emptyLabel = 'No options',
		option: optionContent,
		required = false,
		name,
		form,
		onchange,
		onclick,
		onkeydown,
		onblur,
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
		clearable = false,
		clearLabel,
		persistentClear,
		prefix,
		prepend,
		append,
		prependInner,
		appendInner,
		...rest
	}: SelectProps = $props();

	const listId = $props.id();
	const pageStep = 10;
	const typeaheadDelay = 500;
	const listOffset = 4;
	const viewportPadding = 8;
	const initialValues = toValues(value);

	let triggerRef = $state<HTMLButtonElement | null>(null);
	let nativeRef = $state<HTMLSelectElement | null>(null);
	let box = $state<HTMLElement | null>(null);
	let boxWidth = $state(0);
	let space = $state(0);
	let active = $state(-1);
	let keyboard = $state(false);
	let typed = '';
	let typedTimeout: ReturnType<typeof setTimeout> | undefined;

	let groups = $derived(toGroups(options));
	let list = $derived(groups.flatMap((group) => group.options));
	let values = $derived(toValues(value));
	let selected = $derived(list.filter((option) => values.includes(option.value)));
	let text = $derived(selected.map((option) => option.label).join(', '));
	let filled = $derived(values.some((item) => item !== ''));
	let expanded = $derived(open && !disabled && !readonly);

	const optionId = (index: number) => `${listId}-${index}`;

	function titleWhenTruncated(node: HTMLElement) {
		const update = () => {
			if (node.scrollWidth > node.clientWidth) node.title = node.innerText.trim();
			else node.removeAttribute('title');
		};
		node.addEventListener('pointerenter', update);
		return { destroy: () => node.removeEventListener('pointerenter', update) };
	}

	function measure() {
		box = triggerRef?.closest<HTMLElement>('.kit-field__box') ?? null;
		if (!box) return;
		const { top, bottom } = box.getBoundingClientRect();
		const below = document.documentElement.clientHeight - bottom;
		boxWidth = box.offsetWidth;
		space = Math.max(top, below) - listOffset - viewportPadding;
	}

	function show() {
		if (disabled || readonly) return;
		open = true;
	}

	function close() {
		open = false;
		typed = '';
	}

	async function commit(next: SelectValue[]) {
		value = multiple ? next : (next[0] ?? null);
		onchange?.(value);
		await tick();
		nativeRef?.dispatchEvent(new Event('input', { bubbles: true }));
		nativeRef?.dispatchEvent(new Event('change', { bubbles: true }));
	}

	function choose(option: ListOption | undefined) {
		if (!option || option.disabled) return;
		if (multiple) {
			commit(sortValues(toggleValue(values, option.value), list));
			return;
		}
		if (!values.includes(option.value)) commit([option.value]);
		close();
	}

	function clear() {
		close();
		commit([]);
		triggerRef?.focus();
	}

	function toggleAll() {
		const enabled = list.filter((option) => !option.disabled);
		const all = enabled.every((option) => values.includes(option.value));
		const locked = values.filter((item) => !enabled.some((option) => option.value === item));
		commit(sortValues(all ? locked : [...locked, ...enabled.map(({ value }) => value)], list));
	}

	async function moveTo(index: number) {
		if (index < 0) return;
		keyboard = true;
		active = index;
		await tick();
		document.getElementById(optionId(index))?.scrollIntoView({ block: 'nearest' });
	}

	function moveBy(step: number) {
		const direction = step > 0 ? 1 : -1;
		const target = Math.min(Math.max(active + step, 0), list.length - 1);
		const next = findEnabled(list, target, direction);
		moveTo(next >= 0 ? next : findEnabled(list, target, direction === 1 ? -1 : 1));
	}

	function openAt(index?: number) {
		show();
		const current = selected.find((option) => !option.disabled)?.index ?? -1;
		moveTo(index ?? (current >= 0 ? current : findEnabled(list, 0, 1)));
	}

	function search(key: string) {
		clearTimeout(typedTimeout);
		typedTimeout = setTimeout(() => (typed = ''), typeaheadDelay);
		typed += key;
		const match = findByText(list, typed, active);
		if (!open) openAt(match >= 0 ? match : undefined);
		else moveTo(match);
	}

	function handleClosedKey(event: KeyboardEvent) {
		const first = findEnabled(list, 0, 1);
		const last = findEnabled(list, list.length - 1, -1);

		if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) openAt();
		else if (event.key === 'Home') openAt(first);
		else if (event.key === 'End') openAt(last);
		else return false;
		return true;
	}

	function handleOpenKey(event: KeyboardEvent) {
		if (event.key === 'Tab') {
			if (!multiple) choose(list[active]);
			close();
			return false;
		}

		if (event.key === 'Escape') {
			event.stopPropagation();
			close();
		} else if (event.key === 'ArrowUp' && event.altKey) {
			if (!multiple) choose(list[active]);
			close();
		} else if (event.key === 'Enter' || event.key === ' ') choose(list[active]);
		else if (event.key === 'ArrowDown') moveBy(1);
		else if (event.key === 'ArrowUp') moveBy(-1);
		else if (event.key === 'PageDown') moveBy(pageStep);
		else if (event.key === 'PageUp') moveBy(-pageStep);
		else if (event.key === 'Home') moveTo(findEnabled(list, 0, 1));
		else if (event.key === 'End') moveTo(findEnabled(list, list.length - 1, -1));
		else return false;
		return true;
	}

	function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLButtonElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented || readonly) return;

		const modified = event.ctrlKey || event.metaKey;
		const isSearch = event.key.length === 1 && !modified && !event.altKey;

		if (modified) {
			if (!expanded || !multiple || event.key.toLowerCase() !== 'a') return;
			event.preventDefault();
			toggleAll();
			return;
		}

		if (isSearch && (event.key !== ' ' || typed)) {
			event.preventDefault();
			search(event.key);
			return;
		}

		if (expanded ? handleOpenKey(event) : handleClosedKey(event)) event.preventDefault();
	}

	function handleClick(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		onclick?.(event);
		if (event.defaultPrevented) return;
		triggerRef?.focus();
		if (expanded) {
			close();
			return;
		}
		openAt();
		keyboard = false;
	}

	$effect(() => {
		if (!expanded) return;
		measure();
		triggerRef?.focus();
	});

	$effect(() => {
		if (!expanded) active = -1;
	});

	$effect(() => {
		const owner = nativeRef?.form;
		if (!owner) return;
		const reset = () => {
			value = multiple ? [...initialValues] : (initialValues[0] ?? null);
		};
		owner.addEventListener('reset', reset);
		return () => owner.removeEventListener('reset', reset);
	});

	onDestroy(() => clearTimeout(typedTimeout));
</script>

<svelte:window onresize={expanded ? measure : undefined} />

<Field
	bind:ref
	class={['kit-select', className]}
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
	clearable={clearable && !readonly}
	{clearLabel}
	{persistentClear}
	{prefix}
	{prepend}
	{append}
	{prependInner}
	{appendInner}
	dirty={filled}
	onclear={clear}
	data-clearable={clearable && !readonly}
>
	{#snippet children(control)}
		<select
			bind:this={nativeRef}
			class="kit-select__native"
			tabindex="-1"
			aria-hidden="true"
			{name}
			{form}
			{multiple}
			{required}
			{disabled}
			onfocus={() => triggerRef?.focus()}
		>
			{#if !multiple && !values.length}
				<option value="" selected></option>
			{/if}
			{#each values as item (item)}
				<option value={item} selected></option>
			{/each}
		</select>

		<button
			{...rest}
			bind:this={triggerRef}
			type="button"
			class="kit-select__trigger"
			id={control.id}
			role="combobox"
			aria-haspopup="listbox"
			aria-expanded={expanded}
			aria-controls={expanded ? listId : undefined}
			aria-activedescendant={expanded && active >= 0 ? optionId(active) : undefined}
			aria-describedby={control['aria-describedby']}
			aria-invalid={control['aria-invalid']}
			aria-required={required || undefined}
			aria-readonly={readonly || undefined}
			data-placeholder={!text}
			data-flush-start={!prefix && !prependInner}
			data-flush-end={!appendInner}
			{disabled}
			onclick={handleClick}
			onkeydown={handleKeydown}
			onblur={(event) => {
				onblur?.(event);
				close();
			}}
		>
			<span class="kit-select__text" use:titleWhenTruncated>{text || placeholder || ' '}</span>
		</button>

		<svg class="kit-select__chevron" viewBox="0 0 24 24" aria-hidden="true">
			<path
				d="m6 9 6 6 6-6"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			></path>
		</svg>

		{#if expanded}
			<div
				id={listId}
				popover="manual"
				class="kit-select__list"
				role="listbox"
				tabindex="-1"
				aria-label={label ?? rest['aria-label']}
				aria-multiselectable={multiple || undefined}
				data-keyboard={keyboard}
				style:--kit-select-width="{boxWidth}px"
				style:--kit-select-space="{space}px"
				{...elevationAttrs('2')}
				onmousedown={(event) => event.preventDefault()}
				use:floating={{ anchor: box ?? triggerRef, offset: listOffset, padding: viewportPadding }}
			>
				{#each groups as group, groupIndex (groupIndex)}
					<div
						class="kit-select__group"
						role={group.label ? 'group' : 'presentation'}
						aria-labelledby={group.label ? `${listId}-group-${groupIndex}` : undefined}
					>
						{#if group.label}
							<div
								class="kit-select__group-label"
								id="{listId}-group-{groupIndex}"
								use:titleWhenTruncated
							>
								{group.label}
							</div>
						{/if}
						{#each group.options as item (item.index)}
							{@const isSelected = values.includes(item.value)}
							<!-- svelte-ignore a11y_click_events_have_key_events -->
							<div
								id={optionId(item.index)}
								class="kit-select__option"
								role="option"
								tabindex="-1"
								aria-selected={isSelected}
								aria-disabled={item.disabled || undefined}
								data-active={item.index === active}
								onpointermove={() => {
									if (item.disabled) return;
									keyboard = false;
									active = item.index;
								}}
								onclick={() => choose(item)}
							>
								<span
									class="kit-select__option-label"
									data-custom={!!optionContent}
									use:titleWhenTruncated
								>
									{#if optionContent}
										{@render optionContent(item, {
											selected: isSelected,
											active: item.index === active
										})}
									{:else}
										{item.label}
									{/if}
								</span>
								<span class="kit-select__check" data-multiple={multiple}>
									<svg class="kit-select__check-icon" viewBox="0 0 24 24" aria-hidden="true">
										<path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"></path>
									</svg>
								</span>
							</div>
						{/each}
					</div>
				{:else}
					<div class="kit-select__empty">{emptyLabel}</div>
				{/each}
			</div>
		{/if}
	{/snippet}
</Field>

<style lang="scss">
	@use './select';
</style>
