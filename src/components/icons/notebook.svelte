<script lang="ts">
	import type { IconProps } from "../../types/icon";

	let { size = 24, ...restProps }: IconProps = $props();
</script>

<svg
	aria-hidden="true"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	{...restProps}
>
	<path
		d="M23 11.0835L23 12.9169C23 17.2171 23 19.3672 21.8728 20.8484C21.5827 21.2297 21.2441 21.571 20.866 21.8636C19.397 23.0002 17.2647 23.0002 13 23.0002C8.73532 23.0002 6.60298 23.0002 5.13403 21.8636C4.75585 21.571 4.41735 21.2297 4.12716 20.8484C3 19.3672 3 17.2171 3 12.9169L3 11.0835C3 6.7833 3 4.63318 4.12716 3.152C4.41735 2.77067 4.75585 2.42934 5.13403 2.13674C6.60298 1.00018 8.73532 1.00018 13 1.00018"
		stroke-width="2"
		stroke-linecap="round"
		stroke="currentColor"
	/>
	<path
		d="M1 7.00018L5 7.00018"
		stroke-width="2"
		stroke-linecap="round"
		stroke="currentColor"
	/>
	<path
		d="M1 12.0002L5 12.0002"
		stroke-width="2"
		stroke-linecap="round"
		stroke="currentColor"
	/>
	<path
		d="M1 17.0002L5 17.0002"
		stroke-width="2"
		stroke-linecap="round"
		stroke="currentColor"
	/>
	<path
		d="M19.3232 1.63203C20.1643 0.789322 21.5271 0.789322 22.3682 1.63203C23.2105 2.47629 23.2104 3.84631 22.3682 4.69062L13.376 13.7023C11.7966 15.1436 10.7242 15.7109 9.96387 15.9074C9.49384 16.0288 8.95745 15.8659 8.5459 15.4631C8.13466 15.0605 7.96571 14.5336 8.08008 14.0676C8.2657 13.3117 8.83117 12.2407 10.3242 10.6506L19.3232 1.63203Z"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke="currentColor"
	/>
</svg>
