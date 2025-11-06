/* Copyright(C) 2024, donavanbecker (https://github.com/donavanbecker). All rights reserved.
 *
 * switchbot-openapi.ts: Switchbot BLE API registration.
 */
import type { IncomingMessage, Server, ServerResponse } from 'node:http'

import crypto, { randomUUID } from 'node:crypto'
import { EventEmitter } from 'node:events'
import { createServer } from 'node:http'

import { request } from 'undici'

import { updateBaseURL, urls } from './settings.js'

export interface deviceList {
  device: device[]
}

export interface device {
  deviceId: string
  deviceName: string
  deviceType: string
  enableCloudService: boolean
  hubDeviceId: string
  version?: number
}

export type bot = device

export type curtain = device & {
  curtainDevicesIds: string[]
  calibrate: boolean
  group: boolean
  master: boolean
  openDirection: string
}

export type curtain3 = device & {
  curtainDevicesIds: string[]
  calibrate: boolean
  group: boolean
  master: boolean
  openDirection?: string
}

export type hub2 = device

export type meter = device

export type meterPlus = device

export type meterPro = device

export type outdoorMeter = device

export type lock = device & {
  group: boolean
  master: boolean
  groupName: string
  lockDevicesIds: string[]
}

export type lockPro = device & {
  group: boolean
  master: boolean
  groupName: string
  lockDevicesIds: string[]
}

export type keypad = device & {
  remoteType: string
  lockDeviceId: string
  keyList: keyList
}

export type keypadTouch = device & {
  remoteType: string
  lockDeviceId: string
  keyList: keyList
}

interface keyList {
  id: number
  name: string
  type: string
  password: string
  iv: string
  status: string
  createTime: number
}

export type remote = device

export type motionSensor = device

export type contactSensor = device

export type waterLeakDetector = device

export type ceilingLight = device

export type ceilingLightPro = device

export type plug = device

export type plugMini = device

export type airPurifier = device

export type airPurifierTable = device

export type airPurifierVOC = device

export type airPurifierTableVOC = device

export type stripLight = device

export type colorBulb = device

export type robotVacuumCleanerS1 = device

export type robotVacuumCleanerS1Plus = device

export type floorCleaningRobotS10 = device

export type humidifier = device

export type IndoorCam = device

export type pantiltCam = device

export type pantiltCam2k = device

export type blindTilt = device & {
  blindTiltDevicesIds: string[]
  calibrate: boolean
  group: boolean
  master: boolean
  direction: string
  slidePosition: number
}

export type batteryCirculatorFan = device

/**
 * Allowed command types for device control.
 */
export type commandType = 'command' | 'customize'

/**
 * Request payload for controlling a device.
 */
export interface pushRequest {
  command: string
  parameter: string
  commandType: commandType
}

/**
 * Body of a device push response.
 */
export interface pushResponseBody {
  commandId: string
}

/**
 * Response from a device control (push) request.
 */
export interface pushResponse {
  statusCode: number
  body: pushResponseBody
  message: string
}

export interface bodyChange {
  command: string
  parameter: string
  commandType: string
}

// json response from SwitchBot API
export interface devices {
  statusCode: number
  message: string
  body: body
}

export interface body {
  deviceList: device[]
  infraredRemoteList: infraredRemoteList
}

export interface deviceStatusRequest {
  statusCode: number
  message: string
  body: deviceStatus
}

export interface deviceStatus extends device {
  // properties on all devices
  deviceId: string
  deviceType: string
  hubDeviceId: string
  version: number
};

export type botStatus = deviceStatus & {
  power: string
  battery: number
  mode: 'pressMode' | 'switchMode' | 'customizeMode'
}

export type curtainStatus = deviceStatus & {
  calibrate: boolean
  group: boolean
  moving: boolean
  battery: number
  slidePosition: number
  lightLevel?: 'bright' | 'dim'
}

export type meterStatus = deviceStatus & {
  temperature: number
  battery: number
  humidity: number
}

export type meterPlusStatus = deviceStatus & {
  temperature: number
  battery: number
  humidity: number
}

export type meterProStatus = deviceStatus & {
  temperature: number
  battery: number
  humidity: number
  version: string
}

export type meterProCO2Status = deviceStatus & {
  temperature: number
  battery: number
  humidity: number
  version: string
  CO2: number
}

export type outdoorMeterStatus = deviceStatus & {
  battery: number
  temperature: number
  humidity: number
}

export type lockStatus = deviceStatus & {
  lockState: string
  doorState: string
  moveDetected: boolean
  battery: number
}

export type lockProStatus = deviceStatus & {
  lockState: string
  doorState: string
  moveDetected: boolean
  battery: number
}

export type motionSensorStatus = deviceStatus & {
  battery: number
  moveDetected: boolean
  brightness: 'bright' | 'dim'
}

export type contactSensorStatus = deviceStatus & {
  battery: number
  moveDetected: boolean
  openState: 'open' | 'close' | 'timeOutNotClose'
  brightness: 'bright' | 'dim'
}

export type waterLeakDetectorStatus = deviceStatus & {
  battery: number
  status: 0 /* dry */ | 1 /* leak detected */
}

export type ceilingLightStatus = deviceStatus & {
  power: boolean
  brightness: number
  colorTemperature: number
}

export type ceilingLightProStatus = deviceStatus & {
  power: boolean
  brightness: number
  colorTemperature: number
}

export type plugStatus = deviceStatus & {
  power: string
  version: string
}

export type plugMiniStatus = deviceStatus & {
  voltage: Float64Array
  weight: Float64Array
  electricityOfDay: number
  electricCurrent: Float64Array
  power: string
}

export type stripLightStatus = deviceStatus & {
  power: string
  brightness: number
  color: string
}

export type colorBulbStatus = deviceStatus & {
  power: string
  brightness: number
  color: string
  colorTemperature: number
}

export type robotVacuumCleanerS1Status = deviceStatus & {
  workingStatus: string
  onlineStatus: string
  battery: number
}

export type robotVacuumCleanerS1PlusStatus = deviceStatus & {
  workingStatus: string
  onlineStatus: string
  battery: number
}

export type floorCleaningRobotS10Status = deviceStatus & {
  workingStatus: string
  onlineStatus: string
  battery: number
  waterBaseBattery: number
  taskType: string
}

export type humidifierStatus = deviceStatus & {
  power: string
  humidity: number
  temperature: number
  nebulizationEfficiency: number
  auto: boolean
  childLock: boolean
  sound: boolean
  lackWater: boolean
}

export type humidifier2Status = deviceStatus & {
  power: string
  humidity: number
  temperature: number
  nebulizationEfficiency: number
  auto: boolean
  childLock: boolean
  sound: boolean
  lackWater: boolean
}

export type blindTiltStatus = deviceStatus & {
  calibrate: boolean
  battery: number
  direction: string
  slidePosition: string
  lightLevel?: 'bright' | 'dim'
}

export type hub2Status = deviceStatus & {
  temperature: number
  lightLevel: number
  humidity: number
}

export type batteryCirculatorFanStatus = deviceStatus & {
  mode: 'direct' | 'natural' | 'sleep' | 'baby'
  version: string
  battery: number
  power: string
  nightStatus: number
  oscillation: string
  verticalOscillation: string
  chargingStatus: string
  fanSpeed: number
}

export type circulatorFanStatus = deviceStatus & {
  mode: 'direct' | 'natural' | 'sleep' | 'baby'
  version: string
  power: string
  nightStatus: number
  oscillation: string
  verticalOscillation: string
  fanSpeed: number
}

export type relaySwitch1Status = deviceStatus & {
  switchStatus: 0 | 1
  version: string
}

export type relaySwitch1PMStatus = deviceStatus & {
  switchStatus: 0 | 1
  voltage: number
  version: string
  power: number
  usedElectricity: number
  electricCurrent: number
}

export type airPurifierStatus = deviceStatus & {
  power: string
  mode: number
  childLock: number
  version: string
}

export type airPurifierTableStatus = deviceStatus & {
  power: string
  mode: number
  childLock: number
  version: string
}

export type airPurifierVOCStatus = deviceStatus & {
  power: string
  mode: number
  childLock: number
  version: string
}

export type airPurifierTableVOCStatus = deviceStatus & {
  power: string
  mode: number
  childLock: number
  version: string
}

export interface webhookRequest {
  action: string
  url: string
  deviceList: string
}

export interface setupWebhookResponse {
  statusCode: number
  body: object
  message: string
}

export interface queryWebhookResponse {
  statusCode: number
  body: WebhookDetail[]
  message: string
}

export interface WebhookDetail {
  url: string
  createTime: number
  lastUpdateTime: number
  deviceList: string
  enable: boolean
}

export interface updateWebhookResponse {
  statusCode: number
  body: object
  message: string
}

export interface deleteWebhookResponse {
  statusCode: number
  body: object
  message: string
}

interface deviceWebhook {
  eventType: string
  eventVersion: string
  context: deviceWebhookContext
}

export { deviceWebhook }

export interface deviceWebhookContext {
  // properties on all devices
  deviceMac: string
  deviceType: string
  timeOfSample: number
}

export type botWebhookContext = deviceWebhookContext & {
  power: string // "on"or"off"
  battery: number
  deviceMode: 'pressMode' | 'switchMode' | 'customizeMode'
}

export type curtainWebhookContext = deviceWebhookContext & {
  calibrate: boolean
  group: boolean
  slidePosition: number // 0~100
  battery: number
}

export type curtain3WebhookContext = deviceWebhookContext & {
  calibrate: boolean
  group: boolean
  slidePosition: number // 0~100
  battery: number
}

export type motionSensorWebhookContext = deviceWebhookContext & {
  detectionState: 'NOT_DETECTED' | 'DETECTED'
  battery: number // 0~100
}

export type contactSensorWebhookContext = deviceWebhookContext & {
  detectionState: 'NOT_DETECTED' | 'DETECTED'
  battery: number // 0~100
  doorMode: 'IN_DOOR' | 'OUT_DOOR'
  brightness: 'dim' | 'bright'
  openState: 'open' | 'close' | 'timeOutNotClose'
}

export type waterLeakDetectorWebhookContext = deviceWebhookContext & {
  detectionState: 0 | 1
  battery: number // 0~100
}

export type meterWebhookContext = deviceWebhookContext & {
  temperature: number
  battery: number // 0~100
  scale: 'CELSIUS' | 'FAHRENHEIT'
  humidity: number
}

export type meterPlusWebhookContext = deviceWebhookContext & {
  temperature: number
  battery: number // 0~100
  scale: 'CELSIUS' | 'FAHRENHEIT'
  humidity: number
}

export type meterProWebhookContext = deviceWebhookContext & {
  temperature: number
  battery: number // 0~100
  scale: 'CELSIUS' | 'FAHRENHEIT'
  humidity: number
}

export type meterProCO2WebhookContext = deviceWebhookContext & {
  temperature: number
  battery: number // 0~100
  scale: 'CELSIUS' | 'FAHRENHEIT'
  humidity: number
  CO2: number
}

export type outdoorMeterWebhookContext = deviceWebhookContext & {
  temperature: number
  battery: number // 0~100
  scale: 'CELSIUS' | 'FAHRENHEIT'
  humidity: number
}

export type lockWebhookContext = deviceWebhookContext & {
  lockState: 'UNLOCKED' | 'LOCKED' | 'JAMMED'
  battery: number // 0~100
}

export type lockProWebhookContext = deviceWebhookContext & {
  lockState: 'UNLOCKED' | 'LOCKED' | 'JAMMED'
  battery: number // 0~100
}

export type indoorCameraWebhookContext = deviceWebhookContext & {
  detectionState: 'DETECTED'
}

export type panTiltCamWebhookContext = deviceWebhookContext & {
  detectionState: 'DETECTED'
}

export type colorBulbWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
  brightness: number
  color: string // RGB 255:255:255
  colorTemperature: number // 2700~6500
}

export type stripLightWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
  brightness: number
  color: string // RGB 255:255:255
}

export type plugWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
}

export type plugMiniUSWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
}

export type plugMiniJPWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
}

export type robotVacuumCleanerS1WebhookContext = deviceWebhookContext & {
  workingStatus: 'Standby' | 'Clearing' | 'Paused' | 'GotoChargeBase' | 'Charging' | 'ChargeDone' | 'Dormant' | 'InTrouble' | 'InRemoteControl' | 'InDustCollecting'
  onlineStatus: 'online' | 'offline'
  battery: number // 0~100
}

export type robotVacuumCleanerS1PlusWebhookContext = deviceWebhookContext & {
  workingStatus: 'Standby' | 'Clearing' | 'Paused' | 'GotoChargeBase' | 'Charging' | 'ChargeDone' | 'Dormant' | 'InTrouble' | 'InRemoteControl' | 'InDustCollecting'
  onlineStatus: 'online' | 'offline'
  battery: number // 0~100
}

export type floorCleaningRobotS10WebhookContext = deviceWebhookContext & {
  workingStatus: 'Standby' | 'Clearing' | 'Paused' | 'GotoChargeBase' | 'Charging' | 'ChargeDone' | 'Dormant' | 'InTrouble' | 'InRemoteControl' | 'InDustCollecting'
  onlineStatus: 'online' | 'offline'
  battery: number // 0~100
  waterBaseBattery: number // 0~100
  taskType: 'standBy' | 'explore' | 'cleanAll' | 'cleanArea' | 'cleanRoom' | 'fillWater' | 'deepWashing' | 'backToCharge' | 'markingWaterBase' | 'drying' | 'collectDust' | 'remoteControl' | 'cleanWithExplorer' | 'fillWaterForHumi' | 'markingHumi'
}

export type ceilingLightWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
  brightness: number
  colorTemperature: number // 2700~6500
}

export type ceilingLightProWebhookContext = deviceWebhookContext & {
  powerState: 'ON' | 'OFF'
  brightness: number
  colorTemperature: number // 2700~6500
}

export type keypadWebhookContext = deviceWebhookContext & {
  eventName: 'createKey' | 'deleteKey'
  commandId: string
  result: 'success' | 'failed' | 'timeout'
}

export type keypadTouchWebhookContext = deviceWebhookContext & {
  eventName: 'createKey' | 'deleteKey'
  commandId: string
  result: 'success' | 'failed' | 'timeout'
}

export type hub2WebhookContext = deviceWebhookContext & {
  temperature: number
  humidity: number
  lightLevel: number
  scale: 'CELSIUS' | 'FAHRENHEIT'
}

export type batteryCirculatorFanWebhookContext = deviceWebhookContext & {
  mode: 'direct' | 'natural' | 'sleep' | 'baby'
  version: string
  battery: number
  powerState: 'ON' | 'OFF'
  nightStatus: 'off' | 1 | 2
  oscillation: 'on' | 'off'
  verticalOscillation: 'on' | 'off'
  chargingStatus: 'charging' | 'uncharged'
  fanSpeed: number // 1~100
}

export type circulatorFanWebhookContext = deviceWebhookContext & {
  mode: 'direct' | 'natural' | 'sleep' | 'baby'
  version: string
  battery: number
  powerState: 'ON' | 'OFF'
  nightStatus: 'off' | 1 | 2
  oscillation: 'on' | 'off'
  verticalOscillation: 'on' | 'off'
  fanSpeed: number // 1~100
}

export type blindTiltWebhookContext = deviceWebhookContext & {
  version: string
  calibrate: boolean
  group: boolean
  direction: string
  slidePosition: number // 0~100
  battery: number
}

export type humidifierWebhookContext = deviceWebhookContext & {
  temperature: number
  humidity: number
  scale: 'CELSIUS' | 'FAHRENHEIT'
}

export type humidifier2WebhookContext = deviceWebhookContext & {
  temperature: number
  humidity: number
  scale: 'CELSIUS' | 'FAHRENHEIT'
}

export type relaySwitch1Context = deviceWebhookContext & {
  online: boolean
  overTemperature: boolean
  switchStatus: 0 | 1
  version: string
}

export type relaySwitch1PMContext = deviceWebhookContext & {
  online: boolean
  overTemperature: boolean
  switchStatus: 0 | 1
  overload: boolean
  version: string
}

export type airPurifierVOCWebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export type airPurifierTableVOCWebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export type airPurifierPM25WebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export type airPurifierTablePM25WebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export type airPurifierWebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export type airPurifierTableWebhookContext = deviceWebhookContext & {
  power: string
  mode: number
  childLock: number
}

export interface infraredRemoteList {
  device: irdevice[]
}

export interface irdevice {
  deviceId?: string
  deviceName: string
  remoteType: string
  hubDeviceId: string
}

/**
 * Custom error class for API errors.
 */
class APIError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message)
    this.name = 'APIError'
  }
}

/**
 * The `SwitchBotOpenAPI` class provides methods to interact with the SwitchBot OpenAPI.
 * It allows you to retrieve device information, control devices, and manage webhooks.
 *
 * @extends EventEmitter
 *
 *
 * ```typescript
 * const switchBotAPI = new SwitchBotOpenAPI('your-token', 'your-secret');
 *
 * // Get devices
 * switchBotAPI.getDevices().then(response => {
 *   console.log(response);
 * }).catch(error => {
 *   console.error(error);
 * });
 *
 * // Control a device
 * switchBotAPI.controlDevice('device-id', 'turnOn', 'default').then(response => {
 *   console.log(response);
 * }).catch(error => {
 *   console.error(error);
 * });
 *
 * // Setup webhook
 * switchBotAPI.setupWebhook('http://your-webhook-url').then(() => {
 *   console.log('Webhook setup successfully');
 * }).catch(error => {
 *   console.error(error);
 * });
 * ```
 *
 * @param {string} token - The API token used for authentication.
 * @param {string} secret - The secret key used for signing requests.
 */
export class SwitchBotOpenAPI extends EventEmitter {
  private token: string
  private secret: string

  webhookEventListener?: Server | null = null

  /**
   * Creates an instance of the SwitchBot OpenAPI client.
   *
   * @param token - The API token used for authentication.
   * @param secret - The secret key used for signing requests.
   */
  constructor(token: string, secret: string, hostname?: string) {
    super()
    this.token = token
    this.secret = secret
    // Log instance creation and token (secret is hidden)
    this.emitLog('info', 'SwitchBotOpenAPI instance created')
    this.emitLog('debug', `Token: ${token}`)
    // Update baseURL if custom hostname provided
    if (hostname) {
      updateBaseURL(hostname)
    }
  }

  /**
   * Emits a log event with the specified log level and message.
   *
   * @param level - The severity level of the log (e.g., 'info', 'warn', 'error').
   * @param message - The log message to be emitted.
   */
  private async emitLog(level: string, message: string): Promise<void> {
    this.emit('log', { level, message })
  }

  /**
   * Generates the headers required for authentication with the SwitchBot OpenAPI.
   *
   * @param configToken - The token used for authorization.
   * @param configSecret - The secret key used to sign the request.
   * @returns An object containing the necessary headers:
   * - `Authorization`: The authorization token.
   * - `sign`: The HMAC-SHA256 signature of the token, timestamp, and nonce.
   * - `nonce`: A unique identifier for the request.
   * - `t`: The current timestamp in milliseconds.
   * - `Content-Type`: The content type of the request, set to 'application/json'.
   */
  private generateHeaders = (configToken: string, configSecret: string): { 'Authorization': string, 'sign': string, 'nonce': string, 't': string, 'Content-Type': string } => {
    const t = Date.now().toString()
    const nonce = randomUUID()
    const data = configToken + t + nonce
    const sign = crypto
      .createHmac('sha256', configSecret)
      .update(data)
      .digest('base64')

    return {
      'Authorization': configToken,
      'sign': sign,
      'nonce': nonce,
      't': t,
      'Content-Type': 'application/json',
    }
  }

  /**
   * Retrieves the list of devices from the SwitchBot OpenAPI.
   * @param token - (Optional) The token used for authentication. If not provided, the instance token will be used.
   * @param secret - (Optional) The secret used for authentication. If not provided, the instance secret will be used.
   * @returns {Promise<{ response: body, statusCode: number }>} A promise that resolves to an object containing the API response.
   * @throws {Error} Throws an error if the request to get devices fails.
   */
  async getDevices(token?: string, secret?: string): Promise<{ response: devices, statusCode: number }> {
    const url = urls.devicesURL
    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const { body, statusCode } = await request(url, { headers: this.generateHeaders(configToken, configSecret) })
      const response = await body.json() as devices
      this.emitLog('debug', `Got devices: ${JSON.stringify(response)}`)
      this.emitLog('debug', `statusCode: ${statusCode}`)
      return { response, statusCode }
    } catch (e: any) {
      this.emitLog('error', `Failed to get devices: ${e.message ?? e}`)
      throw new APIError(`Failed to get devices: ${e.message ?? e}`, e.statusCode)
    }
  }

  /**
   * Controls a device by sending a command to the SwitchBot API.
   *
   * @param deviceId - The ID of the device to control.
   * @param command - The command to send to the device.
   * @param parameter - The parameter for the command.
   * @param commandType - The type of the command (default is 'command').
   * @param token - (Optional) The token used for authentication. If not provided, the instance token will be used.
   * @param secret - (Optional) The secret used for authentication. If not provided, the instance secret will be used.
   * @returns A promise that resolves to an object containing the response body and status code.
   * @throws An error if the device control fails.
   */
  async controlDevice(
    deviceId: string,
    command: string,
    parameter: string,
    commandType: commandType = 'command',
    token?: string,
    secret?: string,
  ): Promise<{ response: pushResponseBody, statusCode: number }> {
    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      // Build request payload
      const payload: pushRequest = { command, parameter, commandType }
      const { body, statusCode } = await request(
        `${urls.devicesURL}/${deviceId}/commands`,
        {
          method: 'POST',
          headers: this.generateHeaders(configToken, configSecret),
          body: JSON.stringify(payload),
        },
      )
      const response = (await body.json()) as pushResponseBody
      this.emitLog('debug', `Controlled device: ${deviceId} with command: ${command} and parameter: ${parameter}`)
      this.emitLog('debug', `statusCode: ${statusCode}`)
      return { response, statusCode }
    } catch (e: any) {
      this.emitLog('error', `Failed to control device: ${e.message ?? e}`)
      throw new APIError(`Failed to control device: ${e.message ?? e}`, e.statusCode)
    }
  }

  /**
   * Retrieves the status of a specific device.
   *
   * @param deviceId - The unique identifier of the device.
   * @param token - (Optional) The token used for authentication. If not provided, the instance token will be used.
   * @param secret - (Optional) The secret used for authentication. If not provided, the instance secret will be used.
   * @returns A promise that resolves to an object containing the device status and the status code of the request.
   * @throws An error if the request fails.
   */
  async getDeviceStatus(deviceId: string, token?: string, secret?: string): Promise<{ response: deviceStatus, statusCode: deviceStatusRequest['statusCode'] }> {
    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const { body, statusCode } = await request(`${urls.devicesURL}/${deviceId}/status`, { headers: this.generateHeaders(configToken, configSecret) })
      const { body: response } = await body.json() as deviceStatusRequest
      this.emitLog('debug', `Got device status: ${deviceId}`)
      this.emitLog('debug', `statusCode: ${statusCode}`)
      return { response, statusCode }
    } catch (error: any) {
      this.emitLog('error', `Failed to get device status: ${error.message}`)
      throw new APIError(`Failed to get device status: ${error.message}`, error.statusCode)
    }
  }

  /**
   * Sets up a webhook listener and configures the webhook on the server.
   *
   * This method performs the following steps:
   * 1. Creates a local server to listen for incoming webhook events.
   * 2. Sends a request to set up the webhook with the provided URL.
   * 3. Sends a request to update the webhook configuration.
   * 4. Sends a request to query the current webhook URL.
   *
   * @param url - The URL to which the webhook events will be sent.
   * @param token - (Optional) The token used for authentication. If not provided, the instance token will be used.
   * @param secret - (Optional) The secret used for authentication. If not provided, the instance secret will be used.
   * @returns A promise that resolves when the webhook setup is complete.
   *
   * @throws Will log an error if any step in the webhook setup process fails.
   */
  async setupWebhook(url: string, token?: string, secret?: string): Promise<void> {
    try {
      // Close existing listener if any to avoid port conflicts
      if (this.webhookEventListener) {
        this.webhookEventListener.close()
        this.webhookEventListener = null
      }
      const xurl = new URL(url)
      const port = Number(xurl.port)
      const path = xurl.pathname
      this.webhookEventListener = createServer(async (request: IncomingMessage, response: ServerResponse) => {
        try {
          if (request.url === path && request.method === 'POST') {
            request.on('data', async (data) => {
              try {
                const body = JSON.parse(data)
                await this.emitLog('debug', `Received Webhook: ${JSON.stringify(body)}`)
                this.emit('webhookEvent', body)
              } catch (e: any) {
                await this.emitLog('error', `Failed to handle webhook event data, Error: ${e.message ?? e}`)
              }
            })
            response.writeHead(200, { 'Content-Type': 'text/plain' })
            response.end('OK')
          } else {
            await this.emitLog('error', `Invalid request received. URL:${request.url}, Method:${request.method}`)
            response.writeHead(403, { 'Content-Type': 'text/plain' })
            response.end(`NG`)
          }
        } catch (e: any) {
          await this.emitLog('error', `Failed to handle webhook event, Error: ${e.message ?? e}`)
        }
      }).listen(port || 80)
    } catch (e: any) {
      await this.emitLog('error', `Failed to create webhook listener, Error: ${e.message ?? e}`)
      throw new APIError(`Failed to create webhook listener: ${e.message ?? e}`, e.statusCode)
    }

    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const requestOptions = {
        method: 'POST',
        headers: this.generateHeaders(configToken, configSecret),
        body: JSON.stringify({
          action: 'setupWebhook',
          url,
          deviceList: 'ALL',
        }),
        timeout: 20000, // Increase timeout to 20 seconds
      }
      const { body, statusCode } = await requestWithRetry(urls.setupWebhook, requestOptions)
      const response: any = await body.json() as setupWebhookResponse['body']
      await this.emitLog('debug', `setupWebhook: url:${url}, body:${JSON.stringify(response)}, statusCode:${statusCode}`)
      if (statusCode !== 200 || response?.statusCode !== 100) {
        await this.emitLog('error', `Failed to configure webhook. Existing webhook well be overridden. HTTP:${statusCode} API:${response?.statusCode} message:${response?.message}`)
      }
    } catch (e: any) {
      await this.emitLog('error', `Failed to configure webhook, Error: ${e.message ?? e}`)
      throw new APIError(`Failed to configure webhook: ${e.message ?? e}`, e.statusCode)
    }

    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const { body, statusCode } = await request(urls.updateWebhook, {
        method: 'POST',
        headers: this.generateHeaders(configToken, configSecret),
        body: JSON.stringify({
          action: 'updateWebhook',
          config: {
            url,
            enable: true,
          },
        }),
      })
      const response: any = await body.json() as updateWebhookResponse['body']
      await this.emitLog('debug', `updateWebhook: url:${url}, body:${JSON.stringify(response)}, statusCode:${statusCode}`)
      if (statusCode !== 200 || response?.statusCode !== 100) {
        await this.emitLog('error', `Failed to update webhook. HTTP:${statusCode} API:${response?.statusCode} message:${response?.message}`)
      }
    } catch (e: any) {
      await this.emitLog('error', `Failed to update webhook, Error: ${e.message ?? e}`)
      throw new APIError(`Failed to update webhook: ${e.message ?? e}`, e.statusCode)
    }

    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const { body, statusCode } = await request(urls.queryWebhook, {
        method: 'POST',
        headers: this.generateHeaders(configToken, configSecret),
        body: JSON.stringify({
          action: 'queryUrl',
        }),
      })
      const response: any = await body.json() as queryWebhookResponse['body']
      await this.emitLog('debug', `queryWebhook: body:${JSON.stringify(response)}, statusCode:${statusCode}`)
      if (statusCode !== 200 || response?.statusCode !== 100) {
        await this.emitLog('error', `Failed to query webhook. HTTP:${statusCode} API:${response?.statusCode} message:${response?.message}`)
      } else {
        await this.emitLog('info', `Listening webhook on ${response?.body?.urls[0]}`)
      }
    } catch (e: any) {
      await this.emitLog('error', `Failed to query webhook, Error: ${e.message ?? e}`)
      throw new APIError(`Failed to query webhook: ${e.message ?? e}`, e.statusCode)
    }
  }

  /**
   * Deletes a webhook by sending a request to the specified URL.
   *
   * @param url - The URL of the webhook to be deleted.
   * @param token - (Optional) The token used for authentication. If not provided, the instance token will be used.
   * @param secret - (Optional) The secret used for authentication. If not provided, the instance secret will be used.
   * @returns A promise that resolves when the webhook is successfully deleted.
   *
   * @throws Will log an error if the deletion fails.
   */
  async deleteWebhook(url: string, token?: string, secret?: string): Promise<void> {
    try {
      const configToken = token || this.token
      const configSecret = secret || this.secret
      const { body, statusCode } = await request(urls.deleteWebhook, {
        method: 'POST',
        headers: this.generateHeaders(configToken, configSecret),
        body: JSON.stringify({
          action: 'deleteWebhook',
          url,
        }),
      })
      const response: any = await body.json() as deleteWebhookResponse['body']
      await this.emitLog('debug', `deleteWebhook: url:${url}, body:${JSON.stringify(response)}, statusCode:${statusCode}`)
      if (statusCode !== 200 || response?.statusCode !== 100) {
        await this.emitLog('error', `Failed to delete webhook. HTTP:${statusCode} API:${response?.statusCode} message:${response?.message}`)
      } else {
        await this.emitLog('info', 'Unregistered webhook to close listening.')
        // Close listener server
        if (this.webhookEventListener) {
          this.webhookEventListener.close()
          this.webhookEventListener = null
        }
      }
    } catch (e: any) {
      await this.emitLog('error', `Failed to delete webhook, Error: ${e.message ?? e}`)
      throw new APIError(`Failed to delete webhook: ${e.message ?? e}`, e.statusCode)
    }
  }
}

async function requestWithRetry(url: string, options: any, retries: number = 3): Promise<any> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await request(url, options)
    } catch (error: any) {
      if (attempt === retries) {
        throw error
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt)) // Exponential backoff
    }
  }
}
