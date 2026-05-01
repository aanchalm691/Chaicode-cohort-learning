/**
 * 🚦 The Driving Simulator
 *
 * SafeDrive Driving School is building a simulator for new students.
 * You need to write the logic that tells student drivers what to do
 * when they encounter different traffic light signals.
 *
 * Signal → Action:
 *   - "green"        → "GO"
 *   - "yellow"       → "SLOW DOWN"
 *   - "red"          → "STOP"
 *   - "flashing red" → "STOP AND PROCEED WITH CAUTION"
 *   - anything else  → "INVALID SIGNAL"
 *
 * Rules:
 *   - The function should be case-insensitive
 *     (e.g., "GREEN", "Green", "green" should all return "GO")
 *
 * Hint: Use a switch statement!
 *
 * @param {string} color - The traffic light signal
 * @returns {string} The driving action to take
 */
export function getTrafficAction(color) {
  switch (color){

    case "GREEN":

    case "green":

    case "Green":

      return "GO";

      break;

    case "YELLOW": 

    case "yellow": 

    case  "Yellow": 

      return "SLOW DOWN";

      break;

    case "RED":

    case "red":

    case "Red":

      return "STOP";

      break;

    case "FLASHING RED": 

    case "flashing red":

    case "Flashing Red":

      return "STOP AND PROCEED WITH CAUTION";

      break;

    default:

    return "INVALID SIGNAL";

  }
}
