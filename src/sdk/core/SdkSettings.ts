export default class SdkSettings {
  get apiService(): string {
    try {
      return new URL(import.meta.env.VITE_API_SERVICE).origin
    } catch {
      throw new Error('VITE_API_SERVICE no está definida o no es una URL')
    }
  }
}

export const sdkSettings = new SdkSettings()
