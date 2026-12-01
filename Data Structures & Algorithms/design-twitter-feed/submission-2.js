class Twitter {
    constructor() {
        // Record<userId, [tweets]>
        this.tweets = {}
        // Record<userId,Set<followerUserIds>>
        this.users = {}
        this.tweetCount = 0
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
        if (!this.tweets[userId])
            this.tweets[userId] = []
        
        this.tweets[userId].push([tweetId,this.tweetCount])
        this.tweetCount++
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        const feeds = [...(this.tweets[userId] ?? [])];
 
        [...(this.users[userId] || new Set())].map(followeeId => {feeds.push(...this.tweets[followeeId])});
        feeds.sort((a,b) => b[1]-a[1])
        return feeds.slice(0,10).map(feed => feed[0])

    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if (followerId === followeeId)
            return

        if (!this.users[followerId]) {
            this.users[followerId] = new Set()
        } 

        this.users[followerId].add(followeeId)
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        if (followerId === followeeId)
            return
        if (!this.users[followerId])
            return
        this.users[followerId].delete(followeeId)
    }
}
