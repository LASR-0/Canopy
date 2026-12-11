/**
 * PROVISIONAL fixtures: HA discovery configs modelled on the first real test
 * node, `canopy-node-01` (ESP32, ESPHome 2026.11.2). Replace or extend them
 * with the messages captured from the node itself
 * (`mosquitto_sub -t 'homeassistant/#' -v`).
 *
 * From the node's boot log (its config dump, 2026-12-11), so taken as fact:
 *  - node name `canopy-node-01`, friendly name `Canopy Node 01`;
 *  - MAC b0:cb:d8:d7:2f:a4;
 *  - the six entity names below; Light is `illuminance` in lx, and both soil
 *    voltages are `voltage` in V;
 *  - Soil 1 Power and Soil 2 Power are `internal: true`, so not announced,
 *    and the node has no other switch.
 *
 * From ESPHome's own source (components/mqtt, `dev` branch, read
 * 2026-12-11), not yet seen on the wire:
 *  - one config per entity, on
 *    `homeassistant/<component>/<node name>/<object_id>/config`, retained;
 *  - short keys, because `use_abbreviations` defaults to true;
 *  - no `~` base topic: topics are written out in full;
 *  - state on `<node name>/<component>/<object_id>/state`, availability on
 *    `<node name>/status`, with the default "online"/"offline" left out;
 *  - `uniq_id` is `ESP<component><object_id>` (the default, "legacy",
 *    generator);
 *  - `dev.ids` is the MAC as one string without colons, not a list;
 *  - `dev.name` is the friendly name.
 *
 * Still guesses, to check against the capture: each object id (taken to be
 * the entity name in snake case), the temperature and humidity device
 * classes (the SHT4x and dallas_temp defaults; the boot log did not print
 * them), the `sw`, `mdl` and `sug_dsp_prc` values, and the order of keys.
 */
const NODE = "canopy-node-01";
const FRIENDLY_NAME = "Canopy Node 01";
const MAC = "b0cbd8d72fa4";

const device = {
  ids: MAC,
  name: FRIENDLY_NAME,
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

/** Everything the node announces: six sensors, and no switch. */
export const ESPHOME_NODE_SENSORS: readonly FixtureMessage[] = [
  sensor("air_temperature", "Air Temperature", "temperature", "°C", 2),
  sensor("air_humidity", "Air Humidity", "humidity", "%", 1),
  sensor("light", "Light", "illuminance", "lx", 1),
  sensor("soil_temperature", "Soil Temperature", "temperature", "°C", 2),
  sensor("soil_1_voltage", "Soil 1 Voltage", "voltage", "V", 3),
  sensor("soil_2_voltage", "Soil 2 Voltage", "voltage", "V", 3),
];

/** `node` is in every topic; `name` is what the device is called in Canopy. */
export const ESPHOME_NODE = { node: NODE, name: FRIENDLY_NAME, mac: MAC };
