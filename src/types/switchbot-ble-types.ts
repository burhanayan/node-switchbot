export const SwitchBotBLEModel = {
  Bot: 'H',
  Curtain: 'c',
  Curtain3: '{',
  Humidifier: 'e',
  Humidifier2: '#',
  Meter: 'T',
  MeterPlus: 'i',
  MeterPro: '4',
  MeterProCO2: '5',
  Hub2: 'v',
  Hub3: 'V',
  OutdoorMeter: 'w',
  MotionSensor: 's',
  ContactSensor: 'd',
  ColorBulb: 'u',
  StripLight: 'r',
  PlugMiniUS: 'g',
  PlugMiniJP: 'j',
  Lock: 'o',
  LockPro: '$',
  CeilingLight: 'q',
  CeilingLightPro: 'n',
  BlindTilt: 'x',
  Leak: '&',
  Keypad: 'y',
  RelaySwitch1: ';',
  RelaySwitch1PM: '<',
  Remote: 'b',
  Unknown: 'Unknown',
  AirPurifier: '+',
  AirPurifierTable: '7',
} as const

// Placeholder objects for modelName and modelFriendlyName.
// Replace with actual mappings if needed.
export const SwitchBotBLEModelName = {
  
} as const
export const SwitchBotBLEModelFriendlyName = {} as const

export const BLEServiceData = {
  model: SwitchBotBLEModel,
  modelName: SwitchBotBLEModelName,
  modelFriendlyName: SwitchBotBLEModelFriendlyName,
} as const

export type BLEServiceDataType = typeof BLEServiceData[keyof typeof BLEServiceData]

export type SwitchBotBLEModelType = typeof SwitchBotBLEModel[keyof typeof SwitchBotBLEModel]
