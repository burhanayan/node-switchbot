import { beforeEach, describe, expect, it, vi } from 'vitest'

import { RobotVacuumController } from '../../devices/robot-vacuum-controller.js'
import { SwitchBotOpenAPI } from '../../switchbot-openapi.js'

describe('robot vacuum', () => {
  let api: SwitchBotOpenAPI
  let vacuum: RobotVacuumController

  beforeEach(() => {
    api = new SwitchBotOpenAPI('test-token', 'test-secret')
    vacuum = new RobotVacuumController(api)
  })

  it('should send the correct command for startCleaning', async () => {
    const controlDeviceSpy = vi.spyOn(api, 'controlDevice').mockResolvedValue({
      response: { commandId: '12345' },
      statusCode: 200,
    })

    await vacuum.controlRobotVacuum('device-id', 'startCleaning', { suctionLevel: 3 })

    expect(controlDeviceSpy).toHaveBeenCalledWith(
      'device-id',
      'startClean',
      JSON.stringify({
        action: 'sweep',
        param: {
          suctionLevel: 3,
          waterLevel: 1,
          times: 1,
        },
      }),
      'command',
    )
  })

  it('should send the correct command for pause', async () => {
    const controlDeviceSpy = vi.spyOn(api, 'controlDevice').mockResolvedValue({
      response: { commandId: '12345' },
      statusCode: 200,
    })

    await vacuum.controlRobotVacuum('device-id', 'pause')

    expect(controlDeviceSpy).toHaveBeenCalledWith('device-id', 'pause', 'default', 'command')
  })

  it('should retrieve the robot vacuum status', async () => {
    const getDeviceStatusSpy = vi.spyOn(api, 'getDeviceStatus').mockResolvedValue({
      response: { deviceId: 'device-id', deviceType: 'RobotVacuum', hubDeviceId: 'hub-id', version: 1, deviceName: '', enableCloudService: false },
      statusCode: 200,
    })

    const status = await vacuum.getRobotVacuumStatus('device-id')

    expect(getDeviceStatusSpy).toHaveBeenCalledWith('device-id')
    expect(status).toEqual({
      response: { deviceId: 'device-id', deviceType: 'RobotVacuum', hubDeviceId: 'hub-id', version: 1, deviceName: '', enableCloudService: false },
      statusCode: 200,
    })
  })
})
