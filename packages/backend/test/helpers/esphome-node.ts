/**
 * PROVISIONAL fixtures: HA discovery configs modelled on the first real test
 * node, `canopy-node-01` (ESP32, ESPHome 2026.11.2). Replace or extend them
 * with the messages captured from the node itself
 * (`mosquitto_sub -t 'homeassistant/#' -v`).
 *
 * Built from ESPHome's own source (components/mqtt, `dev`, read 2026-12-11),
 * not from a capture:
 *  - one config per entity, on
 *    `homeassistant/<component>/<node name>/<object_id>/config`, retained;
 *  - short keys, because `use_abbreviations` defaults to true;
 *  - no `~` base topic: topics are written out in full;
 *  - `uniq_id` is `ESP<component><object_id>` (the default, "legacy",
 *    generator);
 *  - `dev.ids` is the MAC address as a single string, not a list;
 *  - `dev.name` is the friendly name, or the node name without one;
 *  - `avty_t` is `<topic_prefix>/status`, and the default "online"/"offline"
 *    payloads are left out.
 *
 * Guesses, to check against the capture: the MAC's exact format, the `sw`
 * and `mdl` strings, the order of keys, and whether `name` is the entity's
 * name alone.
 */
const NODE = "canopy-node-01";
const MAC = "a0b1c2d3e4f5";

const device = {
  ids: MAC,
  name: NODE,
  sw: "2026.11.2 (config hash 0x1234abcd)",
  mdl: "esp32dev",
  mf: "Espressif",
  cns: [["mac", MAC]],
};

export interface FixtureMessage {
  topic: string;
  payload: Buffer;
}

function sensor(objectId: string, name: string, deviceClass: string, unit: string, decimals: number): FixtureMessage {
  return {
    topic: `homeassistant/sensor/${NODE}/${objectId}/config`,
    payload: Buffer.from(JSON.stringify({
      sug_dsp_prc: decimals,
      unit_of_meas: unit,
      stat_cla: "measurement",
      name,
      dev_cla: deviceClass,
      stat_t: `${NODE}/sensor/${objectId}/state`,
      avty_t: `${NODE}/status`,
      uniq_id: `ESPsensor${objectId}`,
      dev: device,
    })),
  };
}

/** The six sensors the node announces. Its two soil-probe power switches are `internal: true`, so not announced. */
export const ESPHOME_NODE_SENSORS: readonly FixtureMessage[] = [
  sensor("air_temperature", "Air Temperature", "temperature", "°C", 2),
  sensor("air_humidity", "Air Humidity", "humidity", "%", 1),
  sensor("light", "Light", "illuminance", "lx", 1),
  sensor("soil_temperature", "Soil Temperature", "temperature", "°C", 2),
  sensor("soil_1_voltage", "Soil 1 Voltage", "voltage", "V", 3),
  sensor("soil_2_voltage", "Soil 2 Voltage", "voltage", "V", 3),
];

/** A switch as ESPHome announces one, for the actuator path. */
export const ESPHOME_NODE_SWITCH: FixtureMessage = {
  topic: `homeassistant/switch/${NODE}/relay/config`,
  payload: Buffer.from(JSON.stringify({
    name: "Relay",
    stat_t: `${NODE}/switch/relay/state`,
    cmd_t: `${NODE}/switch/relay/command`,
    avty_t: `${NODE}/status`,
    uniq_id: "ESPswitchrelay",
    dev: device,
  })),
};

export const ESPHOME_NODE = { name: NODE, mac: MAC };
