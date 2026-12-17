/**
 * HA discovery configs from the first real test node, `canopy-node-01`
 * (ESP32, ESPHome 2026.11.2), captured from the broker on 2026-12-11 as it
 * paired with a dev controller. Each payload is the node's own, key for key
 * and in its order: `JSON.stringify` of these objects gives back the exact
 * bytes it sent.
 *
 * What the capture showed:
 *  - one config per entity, on
 *    `homeassistant/<component>/<node name>/<object_id>/config`, and nothing
 *    on device-based discovery (`homeassistant/device/…`);
 *  - short keys (`use_abbreviations` defaults to true), and no `~` base:
 *    topics are written out in full;
 *  - state on `<node name>/<component>/<object_id>/state`, availability on
 *    `<node name>/status` with the default "online"/"offline" left out;
 *  - object ids are the entity names in snake case; `uniq_id` is
 *    `ESP<component><object_id>`;
 *  - `dev.ids` is the MAC as one string without colons, `dev.name` the
 *    friendly name, and `dev.cns` the MAC again as a connection;
 *  - an icon (`ic`) on the entities that have one, and none on the soil
 *    temperature and voltages;
 *  - Soil 1 Power and Soil 2 Power are `internal: true`, so not announced:
 *    the node announces six sensors and no switch.
 *
 * Alongside them, not fixtures here: `esphome/discover/canopy-node-01`
 * (ESPHome's own announcement: ip, name, friendly_name, port 6053, version,
 * mac, platform, board, network), sent just before the configs.
 */
const NODE = "canopy-node-01";
const FRIENDLY_NAME = "Canopy Node 01";
const MAC = "b0cbd8d72fa4";

const device = {
  ids: MAC,
  name: FRIENDLY_NAME,
  sw: "2026.11.2 (config hash 0x0f00271a)",
  mdl: "esp32dev",
  mf: "Espressif",
  cns: [["mac", MAC]],
};

export interface FixtureMessage {
  topic: string;
  payload: Buffer;
}

function captured(objectId: string, config: Record<string, unknown>): FixtureMessage {
  return {
    topic: `homeassistant/sensor/${NODE}/${objectId}/config`,
    payload: Buffer.from(JSON.stringify(config)),
  };
}

/** Everything the node announces: six sensors, and no switch. */
export const ESPHOME_NODE_SENSORS: readonly FixtureMessage[] = [
  captured("air_temperature", {
    sug_dsp_prc: 2,
    unit_of_meas: "°C",
    stat_cla: "measurement",
    name: "Air Temperature",
    ic: "mdi:thermometer",
    dev_cla: "temperature",
    stat_t: "canopy-node-01/sensor/air_temperature/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorair_temperature",
    dev: device,
  }),
  captured("air_humidity", {
    sug_dsp_prc: 2,
    unit_of_meas: "%",
    stat_cla: "measurement",
    name: "Air Humidity",
    ic: "mdi:water-percent",
    dev_cla: "humidity",
    stat_t: "canopy-node-01/sensor/air_humidity/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorair_humidity",
    dev: device,
  }),
  captured("light", {
    sug_dsp_prc: 1,
    unit_of_meas: "lx",
    stat_cla: "measurement",
    name: "Light",
    ic: "mdi:brightness-6",
    dev_cla: "illuminance",
    stat_t: "canopy-node-01/sensor/light/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorlight",
    dev: device,
  }),
  captured("soil_temperature", {
    sug_dsp_prc: 1,
    unit_of_meas: "°C",
    stat_cla: "measurement",
    name: "Soil Temperature",
    dev_cla: "temperature",
    stat_t: "canopy-node-01/sensor/soil_temperature/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorsoil_temperature",
    dev: device,
  }),
  captured("soil_1_voltage", {
    sug_dsp_prc: 2,
    unit_of_meas: "V",
    stat_cla: "measurement",
    name: "Soil 1 Voltage",
    dev_cla: "voltage",
    stat_t: "canopy-node-01/sensor/soil_1_voltage/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorsoil_1_voltage",
    dev: device,
  }),
  captured("soil_2_voltage", {
    sug_dsp_prc: 2,
    unit_of_meas: "V",
    stat_cla: "measurement",
    name: "Soil 2 Voltage",
    dev_cla: "voltage",
    stat_t: "canopy-node-01/sensor/soil_2_voltage/state",
    avty_t: "canopy-node-01/status",
    uniq_id: "ESPsensorsoil_2_voltage",
    dev: device,
  }),
];

/** `node` is in every topic; `name` is what the device is called in Canopy. */
export const ESPHOME_NODE = { node: NODE, name: FRIENDLY_NAME, mac: MAC };
