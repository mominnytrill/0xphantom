// Mock database for development - replace with real Prisma when ready
let messages: any[] = []
let galleryItems: any[] = []

export const mockDb = {
  message: {
    create: async (data: any) => {
      const message = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      messages.push(message)
      return message
    },
    findMany: async () => {
      return messages
    }
  },
  galleryItem: {
    create: async (data: any) => {
      const item = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      galleryItems.push(item)
      return item
    },
    findMany: async () => {
      return galleryItems
    },
    delete: async ({ where: { id } }: any) => {
      galleryItems = galleryItems.filter(item => item.id !== id)
    }
  }
}
