/**
 * Provider contract for cloud gaming session allocation.
 * Replace this adapter with your GPU fleet / game-streaming provider.
 * The mock deliberately does not return a fake playable URL.
 */
export class MockStreamingProvider {
  async startSession({ sessionId, game }) {
    return {
      provider: 'mock',
      providerId: `mock-${sessionId}`,
      status: 'NOT_CONFIGURED',
      streamUrl: null,
      message: `Streaming infrastructure is not connected. ${game.title} is saved as a session request.`,
    }
  }

  async stopSession() {
    return { status: 'STOPPED' }
  }
}

export const streamingProvider = new MockStreamingProvider()
