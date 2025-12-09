export const api = {
    login: async (username, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (username && password) {
                    resolve({
                        user: {
                            id: 1,
                            name: 'Somchai',
                            role: 'borrower'
                        },
                        token: 'mock-jwt-token'
                    })
                } else {
                    reject(new Error('Invalid credentials'))
                }
            }, 1000)
        })
    },

    createApplication: async (data) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('API Received Application:', data)
                resolve({
                    id: Math.floor(Math.random() * 10000),
                    status: 'PENDING_VERIFICATION',
                    createdAt: new Date().toISOString()
                })
            }, 1500)
        })
    }
}
