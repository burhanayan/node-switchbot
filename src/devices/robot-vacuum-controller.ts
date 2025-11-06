import type { SwitchBotOpenAPI } from '../switchbot-openapi.js'

export class RobotVacuumController {
  private openAPI: SwitchBotOpenAPI

  constructor(openAPI: SwitchBotOpenAPI) {
    this.openAPI = openAPI
  }

  async controlRobotVacuum(
    deviceId: string,
    action: 'startCleaning' | 'pause' | 'returnToDock' | 'setSuctionPower',
    options?: { suctionLevel?: number, waterLevel?: number, cycles?: number },
  ): Promise<{ response: any, statusCode: number }> {
    let command: string
    let parameter: string = 'default'

    switch (action) {
      case 'startCleaning':
        command = 'startClean'
        parameter = JSON.stringify({
          action: 'sweep',
          param: {
            suctionLevel: options?.suctionLevel || 1,
            waterLevel: options?.waterLevel || 1,
            times: options?.cycles || 1,
          },
        })
        break
      case 'pause':
        command = 'pause'
        break
      case 'returnToDock':
        command = 'dock'
        break
      case 'setSuctionPower':
        command = 'PowLevel'
        parameter = `${options?.suctionLevel || 1}`
        break
      default:
        throw new Error(`Unsupported action: ${action}`)
    }

    return this.openAPI.controlDevice(deviceId, command, parameter, 'command')
  }

  async getRobotVacuumStatus(deviceId: string): Promise<any> {
    return this.openAPI.getDeviceStatus(deviceId)
  }
}
