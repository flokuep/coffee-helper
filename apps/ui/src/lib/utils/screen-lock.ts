export async function setScreenLock(): Promise<WakeLockSentinel | null | undefined> {
	if (isScreenLockSupported()) {
		try {
			return await navigator.wakeLock.request('screen');
		} catch (error) {
			console.warn('Cannot lock screen:', error);
		}
	}
	return undefined;
}

export function releaseScreenLock(screenLock: WakeLockSentinel | null | undefined): undefined {
	if (screenLock && !screenLock.released) {
		screenLock.release().catch((error) => {
			console.warn('Cannot release screen lock:', error);
		});
	}
	return undefined;
}

function isScreenLockSupported(): boolean {
	return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
}
