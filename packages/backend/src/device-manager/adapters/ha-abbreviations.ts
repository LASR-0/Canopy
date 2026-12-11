/**
 * Home Assistant's MQTT discovery abbreviations, and the `~` base topic.
 *
 * Discovery payloads may shorten their keys (`stat_t` for `state_topic`,
 * `dev` for `device`, `ids` for `identifiers`) and may write a repeated topic
 * stem once as `~`. ESPHome and Tasmota both send short keys, so a parser that
 * reads only the full names pairs their boards with no topics at all.
 *
 * The tables are copied from Home Assistant's own list, not written from
 * memory: homeassistant/components/mqtt/abbreviations.py on the `dev` branch,
 * fetched 2026-12-11, when `dev` was at c2ed74770fd4. Regenerate them from that
 * file rather than editing by hand. Keys Canopy never reads are kept too, so
 * the expansion is HA's and not a guess at the subset that matters today.
 *
 * Expansion follows homeassistant/components/mqtt/discovery.py:
 * `_replace_all_abbreviations` (the payload, each `availability` entry, the
 * `origin` and the `device`), then `_replace_topic_base`. Device-based
 * discovery (`cmps`, child devices) is not expanded: Canopy does not read
 * that form.
 */

/** Top-level keys (and keys inside each `availability` entry). */
export const HA_ABBREVIATIONS: Readonly<Record<string, string>> = {
  "act_t": "action_topic",
  "act_tpl": "action_template",
  "act_stat_t": "activity_state_topic",
  "act_val_tpl": "activity_value_template",
  "atype": "automation_type",
  "av_tones": "available_tones",
  "avty": "availability",
  "avty_mode": "availability_mode",
  "avty_t": "availability_topic",
  "avty_tpl": "availability_template",
  "b_tpl": "blue_template",
  "bri_cmd_tpl": "brightness_command_template",
  "bri_cmd_t": "brightness_command_topic",
  "bri_scl": "brightness_scale",
  "bri_stat_t": "brightness_state_topic",
  "bri_tpl": "brightness_template",
  "bri_val_tpl": "brightness_value_template",
  "cdevs": "child_devices",
  "clsd_tilt_pos": "closed_tilt_positions",
  "cln_segmnts_cmd_t": "clean_segments_command_topic",
  "cln_segmnts_cmd_tpl": "clean_segments_command_template",
  "clr_temp_cmd_tpl": "color_temp_command_template",
  "clrm_stat_t": "color_mode_state_topic",
  "clrm_val_tpl": "color_mode_value_template",
  "clr_temp_cmd_t": "color_temp_command_topic",
  "clr_temp_k": "color_temp_kelvin",
  "clr_temp_stat_t": "color_temp_state_topic",
  "clr_temp_tpl": "color_temp_template",
  "clr_temp_val_tpl": "color_temp_value_template",
  "cmd_off_tpl": "command_off_template",
  "cmd_on_tpl": "command_on_template",
  "cmd_t": "command_topic",
  "cmd_tpl": "command_template",
  "cmps": "components",
  "cod_arm_req": "code_arm_required",
  "cod_dis_req": "code_disarm_required",
  "cod_form": "code_format",
  "cod_trig_req": "code_trigger_required",
  "cont_type": "content_type",
  "curr_hum_t": "current_humidity_topic",
  "curr_hum_tpl": "current_humidity_template",
  "curr_temp_t": "current_temperature_topic",
  "curr_temp_tpl": "current_temperature_template",
  "def_ent_id": "default_entity_id",
  "dev": "device",
  "dev_cla": "device_class",
  "dir_cmd_t": "direction_command_topic",
  "dir_cmd_tpl": "direction_command_template",
  "dir_stat_t": "direction_state_topic",
  "dir_val_tpl": "direction_value_template",
  "dsp_prc": "display_precision",
  "dock_cmd_t": "dock_command_topic",
  "dock_cmd_tpl": "dock_command_template",
  "e": "encoding",
  "en": "enabled_by_default",
  "ent_cat": "entity_category",
  "ent_pic": "entity_picture",
  "evt_typ": "event_types",
  "fanspd_lst": "fan_speed_list",
  "flsh": "flash",
  "flsh_tlng": "flash_time_long",
  "flsh_tsht": "flash_time_short",
  "fx_cmd_tpl": "effect_command_template",
  "fx_cmd_t": "effect_command_topic",
  "fx_list": "effect_list",
  "fx_stat_t": "effect_state_topic",
  "fx_tpl": "effect_template",
  "fx_val_tpl": "effect_value_template",
  "exp_aft": "expire_after",
  "fan_mode_cmd_tpl": "fan_mode_command_template",
  "fan_mode_cmd_t": "fan_mode_command_topic",
  "fan_mode_stat_tpl": "fan_mode_state_template",
  "fan_mode_stat_t": "fan_mode_state_topic",
  "frc_upd": "force_update",
  "g_tpl": "green_template",
  "grp": "group",
  "hs_cmd_t": "hs_command_topic",
  "hs_cmd_tpl": "hs_command_template",
  "hs_stat_t": "hs_state_topic",
  "hs_val_tpl": "hs_value_template",
  "ic": "icon",
  "img_e": "image_encoding",
  "img_t": "image_topic",
  "init": "initial",
  "hum_cmd_t": "target_humidity_command_topic",
  "hum_cmd_tpl": "target_humidity_command_template",
  "hum_stat_t": "target_humidity_state_topic",
  "hum_state_tpl": "target_humidity_state_template",
  "json_attr": "json_attributes",
  "json_attr_t": "json_attributes_topic",
  "json_attr_tpl": "json_attributes_template",
  "lrst_val_tpl": "last_reset_value_template",
  "max": "max",
  "min": "min",
  "max_hum": "max_humidity",
  "min_hum": "min_humidity",
  "max_mirs": "max_mireds",
  "min_mirs": "min_mireds",
  "max_k": "max_kelvin",
  "min_k": "min_kelvin",
  "max_temp": "max_temp",
  "min_temp": "min_temp",
  "migr_discvry": "migrate_discovery",
  "mode": "mode",
  "mode_cmd_tpl": "mode_command_template",
  "mode_cmd_t": "mode_command_topic",
  "mode_stat_t": "mode_state_topic",
  "mode_stat_tpl": "mode_state_template",
  "modes": "modes",
  "msg_exp_int": "message_expiry_interval",
  "name": "name",
  "o": "origin",
  "open_tilt_pos": "open_tilt_position",
  "off_dly": "off_delay",
  "on_cmd_type": "on_command_type",
  "ops": "options",
  "opt": "optimistic",
  "osc_cmd_t": "oscillation_command_topic",
  "osc_cmd_tpl": "oscillation_command_template",
  "osc_stat_t": "oscillation_state_topic",
  "osc_val_tpl": "oscillation_value_template",
  "p": "platform",
  "pause_cmd_t": "pause_command_topic",
  "pause_mw_cmd_tpl": "pause_command_template",
  "pct_cmd_t": "percentage_command_topic",
  "pct_cmd_tpl": "percentage_command_template",
  "pct_stat_t": "percentage_state_topic",
  "pct_val_tpl": "percentage_value_template",
  "pl": "payload",
  "pl_arm_away": "payload_arm_away",
  "pl_arm_home": "payload_arm_home",
  "pl_arm_nite": "payload_arm_night",
  "pl_arm_vacation": "payload_arm_vacation",
  "pl_arm_custom_b": "payload_arm_custom_bypass",
  "pl_avail": "payload_available",
  "pl_cln_sp": "payload_clean_spot",
  "pl_cls": "payload_close",
  "pl_disarm": "payload_disarm",
  "pl_home": "payload_home",
  "pl_lock": "payload_lock",
  "pl_loc": "payload_locate",
  "pl_not_avail": "payload_not_available",
  "pl_not_home": "payload_not_home",
  "pl_off": "payload_off",
  "pl_on": "payload_on",
  "pl_open": "payload_open",
  "pl_osc_off": "payload_oscillation_off",
  "pl_osc_on": "payload_oscillation_on",
  "pl_paus": "payload_pause",
  "pl_prs": "payload_press",
  "pl_rst": "payload_reset",
  "pl_rst_hum": "payload_reset_humidity",
  "pl_rst_mode": "payload_reset_mode",
  "pl_rst_pct": "payload_reset_percentage",
  "pl_rst_pr_mode": "payload_reset_preset_mode",
  "pl_stop": "payload_stop",
  "pl_stop_tilt": "payload_stop_tilt",
  "pl_strt": "payload_start",
  "pl_ret": "payload_return_to_base",
  "pl_toff": "payload_turn_off",
  "pl_ton": "payload_turn_on",
  "pl_trig": "payload_trigger",
  "pl_unlk": "payload_unlock",
  "pos": "reports_position",
  "pos_clsd": "position_closed",
  "pos_open": "position_open",
  "pow_cmd_t": "power_command_topic",
  "pow_cmd_tpl": "power_command_template",
  "pr_mode_cmd_t": "preset_mode_command_topic",
  "pr_mode_cmd_tpl": "preset_mode_command_template",
  "pr_mode_stat_t": "preset_mode_state_topic",
  "pr_mode_val_tpl": "preset_mode_value_template",
  "pr_modes": "preset_modes",
  "ptrn": "pattern",
  "r_tpl": "red_template",
  "rel_s": "release_summary",
  "rel_u": "release_url",
  "ret": "retain",
  "rgb_cmd_tpl": "rgb_command_template",
  "rgb_cmd_t": "rgb_command_topic",
  "rgb_stat_t": "rgb_state_topic",
  "rgb_val_tpl": "rgb_value_template",
  "rgbw_cmd_tpl": "rgbw_command_template",
  "rgbw_cmd_t": "rgbw_command_topic",
  "rgbw_stat_t": "rgbw_state_topic",
  "rgbw_val_tpl": "rgbw_value_template",
  "rgbww_cmd_tpl": "rgbww_command_template",
  "rgbww_cmd_t": "rgbww_command_topic",
  "rgbww_stat_t": "rgbww_state_topic",
  "rgbww_val_tpl": "rgbww_value_template",
  "send_cmd_t": "send_command_topic",
  "send_if_off": "send_if_off",
  "set_fan_spd_t": "set_fan_speed_topic",
  "set_pos_tpl": "set_position_template",
  "set_pos_t": "set_position_topic",
  "pos_t": "position_topic",
  "pos_tpl": "position_template",
  "spd_rng_min": "speed_range_min",
  "spd_rng_max": "speed_range_max",
  "src_type": "source_type",
  "stat_cla": "state_class",
  "stat_clsd": "state_closed",
  "stat_closing": "state_closing",
  "stat_jam": "state_jammed",
  "stat_off": "state_off",
  "stat_on": "state_on",
  "stat_open": "state_open",
  "stat_opening": "state_opening",
  "stat_stopped": "state_stopped",
  "stat_locked": "state_locked",
  "stat_locking": "state_locking",
  "stat_unlocked": "state_unlocked",
  "stat_unlocking": "state_unlocking",
  "stat_t": "state_topic",
  "stat_tpl": "state_template",
  "stat_val_tpl": "state_value_template",
  "step": "step",
  "stop_cmd_t": "stop_command_topic",
  "stop_cmd_tpl": "stop_command_template",
  "strt_mw_cmd_t": "start_mowing_command_topic",
  "strt_mw_cmd_tpl": "start_mowing_command_template",
  "stype": "subtype",
  "sug_dsp_prc": "suggested_display_precision",
  "sup_dur": "support_duration",
  "sup_vol": "support_volume_set",
  "sup_feat": "supported_features",
  "sup_clrm": "supported_color_modes",
  "swing_h_mode_cmd_tpl": "swing_horizontal_mode_command_template",
  "swing_h_mode_cmd_t": "swing_horizontal_mode_command_topic",
  "swing_h_mode_stat_tpl": "swing_horizontal_mode_state_template",
  "swing_h_mode_stat_t": "swing_horizontal_mode_state_topic",
  "swing_h_modes": "swing_horizontal_modes",
  "swing_mode_cmd_tpl": "swing_mode_command_template",
  "swing_mode_cmd_t": "swing_mode_command_topic",
  "swing_mode_stat_tpl": "swing_mode_state_template",
  "swing_mode_stat_t": "swing_mode_state_topic",
  "swing_modes": "swing_modes",
  "temp_cmd_tpl": "temperature_command_template",
  "temp_cmd_t": "temperature_command_topic",
  "temp_hi_cmd_tpl": "temperature_high_command_template",
  "temp_hi_cmd_t": "temperature_high_command_topic",
  "temp_hi_stat_tpl": "temperature_high_state_template",
  "temp_hi_stat_t": "temperature_high_state_topic",
  "temp_lo_cmd_tpl": "temperature_low_command_template",
  "temp_lo_cmd_t": "temperature_low_command_topic",
  "temp_lo_stat_tpl": "temperature_low_state_template",
  "temp_lo_stat_t": "temperature_low_state_topic",
  "temp_stat_tpl": "temperature_state_template",
  "temp_stat_t": "temperature_state_topic",
  "temp_unit": "temperature_unit",
  "tilt_clsd_val": "tilt_closed_value",
  "tilt_cmd_t": "tilt_command_topic",
  "tilt_cmd_tpl": "tilt_command_template",
  "tilt_end_ang": "tilt_end_angle",
  "tilt_max": "tilt_max",
  "tilt_min": "tilt_min",
  "tilt_opnd_val": "tilt_opened_value",
  "tilt_opt": "tilt_optimistic",
  "tilt_status_t": "tilt_status_topic",
  "tilt_status_tpl": "tilt_status_template",
  "tilt_strt_ang": "tilt_start_angle",
  "tit": "title",
  "t": "topic",
  "trns": "transition",
  "tz": "timezone",
  "uniq_id": "unique_id",
  "unit_of_meas": "unit_of_measurement",
  "url_t": "url_topic",
  "url_tpl": "url_template",
  "val_tpl": "value_template",
  "whit_cmd_t": "white_command_topic",
  "whit_scl": "white_scale",
  "xy_cmd_t": "xy_command_topic",
  "xy_cmd_tpl": "xy_command_template",
  "xy_stat_t": "xy_state_topic",
  "xy_val_tpl": "xy_value_template",
  "l_ver_t": "latest_version_topic",
  "l_ver_tpl": "latest_version_template",
  "pl_inst": "payload_install",
  "vis": "visible_by_default",
};

/** Keys inside `device`. */
export const HA_DEVICE_ABBREVIATIONS: Readonly<Record<string, string>> = {
  "cns": "connections",
  "cu": "configuration_url",
  "ids": "identifiers",
  "name": "name",
  "mf": "manufacturer",
  "mdl": "model",
  "mdl_id": "model_id",
  "hw": "hw_version",
  "sw": "sw_version",
  "sa": "suggested_area",
  "sn": "serial_number",
  "cdev": "child_device",
};

/** Keys inside `origin`. */
export const HA_ORIGIN_ABBREVIATIONS: Readonly<Record<string, string>> = {
  "name": "name",
  "sw": "sw_version",
  "url": "support_url",
};

const TOPIC_BASE = "~";

type Json = Record<string, unknown>;

function isObject(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * A copy with abbreviated keys replaced by their full names. As in Home
 * Assistant, an abbreviation present alongside its full name wins: it is
 * moved onto the full key, replacing it.
 */
function expandKeys(payload: Json, table: Readonly<Record<string, string>>): Json {
  const out: Json = { ...payload };
  for (const key of Object.keys(payload)) {
    // Own keys only: a payload key such as "constructor" is not an abbreviation.
    if (!Object.prototype.hasOwnProperty.call(table, key)) continue;
    const full = table[key];
    if (full === undefined || full === key) continue;
    out[full] = out[key];
    delete out[key];
  }
  return out;
}

/** HA's base-topic rule for one value: `~` at the start or end becomes the base. */
function withBase(value: string, base: string): string {
  // Both checks read the original value, as HA's do, so a value with `~` at
  // both ends gets only the end replaced.
  let result = value;
  if (value.startsWith(TOPIC_BASE)) result = `${base}${value.slice(1)}`;
  if (value.endsWith(TOPIC_BASE)) result = `${value.slice(0, -1)}${base}`;
  return result;
}

/**
 * Expand a parsed discovery payload into Home Assistant's full form: every
 * abbreviation replaced, then the `~` base topic substituted into each key
 * ending in "topic" and each availability entry's `topic`, and `~` removed.
 * Pure; the input is not changed. A payload already in full form comes back
 * equal to itself.
 */
export function expandHaDiscovery(payload: Json): Json {
  const out = expandKeys(payload, HA_ABBREVIATIONS);

  if ("availability" in out) {
    const list = out["availability"];
    out["availability"] = Array.isArray(list)
      ? list.map((entry) => (isObject(entry) ? expandKeys(entry, HA_ABBREVIATIONS) : entry))
      : isObject(list) ? expandKeys(list, HA_ABBREVIATIONS) : list;
  }
  if (isObject(out["origin"])) out["origin"] = expandKeys(out["origin"], HA_ORIGIN_ABBREVIATIONS);
  if (isObject(out["device"])) out["device"] = expandKeys(out["device"], HA_DEVICE_ABBREVIATIONS);

  if (TOPIC_BASE in out) {
    const base = out[TOPIC_BASE];
    delete out[TOPIC_BASE];
    if (typeof base === "string") {
      for (const [key, value] of Object.entries(out)) {
        if (key.endsWith("topic") && typeof value === "string" && value !== "") out[key] = withBase(value, base);
      }
      const list = out["availability"];
      const entries = Array.isArray(list) ? list : isObject(list) ? [list] : [];
      for (const entry of entries) {
        if (isObject(entry) && typeof entry["topic"] === "string" && entry["topic"] !== "") {
          entry["topic"] = withBase(entry["topic"], base);
        }
      }
    }
  }

  return out;
}
