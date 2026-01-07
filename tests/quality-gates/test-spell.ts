// This file contains spelling errors that CSpell should catch

export function calculateTotol(items: number[]): number {
  // Typo: "totol" should be "total"
  // Typo: "recieve" should be "receive"
  const result = items.reduce((acc, item) => acc + item, 0)
  console.log('Recieved items:', items)
  return result
}

// Typo: "connexion" should be "connection"
export class Connexion {
  // Typo: "authentification" should be "authentication"
  async authentification(): Promise<void> {
    console.log('Authenticating...')
  }
}