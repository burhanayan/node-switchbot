import type { botServiceData, SwitchBotBLE } from '../switchbot-ble.js'
import type { SwitchBotOpenAPI } from '../switchbot-openapi.js'

import { SwitchBotBLEModel } from '../types/switchbot-ble-types.js'

export class BotController {
  private openAPI: SwitchBotOpenAPI
  private ble: SwitchBotBLE
  private useBLEOnly: boolean
  private useOpenAPIOnly: boolean

  constructor(
    openAPI: SwitchBotOpenAPI,
    ble: SwitchBotBLE,
    options?: { useBLEOnly?: boolean, useOpenAPIOnly?: boolean },
  ) {
    this.openAPI = openAPI
    this.ble = ble
    this.useBLEOnly = options?.useBLEOnly || false
    this.useOpenAPIOnly = options?.useOpenAPIOnly || false
  }

  async getStatus(deviceId: string): Promise<botServiceData | Record<string, any>> {
    if (this.useOpenAPIOnly) {
      return await this.openAPI.getDeviceStatus(deviceId)
    }

    if (this.useBLEOnly) {
      return await this.ble.getDeviceStatus<botServiceData>(deviceId, SwitchBotBLEModel.Bot)
    }

    try {
      return await this.ble.getDeviceStatus<botServiceData>(deviceId, SwitchBotBLEModel.Bot)
    } catch (error) {
      return await this.openAPI.getDeviceStatus(deviceId)
    }
  }

  async turnOn(deviceId: string): Promise<void> {
    if (this.useOpenAPIOnly) {
      await this.openAPI.controlDevice(deviceId, 'turnOn', 'default')
      return
    }

    if (this.useBLEOnly) {
      await this.bleCommand(deviceId, 'turnOn')
      return
    }

    try {
      await this.bleCommand(deviceId, 'turnOn')
    } catch (error) {
      await this.openAPI.controlDevice(deviceId, 'turnOn', 'default')
    }
  }

  async turnOff(deviceId: string): Promise<void> {
    if (this.useOpenAPIOnly) {
      await this.openAPI.controlDevice(deviceId, 'turnOff', 'default')
      return
    }

    if (this.useBLEOnly) {
      await this.bleCommand(deviceId, 'turnOff')
      return
    }

    try {
      await this.bleCommand(deviceId, 'turnOff')
    } catch (error) {
      await this.openAPI.controlDevice(deviceId, 'turnOff', 'default')
    }
  }

  async press(deviceId: string): Promise<void> {
    if (this.useOpenAPIOnly) {
      await this.openAPI.controlDevice(deviceId, 'press', 'default')
      return
    }

    if (this.useBLEOnly) {
      await this.bleCommand(deviceId, 'press')
      return
    }

    try {
      await this.bleCommand(deviceId, 'press')
    } catch (error) {
      await this.openAPI.controlDevice(deviceId, 'press', 'default')
    }
  }

  private async bleCommand(deviceId: string, command: 'turnOn' | 'turnOff' | 'press'): Promise<void> {
    const devices = await this.ble.discover({ id: deviceId, quick: true })
    if (!devices.length) {
      throw new Error(`Device with ID ${deviceId} not found via BLE.`)
    }

    const bot = devices[0] as any // Temporary cast until proper typing is resolved
    if (command === 'turnOn' && bot.turnOn) {
      await bot.turnOn()
    } else if (command === 'turnOff' && bot.turnOff) {
      await bot.turnOff()
    } else if (command === 'press' && bot.press) {
      await bot.press()
    } else {
      throw new Error(`Command ${command} not supported for device ${deviceId}`)
    }
  }
}
