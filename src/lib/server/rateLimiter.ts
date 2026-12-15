import { RateLimiter } from 'sveltekit-rate-limiter/server';

export const serverPageLimiter = new RateLimiter({
	IP: [60, 'm']
});

export const newServerLimiter = new RateLimiter({
	IP: [5, '2m']
});
