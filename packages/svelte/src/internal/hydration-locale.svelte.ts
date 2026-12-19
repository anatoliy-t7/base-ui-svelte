/**
 * Locale for formatting numbers without an SSR hydration mismatch.
 *
 * Without an explicit `locale`, the server and the browser can format with
 * different runtime locales (`30%` vs `30 %`). Until the component mounts this
 * returns `'en-US'` so both renders match, then switches to the runtime locale.
 * An explicit locale is used on both sides.
 */
export function createHydrationLocale(getLocale: () => Intl.LocalesArgument | undefined) {
	let mounted = $state(false);

	$effect(() => {
		mounted = true;
	});

	return {
		get locale(): Intl.LocalesArgument | undefined {
			const locale = getLocale();
			if (locale !== undefined) return locale;
			return mounted ? undefined : 'en-US';
		},
	};
}
