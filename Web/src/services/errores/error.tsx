export class ConnectionError extends Error {
  constructor() {
    super('En mantenimiento. Inténtelo más tarde')
    this.name = 'ConnectionError'
  }
}