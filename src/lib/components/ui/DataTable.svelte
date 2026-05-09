<script lang="ts" generics="Row">
	import type { Snippet } from 'svelte';
	import type { ClassValue, SvelteHTMLElements } from 'svelte/elements';

	type RowKey<Row> = keyof Row | ((row: Row, index: number) => PropertyKey);

	interface Props extends Omit<SvelteHTMLElements['div'], 'children' | 'class'> {
		bodyClass?: ClassValue;
		class?: ClassValue;
		header?: Snippet;
		minWidth?: string;
		row: Snippet<[Row]>;
		rowKey?: RowKey<Row>;
		rows: Row[];
		tableClass?: ClassValue;
	}

	let {
		bodyClass,
		class: className,
		header,
		minWidth,
		row,
		rowKey,
		rows,
		tableClass,
		...rest
	}: Props = $props();

	function getRowKeyValue(item: Row, index: number): PropertyKey {
		if (typeof rowKey === 'function') {
			return rowKey(item, index);
		}

		if (rowKey) {
			return item[rowKey] as PropertyKey;
		}

		return index;
	}
</script>

<div {...rest} class={['overflow-x-auto', className]}>
	<table
		class={['w-full table-fixed border-separate border-spacing-0 text-left', tableClass]}
		style:min-width={minWidth}
	>
		{#if header}
			<thead>
				{@render header()}
			</thead>
		{/if}

		<tbody class={bodyClass}>
			{#each rows as item, index (getRowKeyValue(item, index))}
				{@render row(item)}
			{/each}
		</tbody>
	</table>
</div>
