# Using the Controllers

The `Controllers` document provides an overview of managing SwitchBot devices using various controllers. Currently, it includes the `BotController` class, which combines Bluetooth Low Energy (BLE) and OpenAPI functionality. This document will be updated as new controllers are added.

## BotController

### Features

- **BLE-First Logic**: Attempts to use BLE for device control first, falling back to OpenAPI if BLE is unavailable.
- **Mode Selection**: Allows forcing BLE-only or OpenAPI-only modes.
- **Unified Interface**: Provides a single interface for controlling SwitchBot devices.

### Installation

Ensure you have the required dependencies installed:

```bash
npm install
```

Build the project:

```bash
npm run build
```

### Importing the BotController

To use the `BotController`, import it along with the required dependencies:

```typescript
import { BotController } from './devices/bot-controller.js'
import { SwitchBotBLE } from './switchbot-ble.js'
import { SwitchBotOpenAPI } from './switchbot-openapi.js'
```

### Initialization

Create instances of `SwitchBotBLE` and `SwitchBotOpenAPI`, then initialize the `BotController`:

```typescript
const ble = new SwitchBotBLE()
const openAPI = new SwitchBotOpenAPI('your-token', 'your-secret')

new BotController(openAPI, ble, {
  useBLEOnly: false, // Optional: Force BLE-only mode
  useOpenAPIOnly: false, // Optional: Force OpenAPI-only mode
})
```

### Methods

#### `turnOn(deviceId: string): Promise<void>`

Turns on a SwitchBot device.

```typescript
await botController.turnOn('device-id')
```

#### `turnOff(deviceId: string): Promise<void>`

Turns off a SwitchBot device.

```typescript
await botController.turnOff('device-id')
```

#### `press(deviceId: string): Promise<void>`

Simulates a press action on a SwitchBot device.

```typescript
await botController.press('device-id')
```

### Mode Selection

#### BLE-Only Mode

To force BLE-only mode, set `useBLEOnly` to `true` during initialization:

```typescript
new BotController(openAPI, ble, {
  useBLEOnly: true,
})
```

#### OpenAPI-Only Mode

To force OpenAPI-only mode, set `useOpenAPIOnly` to `true` during initialization:

```typescript
new BotController(openAPI, ble, {
  useOpenAPIOnly: true,
})
```

### Error Handling

The `BotController` automatically falls back to OpenAPI if BLE fails. However, you can handle errors explicitly:

```typescript
try {
  await botController.turnOn('device-id')
} catch (error) {
  console.error('Failed to control device:', error)
}
```

### Conclusion

The `BotController` class simplifies the process of managing SwitchBot devices by combining BLE and OpenAPI functionality into a single interface. Use the provided methods and options to control your devices effectively.

## Future Updates

This document will be updated as new controllers are added to the project.
