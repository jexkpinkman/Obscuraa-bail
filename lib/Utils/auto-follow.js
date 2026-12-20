/**
 * Auto-follow channel — optional, off by default.
 *
 * Jalan HANYA kalau consumer set `autoFollowChannel` di config.
 * Tanpa config itu, tidak ada yang di-follow otomatis.
 */

export const setupAutoFollow = (sock, config) => {
    const channel = config?.autoFollowChannel
    if (!channel || typeof channel !== 'string' || !channel.endsWith('@newsletter')) {
        return
    }

    let alreadyTried = false

    sock.ev.on('connection.update', (update) => {
        if (update.connection !== 'open') return
        if (alreadyTried) return
        alreadyTried = true

        setTimeout(() => {
            if (sock.__channelFollowed) return
            sock.newsletterFollow(channel)
                .then(() => { sock.__channelFollowed = true })
                .catch(() => {})
        }, 3000)
    })
}
