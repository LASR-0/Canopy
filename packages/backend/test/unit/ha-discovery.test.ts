/**
 * Unit — HA discovery in the forms real firmware sends (Phase 10)
 *
 * Home Assistant lets a discovery payload shorten its keys and write a
 * repeated topic stem once as `~`. ESPHome and Tasmota send the short keys,
 * and a parser that reads only full names pairs their boards with no topics:
 * nothing is ingested, nothing can be commanded, and nothing errors.
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import { expandHaDiscovery } from "../../src/device-manager/adapters/ha-abbreviations.js";
import { mergeCapabilities, parseHaDiscovery, encodeGenericMqttCommand } from "../../src/device-manager/adapters/generic-mqtt.js";
import type { ActuatorCapability, Capability, SensorCapability } from "@canopy/shared-types";
import { ESPHOME_NODE, ESPHOME_NODE_SENSORS } from "../helpers/esphome-node.js";

const json = (value: unknown) => Buffer.from(JSON.stringify(value));

/**
 * A switch as ESPHome announces one, on a board other than canopy-node-01
 * (whose only switches are internal and never announced). Not captured:
 * built after canopy-node-01's sensors, so a guess until a board with a
 * switch is on the broker.
 */
const ESPHOME_SWITCH = {
  topic: "homeassistant/switch/tent-board/relay/config",
  payload: json({
    name: "Relay",
    stat_t: "tent-board/switch/relay/state",
    cmd_t: "tent-board/switch/relay/command",
    avty_t: "tent-board/status",
    uniq_id: "ESPswitchrelay",
    dev: { ids: "a0b1c2d3e4f5", name: "Tent Board", sw: "2026.11.2 (config hash 0x1234abcd)", mdl: "esp32dev", mf: "Espressif" },
  }),
};

describe("expandHaDiscovery", () => {
  it("leaves a payload already in full form as it is", () => {
    const full = {
      name: "Temp",
      device_class: "temperature",
      state_topic: "a/b/state",
      device: { identifiers: ["x"], name: "Board", manufacturer: "M", model: "N", sw_version: "1" },
    };
    expect(expandHaDiscovery(full)).toEqual(full);
  });

  it("expands top-level, device, origin and availability keys", () => {
    expect(expandHaDiscovery({
      stat_t: "s",
      cmd_t: "c",
      dev_cla: "temperature",
      unit_of_meas: "°C",
      uniq_id: "u",
      avty_t: "a",
      pl_on: "1",
      pl_off: "0",
      dev: { ids: "mac", name: "Board", mf: "Espressif", mdl: "esp32dev", sw: "2026.11.2" },
      o: { name: "fw", sw: "1.0", url: "https://example.invalid" },
      avty: [{ t: "board/status", pl_avail: "up" }],
    })).toEqual({
      state_topic: "s",
      command_topic: "c",
      device_class: "temperature",
      unit_of_measurement: "°C",
      unique_id: "u",
      availability_topic: "a",
      payload_on: "1",
      payload_off: "0",
      device: { identifiers: "mac", name: "Board", manufacturer: "Espressif", model: "esp32dev", sw_version: "2026.11.2" },
      origin: { name: "fw", sw_version: "1.0", support_url: "https://example.invalid" },
      availability: [{ topic: "board/status", payload_available: "up" }],
    });
  });

  it("lets an abbreviation win over its full name when both are sent, as Home Assistant does", () => {
    expect(expandHaDiscovery({ state_topic: "full", stat_t: "short" })).toEqual({ state_topic: "short" });
  });

  it("substitutes the ~ base at the start or end of every topic, and removes it", () => {
    expect(expandHaDiscovery({
      "~": "tent/board",
      stat_t: "~/state",
      cmd_t: "~/set",
      json_attr_t: "prefix/~",
      name: "~ not a topic",
      avty: [{ t: "~/status" }],
    })).toEqual({
      state_topic: "tent/board/state",
      command_topic: "tent/board/set",
      json_attributes_topic: "prefix/tent/board",
      name: "~ not a topic",
      availability: [{ topic: "tent/board/status" }],
    });
  });

  it("does not change its input", () => {
    const input = { "~": "base", stat_t: "~/s", dev: { ids: "x" }, avty: [{ t: "~/a" }] };
    const copy = structuredClone(input);
    expandHaDiscovery(input);
    expect(input).toEqual(copy);
  });

  it("treats only Home Assistant's own abbreviations as abbreviations", () => {
    expect(expandHaDiscovery({ constructor: "x", toString: "y" })).toEqual({ constructor: "x", toString: "y" });
  });
});

describe("parseHaDiscovery — short keys pair exactly as full ones do", () => {
  const sensorFull = {
    name: "Temperature",
    unique_id: "ESPsensortemperature",
    device_class: "temperature",
    unit_of_measurement: "°C",
    state_topic: "tent-board/sensor/temperature/state",
    device: { identifiers: "a0b1c2d3e4f5", name: "Tent Board", model: "esp32dev", manufacturer: "Espressif", sw_version: "2026.11.2" },
  };
  const sensorShort = {
    name: "Temperature",
    uniq_id: "ESPsensortemperature",
    dev_cla: "temperature",
    unit_of_meas: "°C",
    stat_t: "tent-board/sensor/temperature/state",
    dev: { ids: "a0b1c2d3e4f5", name: "Tent Board", mdl: "esp32dev", mf: "Espressif", sw: "2026.11.2" },
  };
  const sensorBase = { ...sensorShort, "~": "tent-board/sensor/temperature", stat_t: "~/state" };

  const switchFull = {
    name: "Relay",
    state_topic: "tent-board/switch/relay/state",
    command_topic: "tent-board/switch/relay/command",
    payload_on: "1",
    payload_off: "0",
    state_on: "on",
    state_off: "off",
    device: { identifiers: ["a0b1c2d3e4f5"], name: "Tent Board" },
  };
  const switchShort = {
    name: "Relay",
    stat_t: "tent-board/switch/relay/state",
    cmd_t: "tent-board/switch/relay/command",
    pl_on: "1",
    pl_off: "0",
    stat_on: "on",
    stat_off: "off",
    dev: { ids: ["a0b1c2d3e4f5"], name: "Tent Board" },
  };
  const switchBase = { ...switchShort, "~": "tent-board/switch/relay", stat_t: "~/state", cmd_t: "~/command" };

  const parse = (component: string, objectId: string, config: object) =>
    parseHaDiscovery(`homeassistant/${component}/tent-board/${objectId}/config`, json(config), "ws-1");

  it("a sensor", () => {
    const full = parse("sensor", "temperature", sensorFull);
    expect(full?.capabilities).toHaveLength(1);
    expect(parse("sensor", "temperature", sensorShort)).toEqual(full);
    expect(parse("sensor", "temperature", sensorBase)).toEqual(full);
  });

  it("a switch", () => {
    const full = parse("switch", "relay", switchFull);
    expect(full?.capabilities).toHaveLength(1);
    expect(parse("switch", "relay", switchShort)).toEqual(full);
    expect(parse("switch", "relay", switchBase)).toEqual(full);
  });

  it("a light's brightness channel", () => {
    const full = parse("light", "strip", { ...switchFull, brightness: true, brightness_command_topic: "b/set", brightness_scale: 100 });
    const short = parse("light", "strip", { ...switchShort, brightness: true, bri_cmd_t: "b/set", bri_scl: 100 });
    expect(full?.capabilities[0]).toMatchObject({ variable: true, brightnessCommandTopic: "b/set", brightnessScale: 100 });
    expect(short).toEqual(full);
  });

  it("reads the board's model and firmware from the short device keys", () => {
    expect(parse("sensor", "temperature", sensorShort)).toMatchObject({ model: "esp32dev", firmware: "2026.11.2" });
  });

  it("refuses a payload that is not a JSON object", () => {
    expect(parse("sensor", "temperature", [1, 2])).toBeNull();
    expect(parseHaDiscovery("homeassistant/sensor/tent-board/temperature/config", Buffer.from("42"), "ws-1")).toBeNull();
  });
});

describe("parseHaDiscovery — canopy-node-01, captured", () => {
  const parsed = ESPHOME_NODE_SENSORS.map(({ topic, payload }) => parseHaDiscovery(topic, payload, "ws-1"));
  const merged = parsed.reduce<Capability[]>((caps, device) => mergeCapabilities(caps, device?.capabilities ?? []), []);
  const byChannel = (channel: string) => merged.find((c) => c.channel === channel) as SensorCapability | undefined;

  it("groups every entity by the board's identifiers, not its node id", () => {
    for (const device of parsed) expect(device?.discoveryKey).toBe(`ha:${ESPHOME_NODE.mac}`);
  });

  it("names the device from device.name, whichever entity arrives first", () => {
    for (const device of parsed) expect(device?.name).toBe(ESPHOME_NODE.name);
  });

  it("gives every sensor the state topic it declared", () => {
    expect(merged).toHaveLength(ESPHOME_NODE_SENSORS.length);
    for (const cap of merged) {
      expect(cap.kind).toBe("sensor");
      expect(cap.stateTopic).toBe(`${ESPHOME_NODE.node}/sensor/${cap.channel}/state`);
    }
  });

  it("maps the climate and light sensors", () => {
    expect(byChannel("air_temperature")).toMatchObject({ metric: "temperature", unit: "C" });
    expect(byChannel("soil_temperature")).toMatchObject({ metric: "temperature", unit: "C" });
    expect(byChannel("air_humidity")).toMatchObject({ metric: "humidity", unit: "percent" });
    expect(byChannel("light")).toMatchObject({ metric: "lux", unit: "lux" });
  });

  it("maps the raw soil probe readings to voltage, not temperature", () => {
    expect(byChannel("soil_1_voltage")).toMatchObject({ metric: "voltage", unit: "V" });
    expect(byChannel("soil_2_voltage")).toMatchObject({ metric: "voltage", unit: "V" });
  });

  it("comes to temperature ×2, humidity, lux and voltage ×2, on one device", () => {
    const tally = merged.map((c) => (c.kind === "sensor" ? `${c.metric}:${c.unit}` : c.kind)).sort();
    expect(tally).toEqual(["humidity:percent", "lux:lux", "temperature:C", "temperature:C", "voltage:V", "voltage:V"]);
    expect(new Set(parsed.map((d) => d?.discoveryKey)).size).toBe(1);
  });

  it("announces no switch: its soil-probe power switches are internal", () => {
    expect(ESPHOME_NODE_SENSORS.every(({ topic }) => topic.startsWith("homeassistant/sensor/"))).toBe(true);
  });

  it("can command an ESPHome switch announced with short keys", () => {
    const device = parseHaDiscovery(ESPHOME_SWITCH.topic, ESPHOME_SWITCH.payload, "ws-1");
    const relay = device?.capabilities[0] as ActuatorCapability;
    expect(relay.stateTopic).toBe("tent-board/switch/relay/state");
    expect(encodeGenericMqttCommand(relay, { op: "on" })).toEqual({ ok: true, command: { topic: "tent-board/switch/relay/command", payload: "ON" } });
  });
});

describe("parseHaDiscovery — a sensor Canopy cannot name is skipped, not guessed", () => {
  afterEach(() => vi.restoreAllMocks());

  const board = { ids: ESPHOME_NODE.mac, name: ESPHOME_NODE.name };
  const sensor = (objectId: string, extra: Record<string, unknown>) =>
    parseHaDiscovery(
      `homeassistant/sensor/${ESPHOME_NODE.node}/${objectId}/config`,
      json({ name: objectId, stat_t: `${ESPHOME_NODE.node}/sensor/${objectId}/state`, dev: board, ...extra }),
      "ws-1",
    );

  it("gives an unrecognised device_class no capability, and no fake temperature", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    // What an ESPHome board announces for Wi-Fi signal and uptime.
    for (const [objectId, deviceClass, unit] of [["wifi_signal", "signal_strength", "dBm"], ["uptime", "duration", "s"]] as const) {
      const device = sensor(objectId, { dev_cla: deviceClass, unit_of_meas: unit });
      expect(device?.capabilities).toEqual([]);
    }
  });

  it("skips a sensor that declares no device_class", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(sensor("mystery", {})?.capabilities).toEqual([]);
  });

  it("does not take a built-in object key for a device class", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(sensor("odd", { dev_cla: "constructor" })?.capabilities).toEqual([]);
    expect(sensor("odd", { dev_cla: "toString" })?.capabilities).toEqual([]);
  });

  it("still pairs the entity with its board, so it adds nothing rather than a device of its own", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const skipped = sensor("wifi_signal", { dev_cla: "signal_strength" });
    expect(skipped?.discoveryKey).toBe(`ha:${ESPHOME_NODE.mac}`);
    const known = sensor("air_temperature", { dev_cla: "temperature" })?.capabilities ?? [];
    expect(mergeCapabilities(known, skipped?.capabilities ?? [])).toEqual(known);
  });

  it("says why in the log, so a missing sensor can be explained", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    sensor("wifi_signal", { dev_cla: "signal_strength" });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('device_class "signal_strength" is not one Canopy reads'));
  });

  it("does not log for a sensor it maps, or for other components", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const { topic, payload } of ESPHOME_NODE_SENSORS) parseHaDiscovery(topic, payload, "ws-1");
    parseHaDiscovery(ESPHOME_SWITCH.topic, ESPHOME_SWITCH.payload, "ws-1");
    expect(warn).not.toHaveBeenCalled();
  });
});
