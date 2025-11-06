/* Copyright(C) 2024, donavanbecker (https://github.com/donavanbecker). All rights reserved.
 *
 * index.ts: Switchbot BLE API registration.
 */
// Primary module exports
export { BotController } from './devices/bot-controller.js'
export { RobotVacuumController } from './devices/robot-vacuum-controller.js'
export { updateBaseURL, urls } from './settings.js'
export * from './switchbot-ble.js'
export * from './switchbot-openapi.js'
