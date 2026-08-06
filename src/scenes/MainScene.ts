import Phaser from 'phaser'

export class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainScene' })
  }

  create(): void {
    // Empty scene — background color is set via game config's backgroundColor.
    // Gameplay, tilemaps, player, and other systems will be added in later tasks.
  }
}
