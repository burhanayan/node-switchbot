import type { SwitchBotOpenAPI } from '../../switchbot-openapi'

import { vi } from 'vitest'

import { BotController } from '../../devices/bot-controller'

describe('botController', () => {
  let botController: BotController
  let mockOpenAPI: jest.Mocked<SwitchBotOpenAPI>

  beforeEach(() => {
    mockOpenAPI = {
      controlDevice: vi.fn(),
    } as unknown as jest.Mocked<SwitchBotOpenAPI>

    botController = new BotController(mockOpenAPI)
  })

  it('should turn on the bot', async () => {
    await botController.turnOn('device-id')
    expect(mockOpenAPI.controlDevice).toHaveBeenCalledWith('device-id', 'turnOn', 'default')
  })

  it('should turn off the bot', async () => {
    await botController.turnOff('device-id')
    expect(mockOpenAPI.controlDevice).toHaveBeenCalledWith('device-id', 'turnOff', 'default')
  })

  it('should press the bot', async () => {
    await botController.press('device-id')
    expect(mockOpenAPI.controlDevice).toHaveBeenCalledWith('device-id', 'press', 'default')
  })
})
