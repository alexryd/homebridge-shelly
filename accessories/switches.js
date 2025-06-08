
module.exports = homebridge => {
  const Accessory = homebridge.hap.Accessory
  const SwitchAbility = require('../abilities/switch')(homebridge)
  const { ShellyRelayAccessory } = require('./base')(homebridge)

  class ShellyRelaySwitchAccessory extends ShellyRelayAccessory {
    constructor(device, index, config, log, powerMeterIndex = false) {
      super('switch', device, index, config, log)

      this.abilities.push(new SwitchAbility(
        'relay' + index,
        this.setRelay.bind(this)
      ))

      if (powerMeterIndex !== false) {
        this.addPowerMeter('power' + powerMeterIndex)
      }
    }

    get category() {
      // Fallback: Verwende 1 = OTHER, falls SWITCH nicht vorhanden ist
      const category = Accessory?.Categories?.SWITCH ?? Accessory?.Categories?.OTHER ?? 1
      return category
    }
  }

  return {
    ShellyRelaySwitchAccessory,
  }
}
