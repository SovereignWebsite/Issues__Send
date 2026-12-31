/** A pretend service, to try the limits with. It has no network, no account and no money: every dollar is made up.
 *  It holds what its face says, and refuses by itself, whatever the page allows. `now` is a function that gives the time. */
export const FACES = {
    all: { name: 'Holds all three limits', holds: ['money', 'day', 'models'] },
    key: { name: 'Holds the money and the day', holds: ['money', 'day'] },
    none: { name: 'Holds no limit', holds: [] },
    wider: { name: 'Holds wider limits', holds: ['money', 'day', 'models'], wider: true },
}
export const MODELS = [{ id: 'made-up/small', name: 'Small (made up)', costs: 0.02 }, { id: 'made-up/painter', name: 'Painter (made up)', costs: 0.30 }, { id: 'made-up/giant', name: 'Giant (made up)', costs: 0.50 }]

export function pretend(face, policy, now = Date.now) {
    const f = FACES[face], has = x => f.holds.includes(x); let used = 0, times = 0
    const limit = policy.money.usd * (f.wider ? 10 : 1), ends = Date.parse(policy.until) + (f.wider ? 30 * 864e5 : 0), models = f.wider ? MODELS.map(m => m.id) : policy.models.map(m => m.id)
    return {
        get used() { return used }, get times() { return times },
        says: () => ({ money: has('money') ? { limit, left: Math.max(0, limit - used), resets: policy.money.each } : null, ends: has('day') ? new Date(ends).toISOString() : null, models: has('models') ? [...models] : null, asked: new Date(now()).toISOString() }),
        /** Anybody who has the key can call this, with our page or without it. */
        answer({ model }) {
            const m = MODELS.find(x => x.id === model)
            if (!m) return { no: 'models' }
            if (has('day') && now() >= ends) return { no: 'day' }
            if (has('models') && !models.includes(model)) return { no: 'models' }
            if (has('money') && used + m.costs > limit) return { no: 'money' }
            used += m.costs; times++; return { text: 'A made-up answer.', usd: m.costs }
        },
    }
}
