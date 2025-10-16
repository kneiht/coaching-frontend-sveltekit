import { isUserReady } from './user.store';
import { isThemeReady } from './theme.store';

export default function init(): Promise<boolean> {
	return new Promise((resolve) => {
		const interval = setInterval(() => {
			if (isUserReady && isThemeReady) {
				clearInterval(interval);
				resolve(true);
			}
		}, 100); // Check every 100ms
	});
}
